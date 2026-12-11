from typing import Protocol

from docuflow.domain.invoice import Invoice


class Extractor(Protocol):
    def extract(self, text: str) -> Invoice: ...
