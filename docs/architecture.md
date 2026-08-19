# Architecture

```text
Browser microphone (MediaRecorder, 40 kbps, max 60 s)
  → Next.js /api/reading/analyze (max 4 MB, passage loaded server-side)
  → authenticated ASR_BASE_URL/transcribe (audio only)
  → Typhoon Whisper Turbo (Thai transcript)
  → PyThaiNLP newmm (recognized tokens)
  → deterministic TypeScript sequence alignment
  → metrics + difficult-word practice
  → IndexedDB session repository
  → student result and teacher dashboard in the same browser profile
```

Typhoon hears speech. PyThaiNLP segments Thai. ArnOrk aligns and scores. Browser speech synthesis is used only to play a practice word. No LLM determines reading correctness.

## Trust boundaries

- The browser cannot supply expected passage text; it supplies only `passageId`, audio, and a duration hint.
- Next.js caps audio before proxying and loads the canonical passage locally.
- The ASR service requires a bearer secret and receives no child identity.
- Raw audio is normalized in temporary files and deleted in `finally` blocks.
- `ASR_SHARED_SECRET` is server-only. The system page never displays it.

## Persistence

`SessionRepository` is the UI-facing abstraction. The MVP implementation uses IndexedDB and merges immutable seed history with real local sessions. A future Postgres implementation can replace this interface without changing student or teacher screens.
