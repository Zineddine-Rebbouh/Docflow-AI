"""Generate small synthetic invoice text files for pipeline testing."""

from pathlib import Path

from docuflow.domain.normalization import parse_amount


def render(index: int) -> str:
    subtotal = 100 + index
    tax = round(subtotal * 0.21, 2)
    return (
        f"Invoice No: INV-{index:04d}\n"
        f"Date: 2024-03-{(index % 28) + 1:02d}\n"
        f"Subtotal: {subtotal:.2f}\n"
        f"Tax: {tax:.2f}\n"
        f"Total: {subtotal + tax:.2f}\n"
    )


def generate(out_dir: str | Path, count: int = 10) -> None:
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    for index in range(1, count + 1):
        (out / f"invoice_{index:04d}.txt").write_text(render(index), encoding="utf-8")


if __name__ == "__main__":
    generate("data/processed/synthetic", count=10)
    assert parse_amount("1,234.50") is not None
