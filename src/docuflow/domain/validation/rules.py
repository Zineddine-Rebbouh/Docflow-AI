from dataclasses import dataclass
from decimal import Decimal

from docuflow.domain.invoice import Invoice

TOLERANCE = Decimal("0.01")


@dataclass(frozen=True)
class ValidationIssue:
    code: str
    message: str


def check_totals(invoice: Invoice) -> list[ValidationIssue]:
    if invoice.subtotal is None or invoice.tax is None or invoice.total is None:
        return []
    expected = invoice.subtotal + invoice.tax
    if abs(expected - invoice.total) > TOLERANCE:
        return [
            ValidationIssue(
                code="totals_mismatch",
                message=f"subtotal + tax = {expected}, total = {invoice.total}",
            )
        ]
    return []


def check_vat(invoice: Invoice) -> list[ValidationIssue]:
    if invoice.subtotal in (None, 0) or invoice.tax is None:
        return []
    rate = (invoice.tax / invoice.subtotal).quantize(Decimal("0.0001"))
    if rate > Decimal("1"):
        return [ValidationIssue(code="vat_out_of_range", message=f"vat rate {rate}")]
    return []


def validate_invoice(invoice: Invoice) -> list[ValidationIssue]:
    return [*check_totals(invoice), *check_vat(invoice)]
