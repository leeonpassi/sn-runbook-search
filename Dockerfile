FROM docker.io/library/python:3.12-slim AS deps
ENV PYTHONUNBUFFERED=1 PYTHONDONTWRITEBYTECODE=1 DATA_DIR=/data
WORKDIR /srv
COPY requirements.lock ./
RUN python -m pip install --disable-pip-version-check --no-cache-dir --require-hashes --only-binary=:all: -r requirements.lock && python -m pip check
RUN mkdir /data && chown 10001:10001 /data
COPY app.py runtime.py ./
USER 10001:10001

FROM deps AS test
COPY test_app.py ./
RUN python -m unittest -v

FROM deps AS runtime
EXPOSE 8000
HEALTHCHECK --interval=15s --start-period=10s --timeout=4s CMD python -c "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8000/health',timeout=3)"
CMD ["python","-m","uvicorn","app:app","--host","0.0.0.0","--no-access-log","--workers","1"]
