"""Shared single-node runtime. No caller-controlled roles or metric labels."""

import json
import logging
import os
import secrets
import sqlite3
import time
from contextlib import closing, contextmanager
from pathlib import Path
from uuid import uuid4

from fastapi import Depends, HTTPException, Request, Response
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from fastapi.security import HTTPBearer
from prometheus_client import CONTENT_TYPE_LATEST, Counter, Histogram, generate_latest

duration = Histogram("workflow_seconds", "End-to-end latency", ["route", "status"])
events = Counter("workflow_events", "Domain events", ["event"])
bearer = HTTPBearer(auto_error=False)


def authorize(*roles):
    def resolve(credentials=Depends(bearer)):
        try:
            keys = json.loads(os.getenv("ACCESS_KEYS", "{}"))
            valid = (
                isinstance(keys, dict)
                and keys
                and all(
                    isinstance(v, str) and v.isascii() and len(v) >= 24
                    for v in keys.values()
                )
                and len(set(keys.values())) == len(keys)
            )
        except ValueError:
            valid = False
        if not valid:
            raise HTTPException(503, "Invalid service credentials configuration")
        token = credentials.credentials if credentials else ""
        for role in roles:
            if (
                role in keys
                and token.isascii()
                and secrets.compare_digest(token, keys[role])
            ):
                return role
        raise HTTPException(403, "Access denied")

    return Depends(resolve)


def path(name):
    root = Path(os.getenv("DATA_DIR", "data"))
    root.mkdir(mode=0o700, parents=True, exist_ok=True)
    return str(root / name)


@contextmanager
def transaction(write=True):
    with closing(sqlite3.connect(path("service.db"), timeout=5)) as db, db:
        db.row_factory = sqlite3.Row
        db.execute("BEGIN IMMEDIATE" if write else "BEGIN")
        yield db


def install(app):
    @app.exception_handler(RequestValidationError)
    async def invalid(request, exc):
        return JSONResponse(
            {"invalid_fields": [e["loc"] for e in exc.errors()]}, status_code=422
        )

    @app.exception_handler(sqlite3.OperationalError)
    async def unavailable(request, exc):
        return JSONResponse({"detail": "Storage unavailable"}, status_code=503)

    @app.middleware("http")
    async def monitor(request: Request, call_next):
        start = time.monotonic()
        trace = uuid4().hex
        status = 500
        try:
            response = await call_next(request)
            status = response.status_code
            response.headers.update(
                {"X-Request-ID": trace, "Cache-Control": "no-store"}
            )
            return response
        finally:
            route = getattr(request.scope.get("route"), "path", "unknown")
            elapsed = time.monotonic() - start
            duration.labels(route, str(status)).observe(elapsed)
            logging.getLogger("uvicorn.error").info(
                json.dumps(
                    dict(
                        request_id=trace,
                        route=route,
                        status=status,
                        ms=round(elapsed * 1000),
                    )
                )
            )

    @app.get("/health")
    def health():
        with transaction(False) as db:
            db.execute("SELECT count(*) FROM sqlite_master")
        return {"storage": "reachable"}

    @app.get("/metrics")
    def metrics(role=authorize("monitor")):
        return Response(
            generate_latest(), headers={"Content-Type": CONTENT_TYPE_LATEST}
        )
