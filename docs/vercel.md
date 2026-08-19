# Vercel deployment

Vercel hosts the Next.js UI and orchestration routes only. It must not host Typhoon. `ASR_BASE_URL` selects either a local ASR service (development), a laptop exposed through Cloudflare Tunnel (hackathon), or a future GPU endpoint.

## Hackathon path

1. Start Typhoon locally on port 8001.
2. Start `scripts/run-tunnel-macos.sh` or `scripts/run-tunnel-windows.ps1`.
3. Copy the generated `https://…trycloudflare.com` URL to Vercel as `ASR_BASE_URL`.
4. Configure the same strong `ASR_SHARED_SECRET` in Vercel and the local ASR process.
5. Set `NEXT_PUBLIC_APP_ENV=vercel` and `STORE_RAW_AUDIO=false`.

Quick Tunnel URLs change when restarted. If the tunnel is offline, the site and demo history remain available while the reading page reports that Typhoon is offline.

## CLI release

```bash
vercel link --project arnork2
vercel pull --yes
pnpm build
vercel
vercel --prod
```

Before production, verify `/`, `/student`, `/teacher/dashboard`, and `/teacher/system` on Preview. A deployed AI smoke test is valid only when `/teacher/system` reports ready and one real recording receives a Typhoon transcript.
