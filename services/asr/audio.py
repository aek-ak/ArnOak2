from __future__ import annotations

import subprocess
import wave
from pathlib import Path


def normalize_audio(source: Path, destination: Path) -> int:
    command = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", str(source), "-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le", str(destination)]
    subprocess.run(command, check=True, capture_output=True)
    with wave.open(str(destination), "rb") as audio:
        return round(audio.getnframes() / audio.getframerate() * 1000)
