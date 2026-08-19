from .alignment import AlignedToken, Operation


def calculate_scores(alignment: list[AlignedToken], duration_ms: int) -> dict:
    reference_count = sum(item.referenceWord is not None for item in alignment)
    matches = sum(item.operation == Operation.MATCH for item in alignment)
    omissions = sum(item.operation == Operation.OMISSION for item in alignment)
    substitutions = sum(item.operation == Operation.SUBSTITUTION for item in alignment)
    insertions = sum(item.operation == Operation.INSERTION for item in alignment)
    safe = max(reference_count, 1)
    minutes = max(duration_ms / 60_000, 1 / 60)
    return {
        "accuracy": round(matches / safe * 100),
        "completion": round((reference_count - omissions) / safe * 100),
        "estimatedWpm": round((matches + substitutions) / minutes),
        "matchCount": matches,
        "omissionCount": omissions,
        "substitutionCount": substitutions,
        "insertionCount": insertions,
        "referenceTokenCount": reference_count,
    }
