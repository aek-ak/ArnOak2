# Typhoon ASR

The ASR service uses `typhoon-ai/typhoon-whisper-turbo`. It loads the model once in a background startup thread and reports `loading`, `ok`, or `error` from `/health`.

Device selection is CUDA → MPS → CPU. CUDA uses bfloat16 when supported and float16 otherwise; MPS uses float16; CPU uses float32. First use downloads model files into the Hugging Face cache. ArnOrk never sends the expected passage as a recognition hint.

Input is converted by FFmpeg to 16 kHz mono signed 16-bit PCM WAV. Temporary source and WAV files are removed after inference. `/transcribe` requires `Authorization: Bearer …`, caps input at 4 MB, and returns the transcript plus deterministic PyThaiNLP tokens. Timestamps are not invented.

The current execution environment did not include FFmpeg or a Typhoon-compatible PyTorch installation, so full model inference must be verified on the intended Mac or Windows presentation machine.
