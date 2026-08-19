from __future__ import annotations

from dataclasses import asdict, dataclass
from enum import Enum


class Operation(str, Enum):
    MATCH = "MATCH"
    SUBSTITUTION = "SUBSTITUTION"
    OMISSION = "OMISSION"
    INSERTION = "INSERTION"


@dataclass
class AlignedToken:
    referenceWord: str | None
    recognizedWord: str | None
    operation: Operation
    referenceIndex: int | None
    similarity: float | None = None

    def to_dict(self) -> dict:
        value = asdict(self)
        value["operation"] = self.operation.value
        return value


def _similarity(left: str, right: str) -> float:
    a, b = list(left), list(right)
    matrix = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in range(len(a) + 1): matrix[i][0] = i
    for j in range(len(b) + 1): matrix[0][j] = j
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            matrix[i][j] = min(matrix[i - 1][j] + 1, matrix[i][j - 1] + 1, matrix[i - 1][j - 1] + (a[i - 1] != b[j - 1]))
    return max(0.0, 1.0 - matrix[-1][-1] / max(len(a), len(b), 1))


def align_tokens(reference: list[str], recognized: list[str]) -> list[AlignedToken]:
    rows, cols = len(reference) + 1, len(recognized) + 1
    dp = [[0] * cols for _ in range(rows)]
    for i in range(rows): dp[i][0] = i
    for j in range(cols): dp[0][j] = j
    for i in range(1, rows):
        for j in range(1, cols):
            dp[i][j] = min(dp[i - 1][j - 1] + (reference[i - 1] != recognized[j - 1]), dp[i - 1][j] + 1, dp[i][j - 1] + 1)
    output: list[AlignedToken] = []
    i, j = len(reference), len(recognized)
    while i or j:
        if i and j and dp[i][j] == dp[i - 1][j - 1] + (reference[i - 1] != recognized[j - 1]):
            match = reference[i - 1] == recognized[j - 1]
            output.append(AlignedToken(reference[i - 1], recognized[j - 1], Operation.MATCH if match else Operation.SUBSTITUTION, i - 1, 1.0 if match else _similarity(reference[i - 1], recognized[j - 1])))
            i -= 1; j -= 1
        elif i and dp[i][j] == dp[i - 1][j] + 1:
            output.append(AlignedToken(reference[i - 1], None, Operation.OMISSION, i - 1))
            i -= 1
        else:
            output.append(AlignedToken(None, recognized[j - 1], Operation.INSERTION, None))
            j -= 1
    return list(reversed(output))
