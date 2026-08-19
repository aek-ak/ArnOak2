$ErrorActionPreference = "Stop"
cloudflared tunnel --url http://localhost:8001 2>&1 | ForEach-Object {
  $line = $_.ToString(); Write-Host $line
  if ($line -match 'https://[a-zA-Z0-9-]+\.trycloudflare\.com') { Write-Host "PUBLIC ASR URL: $($Matches[0])"; Write-Host "Set this as ASR_BASE_URL in Vercel. Quick Tunnel URLs change when restarted." }
}
