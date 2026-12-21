"""Test a disposable image twice on the same volume, using no external services."""

import json
import os
import secrets
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
from pathlib import Path

engine = os.getenv("ENGINE", "docker")
image = sys.argv[1]
name = "sn-smoke-" + secrets.token_hex(8)
keys = {role: secrets.token_hex(32) for role in Path("roles.txt").read_text().split()}
opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))


def cli(*args):
    return subprocess.check_output([engine, *args], text=True).strip()


def call(route, role=None, payload=None, method=None, expected=200):
    headers = {"Idempotency-Key": "smoke_001", "Content-Type": "application/json"}
    if role:
        headers["Authorization"] = "Bearer " + keys[role]
    data = json.dumps(payload).encode() if payload else None
    req = urllib.request.Request(
        base + route, data=data, headers=headers, method=method
    )
    try:
        result = opener.open(req, timeout=5)
    except urllib.error.HTTPError as exc:
        result = exc
    with result:
        if result.status != expected:
            raise RuntimeError(f"{route} returned {result.status}, expected {expected}")
        return result.read()


def probe(restart):
    call("/metrics", expected=403)
    call("/metrics", "monitor")
    if "submitter" in keys:
        if not restart:
            call(
                "/review",
                "submitter",
                dict(number="CHG1", cmdb_ci="pos", build="b1", backout_plan="restore"),
            )
        if not json.loads(call("/review/smoke_001", "reviewer"))["pending"]:
            raise RuntimeError("Missing persisted interrupt")
    elif "engineering" in keys:
        if not restart:
            call(
                "/article",
                "publisher",
                dict(
                    source="KB001",
                    version="v2",
                    revision=1,
                    published=True,
                    text="E17 jam",
                    expires="2099-01-01T00:00:00Z",
                    audience="field",
                ),
                "PUT",
            )
        if (
            json.loads(call("/ask", "field", dict(version="v2", question="E17")))[
                "answer"
            ]
            != "E17 jam"
        ):
            raise RuntimeError("Missing stored article")
    else:
        # No model configured. Verify fail-closed response then durable reservation.
        call(
            "/handoff",
            "field",
            dict(number="INC1", short_description="Test outage"),
            expected=409 if restart else 503,
        )


with tempfile.TemporaryDirectory() as td:
    env = Path(td) / "keys"
    env.write_text("ACCESS_KEYS=" + json.dumps(keys, separators=(",", ":")) + "\n")
    cli("volume", "create", name)
    try:
        for restart in (False, True):
            cid = cli(
                "run",
                "-d",
                "--read-only",
                "--cap-drop=ALL",
                "--security-opt=no-new-privileges",
                "--env-file",
                str(env),
                "-p",
                "127.0.0.1::8000",
                "-v",
                name + ":/data",
                image,
            )
            try:
                base = "http://" + cli("port", cid, "8000/tcp").splitlines()[0]
                for _ in range(60):
                    try:
                        call("/health")
                        break
                    except OSError:
                        time.sleep(0.5)
                else:
                    raise RuntimeError("Startup timeout")
                probe(restart)
            except Exception:
                print(cli("logs", cid)[-900:])
                raise
            finally:
                cli("rm", "-f", cid)
    finally:
        cli("volume", "rm", name)
print(image, "passed startup, role and persistence checks")
