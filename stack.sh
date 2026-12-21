#!/bin/sh
# Run from any directory. Do not implicitly start a VM or destroy state.
set -eu
cd "$(dirname "$0")"
case "${1:-}" in
  up|down|ps) action=$1 ;;
  *) echo "Usage: ./stack.sh up|down|ps" >&2; exit 2 ;;
esac
if [ "$action" = up ] && [ ! -e .env ]; then python3 bootstrap.py; fi
if command -v docker >/dev/null && docker compose version >/dev/null 2>&1; then
  if [ "$action" = up ]; then exec docker compose up -d --build --wait; fi
  exec docker compose "$action"
fi
compose="${COMPOSE_BIN:-$HOME/.local/share/containers/podman-desktop/extensions-storage/podman-desktop.compose/bin/docker-compose}"
if [ ! -x "$compose" ]; then echo "Set COMPOSE_BIN to the standalone Compose executable." >&2; exit 1; fi
socket=$(podman machine inspect --format '{{.ConnectionInfo.PodmanSocket.Path}}')
export DOCKER_HOST="unix://$socket"
if [ "$action" = up ]; then
  image=$(awk '$1=="image:" {print $2; exit}' compose.yaml)
  podman build --format docker -t "$image" .
  exec "$compose" up -d --no-build --pull never --wait
fi
exec "$compose" "$action"
