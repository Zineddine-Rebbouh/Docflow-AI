def field_accuracy(expected: dict, predicted: dict) -> float:
    if not expected:
        return 0.0
    hits = sum(1 for key, value in expected.items() if predicted.get(key) == value)
    return hits / len(expected)


def document_accuracy(rows: list[tuple[dict, dict]]) -> float:
    if not rows:
        return 0.0
    return sum(field_accuracy(e, p) for e, p in rows) / len(rows)
