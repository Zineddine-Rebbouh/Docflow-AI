"""Download or fetch the raw datasets into data/raw.

Wire this to DVC (`dvc pull`) or your dataset host. Kept dependency-free.
"""

from pathlib import Path

RAW = Path("data/raw")


def main() -> None:
    RAW.mkdir(parents=True, exist_ok=True)
    print(f"Place raw datasets in {RAW.resolve()}")
    print("If the project uses DVC, run `dvc pull` instead.")


if __name__ == "__main__":
    main()
