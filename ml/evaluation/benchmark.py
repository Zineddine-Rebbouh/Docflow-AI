"""Benchmark runner: refuses to pass when accuracy drops below the baseline."""

from ml.evaluation.metrics import document_accuracy

BASELINE = 0.90


def run(rows: list[tuple[dict, dict]]) -> float:
    score = document_accuracy(rows)
    return score


def assert_no_regression(rows: list[tuple[dict, dict]], baseline: float = BASELINE) -> float:
    score = run(rows)
    if score < baseline:
        raise SystemExit(f"regression: {score:.3f} < {baseline:.3f}")
    return score


if __name__ == "__main__":
    sample = [
        ({"total": "121.00", "currency": "EUR"}, {"total": "121.00", "currency": "EUR"}),
    ]
    print(f"accuracy={assert_no_regression(sample):.3f}")
