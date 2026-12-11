from pathlib import Path


class LocalFileStore:
    def __init__(self, root: str | Path) -> None:
        self._root = Path(root)
        self._root.mkdir(parents=True, exist_ok=True)

    def save(self, key: str, content: bytes) -> str:
        (self._root / key).write_bytes(content)
        return key

    def load(self, key: str) -> bytes:
        return (self._root / key).read_bytes()
