import re
import unicodedata

ZERO_WIDTH_RE = re.compile(r"[\u200b\u200c\u200d\ufeff]")
PUNCTUATION_RE = re.compile(r"[\.,!?;:…“”‘’\"'()\[\]{}\-—_/\\|ๆฯ๏฿]+")
WHITESPACE_RE = re.compile(r"\s+")


def normalize_text(text: str, *, for_scoring: bool = False) -> str:
    normalized = unicodedata.normalize("NFC", text or "")
    normalized = normalized.replace("\r\n", "\n").replace("\r", "\n")
    normalized = ZERO_WIDTH_RE.sub("", normalized)
    if for_scoring:
        normalized = PUNCTUATION_RE.sub(" ", normalized)
    return WHITESPACE_RE.sub(" ", normalized).strip()
