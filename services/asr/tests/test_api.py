import os
from unittest.mock import patch

os.environ["ARNORK_SKIP_MODEL_LOAD"] = "1"
os.environ["ASR_SHARED_SECRET"] = "test-secret"

from fastapi.testclient import TestClient
from services.asr.server import app, model


def test_health_is_public():
    with TestClient(app) as client:
        response = client.get("/health")
        assert response.status_code == 200
        assert response.json()["model"] == "typhoon-ai/typhoon-whisper-turbo"


def test_transcribe_requires_bearer_secret():
    with TestClient(app) as client:
        response = client.post("/transcribe", files={"audio": ("sample.webm", b"audio", "audio/webm")})
        assert response.status_code == 401


def test_transcribe_returns_real_model_result_contract_when_stubbed():
    with patch.object(model, "ready", True), patch.object(model, "device", "cpu"), patch.object(model, "transcribe", return_value=("มันเห็นผีเสื้อ", 42)), patch("services.asr.server.normalize_audio", return_value=1200):
        with TestClient(app) as client:
            response = client.post("/transcribe", headers={"Authorization": "Bearer test-secret"}, files={"audio": ("sample.webm", b"audio", "audio/webm")})
            assert response.status_code == 200
            assert response.json()["tokens"] == ["มัน", "เห็น", "ผีเสื้อ"]
