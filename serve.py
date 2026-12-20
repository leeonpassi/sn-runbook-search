import os
from pathlib import Path

import uvicorn

if __name__ == "__main__":
    for line in Path(".env").read_text().splitlines():
        key, value = line.split("=", 1)
        os.environ.setdefault(key, value)
    uvicorn.run(
        "app:app",
        host="127.0.0.1",
        port=int(os.getenv("PORT", "8000")),
        access_log=False,
    )
