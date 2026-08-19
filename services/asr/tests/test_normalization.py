from services.asr.normalization import normalize_text


def test_normalizes_unicode_whitespace_and_punctuation():
    assert normalize_text("  มัน\u200bเห็น\r\nผีเสื้อ!  ", for_scoring=True) == "มันเห็น ผีเสื้อ"
