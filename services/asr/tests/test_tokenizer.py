from services.asr.tokenizer import tokenize_thai


def test_newmm_preserves_arnork_compounds():
    assert tokenize_thai("มันเห็นผีเซื้อบินผ่านมา") == ["มัน", "เห็น", "ผีเซื้อ", "บิน", "ผ่านมา"]
