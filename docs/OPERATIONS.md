# Operations and recovery

## Deployment boundary

Run a single Uvicorn worker and one replica per trust domain on local persistent storage. Keep each application in its own directory and volume. SQLite serializes writers. Network filesystems, ephemeral containers and shared database files across replicas are unsupported. This reference targets controlled pilots with synthetic data.

Generate development keys once with `python bootstrap.py`. For deployment inject ACCESS_KEYS as a JSON object mapping each role in roles.txt to a different high-entropy ASCII token (at least 24 characters). Only distribute the caller's own token. Use Authorization with the Bearer scheme. Missing or malformed configuration causes protected routes to fail closed. Rotate by coordinating secret replacement with a restart. There is no overlapping-key grace period.

```sh
docker build -t workflow:local .
docker run --rm --name workflow --env-file .env -p 127.0.0.1:8000:8000 \
  -v "$(basename "$PWD")-state:/data" workflow:local
```

The image includes core requirements only. Use the host instructions for optional learned models. A container's loopback belongs to that container. Set OLLAMA_URL to a trusted internal model endpoint for any model calls. Deny internet egress by default. Terminate TLS and authenticate callers at the ingress. Apply a 64 KiB body cap, request concurrency limits and upstream timeouts. Restrict /docs, /openapi.json and /health to operators. Never log raw inputs, authorization headers, model responses or sensitive flow execution details. Disable proxy request-body tracing.

## Signals and triage

GET /health probes SQLite readability only. Test role configuration, writable disk, dependencies and model readiness separately with a synthetic canary. Scrape GET /metrics using the monitor token. Correlate X-Request-ID with Uvicorn's structured event. Durations include downstream waits. Metrics reset on restart.

Proposed alert for a pilot with steady traffic, evaluated over five minutes, subject to at least 50 requests in the window. This is an operating target, not a measured SLA.

```promql
sum(rate(workflow_seconds_count{status=~"5..",route!="/health"}[5m]))
 / sum(rate(workflow_seconds_count{route!="/health"}[5m])) > 0.02
```

| Symptom | First response |
|---|---|
| 403 | Check the route role and key version. Never retry with a broader role automatically. |
| 409 | Reconcile the existing operation or revision before any resubmission. |
| 422 | Inspect invalid field names and the OpenAPI contract. Correct the producer. |
| 429 | Pause the producer and respect Retry-After. A rolling daily cap can require a longer pause. |
| 503 | Inspect credentials, disk space, SQLite permissions and downstream availability. Route work to manual handling. |
| Latency spike | Compare route histograms with provider errors and write contention. Reduce concurrency before increasing timeouts. |

## Recovery drill

1. Stop ingress, drain requests and stop the process. Record the deployed commit, configuration version and last accepted operation in the source system.
2. Snapshot the entire DATA_DIR (default data/) including journal files as a unit. Encrypt and restrict the backup. Keep secrets separate. Never commit snapshots.
3. Restore into a fresh private directory with the matching application version. Run `sqlite3 path/to/file.db 'PRAGMA integrity_check;'` on every database and require ok. Verify a known record through the API before reopening ingress.
4. Reconcile the gap against source records. Never replay external inference or reviewer decisions automatically after an ambiguous failure. Restore the old volume and image if the canary fails. There are no automatic schema migrations.
5. Measure recovery time and lost work. Agree retention, deletion, backup cadence, RPO and RTO with the service owner before onboarding real data.

## Production exit criteria

Replace role-wide keys with verified workload identity and per-user authorization. Enforce tenant isolation, source ACL parity, encrypted storage and retention. Review locked dependencies and pin container digests, scan the image and validate egress policy. Load-test realistic distributions and dependency outages. Move state to a transactional shared store and add distributed coordination before adding replicas. Independently review threat boundaries and rehearse rollback on a subproduction instance.
