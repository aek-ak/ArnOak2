#!/usr/bin/env bash
set -euo pipefail
cloudflared tunnel --url http://localhost:8001 2>&1 | while IFS= read -r line; do
  echo "$line"
  if [[ "$line" =~ (https://[a-zA-Z0-9-]+\.trycloudflare\.com) ]]; then
    echo "PUBLIC ASR URL: ${BASH_REMATCH[1]}"
    echo "Set this as ASR_BASE_URL in Vercel. Quick Tunnel URLs change when restarted."
  fi
done
