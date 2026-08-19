from services.asr.alignment import Operation, align_tokens
from services.asr.tokenizer import tokenize_thai


def test_butterfly_substitution():
    result = align_tokens(tokenize_thai("มันเห็นผีเสื้อบินผ่านมา"), tokenize_thai("มันเห็นผีเซื้อบินผ่านมา"))
    butterfly = next(item for item in result if item.referenceWord == "ผีเสื้อ")
    assert butterfly.operation == Operation.SUBSTITUTION
    assert butterfly.recognizedWord == "ผีเซื้อ"


def test_omitted_word():
    result = align_tokens(tokenize_thai("กระต่ายน้อยวิ่งเล่นอยู่กลางทุ่งหญ้า"), tokenize_thai("กระต่ายน้อยวิ่งอยู่กลางทุ่งหญ้า"))
    play = next(item for item in result if item.referenceWord == "เล่น")
    assert play.operation == Operation.OMISSION
    assert play.recognizedWord is None
