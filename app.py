import json
import os
import re
import sqlite3
from contextlib import closing
from datetime import datetime, timezone
from functools import cache
from hashlib import sha256
from typing import Literal

from fastapi import FastAPI, HTTPException
from pydantic import AwareDatetime, BaseModel, Field

from runtime import authorize, events, install, transaction

app = FastAPI(title="Field service evidence search")
# Synthetic published article excerpts and vendor manual sections, one passage each.
DOCS = {
    "KB0000101": ("v1", "E17 paper jam. Open the rear tray on the original printer."),
    "KB0000102": (
        "v2",
        "E17 paper jam. Check the front feeder on the revised printer.",
    ),
    "Manual §4": ("v2", "E17 paper jam. Record the feeder serial before dispatch."),
    "KB0000103": ("v2", "E21 blank receipt. Check thermal roll orientation."),
    "Manual §8": ("v2", "E30 network offline. Check the ethernet cable."),
}
CONCEPTS = [
    "jam stuck blocked blockage",
    "receipt print paper printer",
    "offline disconnected network ethernet",
    "blank empty faded",
]


@cache
def encoder():
    from sentence_transformers import SentenceTransformer

    return SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2")


def vectors(texts):
    if os.getenv("MINILM") == "1":
        return encoder().encode(texts, normalize_embeddings=True).tolist()
    return [
        [
            float(bool(set(c.split()) & set(re.findall(r"\w+", t.lower()))))
            for c in CONCEPTS
        ]
        for t in texts
    ]


def fuse(rankings):
    # Weighted reciprocal rank fusion adapted from Week 15 hybrid_query.
    scores = {}
    for ranking in rankings:
        for rank, key in enumerate(ranking):
            scores[key] = scores.get(key, 0.0) + 0.5 / (60 + rank + 1)
    return scores


install(app)


class Article(BaseModel):
    source: str = Field(min_length=2, max_length=100)
    revision: int = Field(gt=0)
    version: str = Field(pattern=r"^[A-Za-z0-9._-]{1,40}$")
    audience: Literal["field", "engineering"]
    expires: AwareDatetime
    published: bool
    text: str = Field(max_length=16000)


class Question(BaseModel):
    version: str = Field(max_length=40)
    question: str = Field(min_length=2, max_length=200)


def model_id():
    return "all-MiniLM-L6-v2" if os.getenv("MINILM") == "1" else "concept-v1"


def init(db):
    db.execute("""CREATE TABLE IF NOT EXISTS articles(
        source TEXT PRIMARY KEY,rev INTEGER,version TEXT,audience TEXT,
        expires REAL,body TEXT,model TEXT,chunks TEXT)""")


@app.put("/article")
def ingest(article: Article, role=authorize("publisher")):
    # Keep complete paragraphs with exact character offsets. Never truncate silently.
    parts = list(re.finditer(r"[^\n]+", article.text)) if article.published else []
    parts = [p for p in parts if p.group().strip()]
    if article.published and (
        not parts or len(parts) > 64 or any(len(p.group()) > 600 for p in parts)
    ):
        raise HTTPException(
            422, "Supply 1-64 instruction lines of at most 600 characters"
        )
    embeddings = vectors([p.group() for p in parts]) if parts else []
    chunks = [
        (p.start(), p.end(), vec) for p, vec in zip(parts, embeddings, strict=True)
    ]
    with transaction() as db:
        init(db)
        old = db.execute(
            "SELECT rev FROM articles WHERE source=?", (article.source,)
        ).fetchone()
        if old and old[0] >= article.revision:
            raise HTTPException(409, "Revision must increase")
        db.execute(
            "INSERT OR REPLACE INTO articles VALUES(?,?,?,?,?,?,?,?)",
            (
                article.source,
                article.revision,
                article.version,
                article.audience,
                article.expires.timestamp(),
                article.text if parts else "",
                model_id(),
                json.dumps(chunks),
            ),
        )
    return {"revision": article.revision, "chunks": len(parts)}


def scope(q, role):
    codes = set(re.findall(r"\be\d+\b", q.question.lower()))
    docs = []
    with transaction() as db:
        init(db)
        rows = db.execute(
            """SELECT * FROM articles WHERE version=? AND expires>?
            AND (audience='field' OR ?='engineering') AND body!='' ORDER BY source""",
            (q.version, datetime.now(timezone.utc).timestamp(), role),
        )
        for row in rows:
            if row["model"] != model_id():
                raise HTTPException(503, "Reindex after embedding model change")
            for start, end, vec in json.loads(row["chunks"]):
                quote = row["body"][start:end]
                if codes <= set(re.findall(r"\be\d+\b", quote.lower())):
                    docs.append((row, start, end, quote, vec))
    return docs


@cache
def reranker():
    from sentence_transformers import CrossEncoder

    return CrossEncoder("cross-encoder/ms-marco-MiniLM-L-6-v2")


class Citation(BaseModel):
    source: str
    revision: int
    start: int
    end: int
    sha256: str
    quote: str
    rrf: float


class Answer(BaseModel):
    answer: str | None
    citations: list[Citation]
    model: str | None = None
    reason: str | None = None


@app.post("/ask", response_model=Answer)
def ask(q: Question, role=authorize("field", "engineering")):
    docs = scope(q, role)
    terms = re.findall(r"\w+", q.question.lower())
    empty = dict(answer=None, citations=[], reason="insufficient evidence")
    if not docs or not terms:
        events.labels("abstain").inc()
        return empty
    # Isolate the BM25 corpus so hidden documents cannot alter IDF.
    with closing(sqlite3.connect(":memory:")) as db:
        db.execute("CREATE VIRTUAL TABLE chunks USING fts5(body)")
        db.executemany(
            "INSERT INTO chunks(rowid,body) VALUES (?,?)", enumerate(d[3] for d in docs)
        )
        match = " OR ".join(
            f'"{word}"'
            for word in terms
            if len(word) > 2
            and word
            not in {
                "the",
                "what",
                "how",
                "with",
                "for",
                "and",
                "are",
                "can",
                "does",
                "please",
            }
        )
        sparse = (
            [
                row[0]
                for row in db.execute(
                    "SELECT rowid FROM chunks WHERE chunks MATCH ? ORDER BY bm25(chunks) LIMIT 20",
                    (match,),
                )
            ]
            if match
            else []
        )
    query = vectors([q.question])[0]
    sim = {
        i: sum(a * b for a, b in zip(query, d[4], strict=True))
        for i, d in enumerate(docs)
    }
    dense = sorted([i for i in sim if sim[i] >= 0.35], key=sim.get, reverse=True)[:20]
    scores = fuse([dense, sparse])
    ranked = sorted(scores, key=lambda i: (scores[i], sim[i]), reverse=True)[:8]
    if not ranked:
        events.labels("abstain").inc()
        return empty
    if os.getenv("RERANK") == "1":
        logits = reranker().predict([(q.question, docs[i][3]) for i in ranked])
        ranked = [i for _, i in sorted(zip(logits, ranked, strict=True), reverse=True)]
    citations = []
    with transaction(False) as db:
        for i in ranked[:2]:
            row, start, end, quote, _ = docs[i]
            current = db.execute(
                "SELECT body FROM articles WHERE source=? AND rev=? AND expires>?",
                (row["source"], row["rev"], datetime.now(timezone.utc).timestamp()),
            ).fetchone()
            if not current or current[0][start:end] != quote:
                raise HTTPException(409, "Corpus changed. Retry search.")
            citations.append(
                dict(
                    source=row["source"],
                    revision=row["rev"],
                    start=start,
                    end=end,
                    sha256=sha256(current[0].encode()).hexdigest(),
                    quote=quote,
                    rrf=scores[i],
                )
            )
    events.labels("answered").inc()
    return dict(
        answer=" ".join(c["quote"] for c in citations),
        citations=citations,
        model=model_id(),
    )


if __name__ == "__main__":
    for source, (version, text) in DOCS.items():
        print(
            ingest(
                Article(
                    source=source,
                    version=version,
                    text=text,
                    revision=1,
                    audience="field",
                    published=True,
                    expires="2099-01-01T00:00:00Z",
                )
            )
        )
