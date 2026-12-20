"""Reproducible, synthetic smoke benchmark. Never touches the deployed corpus."""

import os
from tempfile import TemporaryDirectory
from unittest.mock import patch

from app import DOCS, Article, Question, ask, ingest

cases = [
    ("v1", "E17", "KB0000101"),
    ("v2", "E17 front feeder", "KB0000102"),
    ("v2", "E21", "KB0000103"),
    ("v2", "network disconnected", "Manual §8"),
    ("v2", "receipt comes out blank", "KB0000103"),
    ("v2", "E99 printer", None),
    ("v3", "E17", None),
    ("v2", "What is the vacation policy?", None),
]
with TemporaryDirectory() as root, patch.dict(os.environ, DATA_DIR=root):
    for k, (version, text) in DOCS.items():
        ingest(
            Article(
                source=k,
                version=version,
                text=text,
                revision=1,
                audience="field",
                published=True,
                expires="2099-01-01T00:00:00Z",
            )
        )
    correct = 0
    for v, q, target in cases:
        hits = ask(Question(version=v, question=q), "field")["citations"]
        top = hits[0]["source"] if hits else None
        correct += top == target
        print(v, q, "=>", top, "PASS" if top == target else "FAIL")
    print("Correct top source or abstention", correct, "/", len(cases))
