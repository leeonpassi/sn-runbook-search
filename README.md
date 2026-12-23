# Runbook Search Live

Find a published procedure that explicitly covers the installed firmware.

**[Download ServiceNow update set](https://github.com/leeonpassi/sn-runbook-search/releases/download/live-v1.0.0/x_snc_wf_runbook.xml)** · [Installation and workflow guide](live/README.md) · [Source](live/)

Import the XML in a development instance, preview and commit, then open **Runbook Search → Live workspace**. The scoped app runs on ServiceNow and saves review outcomes. The earlier project below is separate and is not required for this release.

---

# Firmware-aware field service search

[ServiceNow AI Search supports hybrid retrieval](https://www.servicenow.com/docs/r/platform-administration/ai-search/hybrid-search-ais.html). This experiment combines synthetic KB excerpts with vendor manual sections and excludes incompatible firmware before ranking. Measure wrong-version citations and unanswered questions separately.

Adapted Week 15 hybrid_query rank fusion. The answer is extractive and includes exact quotes and offsets. Before starting the server run `python app.py` once against a fresh data directory to seed five fictional passages. Never seed an existing catalog.

For learned mode install `python -m pip install -r models.txt` and export MINILM=1 and RERANK=1 **before both seeding and serving**. Use a separate DATA_DIR for each model. First use may download model files. Run `python evaluate.py` for the eight-case smoke benchmark.

## Docker deployment

For Docker Compose or macOS Podman Desktop with a running VM, use `./stack.sh up`, `./stack.sh ps` and `./stack.sh down`. The launcher generates missing local credentials once. It preserves the named volume on shutdown.

From a fresh checkout run `python3 bootstrap.py` once, then `docker compose up --build -d --wait`. Open [API docs](http://127.0.0.1:8103/docs). The API uses a named volume and binds to loopback. Follow the [deployment guide](docs/DEPLOY.md) for prerequisites, Podman, testing, rollback and release checks.

**ServiceNow packaging** · [Now SDK scoped application](docs/NOW-SDK.md) for Field Instructions. The app creates a request table, access controls, a navigator module, business rules and an outbound REST message. The Python API runs separately.

## Documentation

[Architecture decisions and diagram](docs/ARCHITECTURE.md) · [ServiceNow integration](docs/SERVICENOW.md) · [OpenAPI](docs/openapi.json) · [Deployment and recovery](docs/OPERATIONS.md)

## Local demonstration

Use Python 3.12 in the repository root. Generate credentials once. Keep .env private. The tests use temporary storage.

```sh
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m unittest -v
python bootstrap.py
python app.py
python serve.py
```

In a second terminal in the same directory use the generated token. The interactive API is at http://127.0.0.1:8000/docs.

```sh
TOKEN=$(grep '^FIELD_TOKEN=' .env | cut -d= -f2-)
curl -sS -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  -d '{"version":"v2","question":"E17 front feeder"}' http://127.0.0.1:8000/ask
```

## Release scope

Single-node reference application for synthetic data. ServiceNow configuration, Docker execution, production load, identity federation and recovery drills require separate verification. The repository contains no customer records or live credentials.
