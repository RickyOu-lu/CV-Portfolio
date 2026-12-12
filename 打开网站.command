#!/bin/zsh

set -e
cd "$(dirname "$0")/dist"

PORT=8765
echo "Ricky Studio 正在启动：http://127.0.0.1:$PORT/"
python3 -m http.server "$PORT" --bind 127.0.0.1 &
SERVER_PID=$!
trap 'kill "$SERVER_PID" 2>/dev/null || true' EXIT INT TERM

sleep 1
open "http://127.0.0.1:$PORT/"
wait "$SERVER_PID"
