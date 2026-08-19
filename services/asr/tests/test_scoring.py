from services.asr.alignment import align_tokens
from services.asr.scoring import calculate_scores


def test_scoring_is_reference_based():
    scores = calculate_scores(align_tokens(["หนึ่ง", "สอง", "สาม", "สี่"], ["หนึ่ง", "ผิด", "สาม"]), 30_000)
    assert scores["accuracy"] == 50
    assert scores["completion"] == 75
    assert scores["estimatedWpm"] == 6
