from typing import Protocol


class FileStore(Protocol):
    def save(self, key: str, content: bytes) -> str: ...

    def load(self, key: str) -> bytes: ...
