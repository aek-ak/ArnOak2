#!/usr/bin/env bash
set -euo pipefail
: "${ASR_SHARED_SECRET:?Set ASR_SHARED_SECRET first}"
tmp_file="$(mktemp -t arnork-warm-XXXXXX.wav)"
trap 'rm -f "$tmp_file"' EXIT
ffmpeg -hide_banner -loglevel error -f lavfi -i anullsrc=r=16000:cl=mono -t 1 -c:a pcm_s16le "$tmp_file"
curl --fail --silent --show-error -H "Authorization: Bearer $ASR_SHARED_SECRET" -F "audio=@$tmp_file" http://127.0.0.1:8001/transcribe >/dev/null
echo "Typhoon warm-up complete. Check http://127.0.0.1:8001/health"
