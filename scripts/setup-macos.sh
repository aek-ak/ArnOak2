#!/usr/bin/env bash
set -euo pipefail
missing=()
for command in python3 node pnpm ffmpeg cloudflared; do command -v "$command" >/dev/null 2>&1 || missing+=("$command"); done
if ((${#missing[@]})); then printf 'Missing tools: %s\nInstall them first, then rerun this script.\n' "${missing[*]}"; exit 1; fi
python3 -m venv services/asr/.venv
services/asr/.venv/bin/python -m pip install --upgrade pip
services/asr/.venv/bin/python -m pip install -r services/asr/requirements.txt
pnpm install
echo "Setup complete. Copy .env.example to .env.local and set matching ASR_SHARED_SECRET values."
