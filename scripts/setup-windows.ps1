$ErrorActionPreference = "Stop"
$required = @("python", "node", "pnpm", "ffmpeg", "cloudflared")
$missing = $required | Where-Object { -not (Get-Command $_ -ErrorAction SilentlyContinue) }
if ($missing.Count) { Write-Host "Missing tools: $($missing -join ', ')"; Write-Host "Install them first, then rerun this script. Drivers are never installed automatically."; exit 1 }
if (Get-Command nvidia-smi -ErrorAction SilentlyContinue) { Write-Host "NVIDIA driver detected; PyTorch will verify CUDA separately." } else { Write-Host "No nvidia-smi detected; Typhoon will use CPU if CUDA is unavailable." }
python -m venv services/asr/.venv
& services/asr/.venv/Scripts/python.exe -m pip install --upgrade pip
& services/asr/.venv/Scripts/python.exe -m pip install -r services/asr/requirements.txt
pnpm install
Write-Host "Setup complete. Copy .env.example to .env.local and set matching ASR_SHARED_SECRET values."
