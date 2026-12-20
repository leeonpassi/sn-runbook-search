import os
import re
import sqlite3
from contextlib import closing
from functools import cache

from fastapi import FastAPI, Query

app = FastAPI(title="Field service evidence search")
# Synthetic published article excerpts and vendor manual sections, one passage each.
DOCS = {
    "KB0000101": ("v1", "E17 paper jam. Open the rear tray on the original printer."),
    "KB0000102": ("v2", "E17 paper jam. Check the front feeder on the revised printer."),
    "Manual §4": ("v2", "E17 paper jam. Record the feeder serial before dispatch."),
    "KB0000103": ("v2", "E21 blank receipt. Check thermal roll orientation."),
    "Manual §8": ("v2", "E30 network offline. Check the ethernet cable."),
}
CONCEPTS = ["jam stuck blocked blockage", "receipt print paper printer",
            "offline disconnected network ethernet", "blank empty faded"]


@cache
def encoder():
    from sentence_transformers import SentenceTransformer
    return SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2")


def vectors(texts):
    if os.getenv("MINILM") == "1":
        return encoder().encode(texts, normalize_embeddings=True)
    return [[float(bool(set(c.split()) & set(re.findall(r"\w+", t.lower()))))
             for c in CONCEPTS] for t in texts]


def fuse(rankings):
    # Weighted reciprocal rank fusion adapted from Week 15 hybrid_query.
    scores = {}
    for ranking in rankings:
        for rank, key in enumerate(ranking):
            scores[key] = scores.get(key, 0.0) + 0.5 / (60 + rank + 1)
    return scores


@app.get("/ask")
def ask(version: str, question: str = Query(min_length=2, max_length=160)):
    terms = re.findall(r"\w+", question.lower())
    codes = set(re.findall(r"\be\d+\b", question.lower()))
    docs = {k: t for k, (v, t) in DOCS.items()
            if v == version and codes <= set(t.lower().split())}
    if not docs or not terms:
        return {"answer": None, "citations": []}
    with closing(sqlite3.connect(":memory:")) as db:
        db.execute("CREATE VIRTUAL TABLE chunks USING fts5(id UNINDEXED, body)")
        db.executemany("INSERT INTO chunks VALUES (?,?)", docs.items())
        match = " OR ".join(f'"{word}"' for word in terms)
        sparse = [row[0] for row in db.execute(
            "SELECT id FROM chunks WHERE chunks MATCH ? ORDER BY bm25(chunks)", (match,))]
    query, *rows = vectors([question, *docs.values()])
    similarity = {k: float(sum(a*b for a, b in zip(query, row)))
                  for k, row in zip(docs, rows)}
    dense = sorted([k for k in docs if similarity[k] >= .45],
                   key=similarity.get, reverse=True)
    scores = fuse([dense, sparse])
    ranked = sorted(scores, key=lambda k: (scores[k], similarity[k]), reverse=True)
    citations = [{"source": k, "quote": docs[k]} for k in ranked[:2]
                 if DOCS[k] == (version, docs[k])]
    return {"answer": " ".join(c["quote"] for c in citations) or None,
            "citations": citations}
