$ErrorActionPreference = "Stop"
if (-not $env:ASR_SHARED_SECRET) { throw "Set ASR_SHARED_SECRET before starting Typhoon." }
$env:PYTHONPATH = (Get-Location).Path
& services/asr/.venv/Scripts/python.exe -m uvicorn services.asr.server:app --host 127.0.0.1 --port 8001
