"""Create a private local credential file once. Pipe no secrets into logs."""

import json
import os
import secrets
from pathlib import Path

roles = Path("roles.txt").read_text().split()
with os.fdopen(
    os.open(".env", os.O_CREAT | os.O_EXCL | os.O_WRONLY, 0o600), "w"
) as env:
    tokens = {role: secrets.token_hex(32) for role in roles}
    print("ACCESS_KEYS=" + json.dumps(tokens, separators=(",", ":")), file=env)
    for role, value in tokens.items():
        print(role.upper() + "_TOKEN=" + value, file=env)
