# อ่านออก — ArnOrk AI

**AI ที่ช่วยฟังเด็กอ่านทีละคน** — a fast Thai EdTech web MVP for ป.1–3 students and teachers. ArnOrk records real browser microphone audio, sends audio only to a local/remote Typhoon service, segments the transcript with PyThaiNLP, aligns it deterministically with the selected passage, and turns the evidence into student practice and a teacher dashboard.

ArnOrk is an educational assistance prototype. It is not an official RT scoring system, does not diagnose dyslexia or development, and does not replace teacher judgment.

## Architecture

Browser → Next.js App Router → authenticated ASR proxy → `typhoon-ai/typhoon-whisper-turbo` → PyThaiNLP `newmm` → dynamic-programming alignment → metrics/practice → IndexedDB → student and teacher views. See [docs/architecture.md](docs/architecture.md).

## Repository structure

- `app/`: landing, student/teacher routes, and server-only API routes
- `components/`: role navigation, recorder, results, dashboards, and review UI
- `lib/`: passages, deterministic reading logic, seed history, IndexedDB repository
- `services/asr/`: FastAPI Typhoon service, audio normalization, Thai tokenization, tests
- `scripts/`: macOS/Windows setup, run, tunnel, and warm-up commands
- `docs/`: research, architecture, Typhoon, Vercel, and demo notes
- `tests/`: Vitest and Playwright coverage

## Requirements

Node.js 20+, pnpm, Python 3.11–3.13 recommended for current PyTorch wheels, FFmpeg, and Cloudflare Tunnel. A recent CUDA GPU or Apple Silicon MPS is recommended; CPU is supported but slower.

## Run locally

Copy `.env.example` to `.env.local`, replace placeholder secrets, and export the same `ASR_SHARED_SECRET` in the ASR terminal. Never prefix it with `NEXT_PUBLIC_`.

### macOS

```bash
git clone https://github.com/aek-ak/ArnOak2.git
cd ArnOak2
./scripts/setup-macos.sh
# terminal 1
export ASR_SHARED_SECRET='your-local-secret'
./scripts/run-asr-macos.sh
# terminal 2
./scripts/dev-macos.sh
```

### Windows PowerShell

```powershell
git clone https://github.com/aek-ak/ArnOak2.git
cd ArnOak2
.\scripts\setup-windows.ps1
# terminal 1
$env:ASR_SHARED_SECRET = "your-local-secret"
.\scripts\run-asr-windows.ps1
# terminal 2
.\scripts\dev-windows.ps1
```

Open `http://localhost:3000`. Typhoon health is `http://127.0.0.1:8001/health`.

## Cloudflare Tunnel and Vercel

Start the ASR service, run `scripts/run-tunnel-macos.sh` or `scripts/run-tunnel-windows.ps1`, and set the printed HTTPS endpoint as `ASR_BASE_URL` in Vercel. The quick URL changes after restart. Configure all variables below, then deploy project `arnork2` with `vercel`, verify Preview, and promote with `vercel --prod`. Full steps: [docs/vercel.md](docs/vercel.md).

## Environment variables

- `NEXT_PUBLIC_APP_ENV`
- `ASR_BASE_URL`
- `ASR_SHARED_SECRET`
- `DEMO_ACCESS_CODE`
- `STORE_RAW_AUDIO`
- `NEXT_PUBLIC_SITE_URL` (optional metadata base)

An empty `DEMO_ACCESS_CODE` keeps local development open. When configured, protected routes require an HttpOnly same-site cookie derived server-side from the code.

## Demo

Class code: `ARNORK26`. Choose **เข้าโหมดทดลอง** for มะลิ, read the daily passage, inspect the real result, practice a difficult word, and switch directly to the teacher view. See [docs/demo.md](docs/demo.md).

## Testing

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm exec playwright test
python -m pytest
```

Automated browser tests may mock/avoid microphone and ASR. The development application has no fake transcription fallback.

## Privacy and security

The browser sends audio only—never child identity—to Typhoon. Audio is capped at 4 MB/60 seconds, normalized to a temporary WAV, and discarded. No raw voice files or secrets belong in Git. `STORE_RAW_AUDIO=false` documents the default and the implementation always discards audio in this MVP. Teacher overrides never overwrite original AI evidence.

## Troubleshooting

- **Typhoon offline:** confirm `/health`, matching secrets, FFmpeg, and `ASR_BASE_URL`.
- **Model loading:** first start downloads a large Hugging Face model; use the warm script before a demo.
- **No microphone:** serve over `localhost` or HTTPS, permit browser access, and use current Chrome, Edge, or Safari.
- **Vercel cannot reach localhost:** start Cloudflare Tunnel and update `ASR_BASE_URL`.
- **CPU is slow:** use MPS/CUDA and verify the device on `/teacher/system`.
- **Python 3.14:** current PyTorch wheels may lag; install Python 3.11–3.13 and recreate `services/asr/.venv`.

## Known AI limitations

ASR can be affected by noise, microphone quality, dialect, child speech, and similar-sounding Thai words. Word segmentation and alignment are deterministic but not phoneme-level pronunciation analysis. WPM is an estimate. A teacher should review important decisions.
