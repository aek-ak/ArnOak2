from __future__ import annotations

import threading
import time
from pathlib import Path

from .device import select_device

MODEL_ID = "typhoon-ai/typhoon-whisper-turbo"


class TyphoonModel:
    def __init__(self):
        self.pipe = None
        self.device = "detecting"
        self.dtype = "unknown"
        self.status = "loading"
        self.ready = False
        self.error: str | None = None
        self._lock = threading.Lock()

    def load(self) -> None:
        with self._lock:
            if self.ready or self.pipe is not None:
                return
            try:
                import torch
                from transformers import AutoModelForSpeechSeq2Seq, AutoProcessor, pipeline
                config = select_device(torch)
                self.device, self.dtype = config.device, config.dtype_name
                dtype = getattr(torch, config.dtype_name)
                model = AutoModelForSpeechSeq2Seq.from_pretrained(MODEL_ID, torch_dtype=dtype, low_cpu_mem_usage=True, use_safetensors=True)
                model.to(config.device)
                processor = AutoProcessor.from_pretrained(MODEL_ID)
                self.pipe = pipeline("automatic-speech-recognition", model=model, tokenizer=processor.tokenizer, feature_extractor=processor.feature_extractor, torch_dtype=dtype, device=config.device)
                self.status, self.ready = "ok", True
            except Exception as exc:
                self.status, self.ready, self.error = "error", False, type(exc).__name__

    def start_background_load(self) -> None:
        threading.Thread(target=self.load, daemon=True, name="typhoon-model-loader").start()

    def transcribe(self, audio_path: Path) -> tuple[str, int]:
        if not self.ready or self.pipe is None:
            raise RuntimeError("model_not_ready")
        started = time.perf_counter()
        result = self.pipe(str(audio_path), generate_kwargs={"language": "th", "task": "transcribe"}, return_timestamps=False)
        return str(result.get("text", "")).strip(), round((time.perf_counter() - started) * 1000)


model = TyphoonModel()
