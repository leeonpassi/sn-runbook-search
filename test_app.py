import json
import os
import tempfile
import unittest
from unittest.mock import patch

from fastapi.testclient import TestClient

import app


def headers(role):
    return {"Authorization": "Bearer " + role * 24, "Idempotency-Key": "request_001"}


class Contract(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        keys = {
            r: r * 24
            for r in (
                "ops",
                "field",
                "publisher",
                "reviewer",
                "submitter",
                "engineering",
                "monitor",
            )
        }
        self.enterContext(
            patch.dict(
                os.environ,
                DATA_DIR=tmp.name,
                ACCESS_KEYS=json.dumps(keys),
                OLLAMA_URL="",
                ALLOW_CLOUD="yes",
            )
        )
        self.client = self.enterContext(TestClient(app.app))

    def test_monitor(self):
        self.assertEqual(self.client.get("/health").status_code, 200)
        self.assertEqual(self.client.get("/metrics").status_code, 403)
        self.assertIn(
            "workflow_seconds",
            self.client.get("/metrics", headers=headers("monitor")).text,
        )

    def put(self, **changes):
        item = dict(
            source="KB1",
            version="v2",
            revision=1,
            text="E17 paper jam.\nE30 network offline.",
            published=True,
            expires="2099-01-01T00:00:00Z",
            audience="field",
        )
        return self.client.put(
            "/article", json={**item, **changes}, headers=headers("publisher")
        )

    def search(self, q="E17", role="field"):
        return self.client.post(
            "/ask", json=dict(question=q, version="v2"), headers=headers(role)
        ).json()

    def test_visibility(self):
        self.put(audience="engineering")
        self.put(source="KB2", version="v1")
        self.put(source="KB3", expires="2020-01-01T00:00:00Z")
        self.assertIsNone(self.search()["answer"])
        self.assertEqual(self.search(role="engineering")["answer"], "E17 paper jam.")

    def test_revoke(self):
        self.assertEqual(self.put().status_code, 200)
        self.assertIsNone(self.search("E99 paper jam")["answer"])
        hit = self.search("E30")["citations"][0]
        self.assertEqual(hit["start"], 15)
        self.put(revision=2, published=False)
        self.assertEqual(self.put().status_code, 409)
        self.assertIsNone(self.search()["answer"])

    def test_dense(self):
        self.put()
        self.assertIn("E30", self.search("network disconnected")["answer"])
