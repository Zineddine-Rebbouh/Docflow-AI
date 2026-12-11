import re

from docuflow.domain.invoice import Invoice
from docuflow.domain.normalization import parse_amount, parse_date


class RuleExtractor:
    """Regex-based extractor for the common invoice fields."""

    def extract(self, text: str) -> Invoice:
        return Invoice(
            invoice_number=self._first(r"invoice\s*(?:no\.?|number)?\s*[:\-]?\s*(\S+)", text),
            invoice_date=parse_date(self._first(r"date\s*[:\-]?\s*(\d[\d./-]+)", text) or ""),
            total=self._amount(r"total\s*[:\-]?\s*([^\n]+)", text),
        )

    @staticmethod
    def _first(pattern: str, text: str) -> str | None:
        match = re.search(pattern, text, re.IGNORECASE)
        return match.group(1) if match else None

    @staticmethod
    def _amount(pattern: str, text: str):
        match = re.search(pattern, text, re.IGNORECASE)
        return parse_amount(match.group(1)) if match else None
