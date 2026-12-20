# Firmware-aware field service search

[ServiceNow AI Search supports hybrid retrieval](https://www.servicenow.com/docs/r/platform-administration/ai-search/hybrid-search-ais.html). This experiment combines synthetic KB excerpts with vendor manual sections and excludes incompatible firmware before ranking. Measure wrong-version citations and unanswered questions separately.

Pass the installed version from the work order asset and the technician's question. Compare E17 on v1 and v2, then try E99. Each passage is one complete instruction. SQLite FTS5 BM25 and a small hand-coded concept vector index feed the weighted reciprocal rank fusion adapted from Week 15 agentic_rag_local.ipynb hybrid_query. Vector similarity breaks ties. The answer quotes source passages directly. Version and quote checks establish provenance only. Broad questions can retrieve irrelevant passages.

For optional learned embeddings install sentence-transformers and set MINILM=1 before launch (downloads all-MiniLM-L6-v2). The default offline tests cover the concept vectors only. Calibrate the threshold separately for learned embeddings. Before connecting kb_knowledge or real manuals enforce caller permissions, publication status and validity before indexing.

## Run locally with Python 3.12

Use synthetic data only. Bind to loopback. This prototype has no production identity or access controls and makes no ServiceNow writes. For a sandbox integration deploy behind an authenticated HTTPS endpoint reachable by your instance or MID Server. Use the interactive API at /docs to inspect the schema.

```sh
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m unittest
python -m uvicorn app:app
```

In another terminal run the example below.

```sh
curl "http://127.0.0.1:8000/ask?version=v2&question=E17"
```
