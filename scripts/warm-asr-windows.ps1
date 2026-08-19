$ErrorActionPreference = "Stop"
if (-not $env:ASR_SHARED_SECRET) { throw "Set ASR_SHARED_SECRET first." }
$warmFile = Join-Path ([System.IO.Path]::GetTempPath()) "arnork-warm.wav"
try { ffmpeg -hide_banner -loglevel error -f lavfi -i "anullsrc=r=16000:cl=mono" -t 1 -c:a pcm_s16le -y $warmFile; curl.exe --fail --silent --show-error -H "Authorization: Bearer $env:ASR_SHARED_SECRET" -F "audio=@$warmFile" http://127.0.0.1:8001/transcribe | Out-Null; Write-Host "Typhoon warm-up complete. Check http://127.0.0.1:8001/health" } finally { if (Test-Path $warmFile) { Remove-Item -LiteralPath $warmFile -Force } }
