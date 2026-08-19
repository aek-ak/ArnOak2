from __future__ import annotations

import hmac
import os
import tempfile
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI, File, Header, HTTPException, UploadFile

from .audio import normalize_audio
from .model import MODEL_ID, model
from .tokenizer import tokenize_thai

MAX_AUDIO_BYTES = 4_000_000


@asynccontextmanager
async def lifespan(_: FastAPI):
    if os.getenv("ARNORK_SKIP_MODEL_LOAD") != "1":
        model.start_background_load()
    yield


app = FastAPI(title="ArnOrk Typhoon ASR", version="0.1.0", lifespan=lifespan)


@app.get("/health")
def health():
    return {"status": model.status, "model": MODEL_ID, "device": model.device, "ready": model.ready}


@app.get("/model-info")
def model_info():
    return {"model": MODEL_ID, "device": model.device, "dtype": model.dtype, "ready": model.ready, "status": model.status}


def require_auth(authorization: str | None) -> None:
    secret = os.getenv("ASR_SHARED_SECRET", "")
    if not secret:
        raise HTTPException(status_code=503, detail="ASR shared secret is not configured")
    expected = f"Bearer {secret}"
    if not authorization or not hmac.compare_digest(authorization, expected):
        raise HTTPException(status_code=401, detail="Unauthorized")


@app.post("/transcribe")
async def transcribe(audio: UploadFile = File(...), authorization: str | None = Header(default=None)):
    require_auth(authorization)
    if not model.ready:
        raise HTTPException(status_code=503, detail="Model is still loading")
    raw = await audio.read(MAX_AUDIO_BYTES + 1)
    if not raw:
        raise HTTPException(status_code=400, detail="Empty audio")
    if len(raw) > MAX_AUDIO_BYTES:
        raise HTTPException(status_code=413, detail="Audio exceeds 4 MB")
    suffix = Path(audio.filename or "audio.webm").suffix or ".webm"
    source_path: Path | None = None
    normalized_path: Path | None = None
    try:
        with tempfile.NamedTemporaryFile(suffix=suffix, delete=False) as source:
            source.write(raw); source_path = Path(source.name)
        with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as normalized:
            normalized_path = Path(normalized.name)
        audio_duration_ms = normalize_audio(source_path, normalized_path)
        text, inference_duration_ms = model.transcribe(normalized_path)
        return {"text": text, "model": MODEL_ID, "device": model.device, "durationMs": inference_duration_ms, "audioDurationMs": audio_duration_ms, "words": [], "tokens": tokenize_thai(text)}
    except FileNotFoundError as exc:
        raise HTTPException(status_code=503, detail="FFmpeg is not installed") from exc
    except RuntimeError as exc:
        raise HTTPException(status_code=503, detail="Model is not ready") from exc
    finally:
        for path in (source_path, normalized_path):
            if path:
                path.unlink(missing_ok=True)
