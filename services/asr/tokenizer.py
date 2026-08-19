from functools import lru_cache

from .normalization import normalize_text

ARNORK_TERMS = {
    "กระต่ายน้อย", "ทุ่งหญ้า", "ผีเสื้อ", "ผีเซื้อ", "ผ่านมา", "สนุกสนาน",
    "ตอนเช้า", "ฝนตก", "กางร่ม", "โรงเรียน", "ด้วยกัน", "นกน้อย", "กิ่งไม้",
    "ร้องเพลง", "มีความสุข", "หลังบ้าน", "รดน้ำ", "เติบโต", "ผลไม้", "คุณยาย",
    "คนขับ", "โบกมือ", "ทักทาย", "ผักสด", "ห้องสมุด", "ทั้งคู่", "พอดีคำ",
    "น้ำกะทิ", "ข้าวเหนียวมูน", "เอร็ดอร่อย", "หน้าบ้าน", "ตัวเล็ก", "กลับมา",
}


@lru_cache(maxsize=1)
def _dictionary():
    from pythainlp.corpus.common import thai_words
    from pythainlp.util import Trie
    # Split the pedagogically meaningful verbs so omissions such as “เล่น” remain visible.
    words = set(thai_words()).difference({"วิ่งเล่น"}).union(ARNORK_TERMS, {"วิ่ง", "เล่น"})
    return Trie(words)


def tokenize_thai(text: str) -> list[str]:
    from pythainlp.tokenize import word_tokenize
    normalized = normalize_text(text, for_scoring=True)
    if not normalized:
        return []
    return [token.strip() for token in word_tokenize(normalized, engine="newmm", custom_dict=_dictionary(), keep_whitespace=False) if token.strip()]
