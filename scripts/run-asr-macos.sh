#!/usr/bin/env bash
set -euo pipefail
export PYTORCH_ENABLE_MPS_FALLBACK=1
export PYTHONPATH="$(pwd)"
: "${ASR_SHARED_SECRET:?Set ASR_SHARED_SECRET before starting Typhoon}"
exec services/asr/.venv/bin/python -m uvicorn services.asr.server:app --host 127.0.0.1 --port 8001
