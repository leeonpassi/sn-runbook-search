import unittest
from app import ask, DOCS


class TestSearch(unittest.TestCase):
    def test_scope(self):
        hits = ask("v2", "E17")["citations"]
        self.assertEqual(len(hits), 2)
        for hit in hits:
            self.assertEqual(DOCS[hit["source"]], ("v2", hit["quote"]))
        self.assertIsNone(ask("v2", "E99 paper jam")["answer"])
        self.assertIn("E30", ask("v2", "disconnected")["answer"])
