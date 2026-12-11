from docuflow.domain.invoice import Invoice
from docuflow.domain.validation import validate_invoice


def test_balanced_invoice_passes():
    invoice = Invoice(subtotal="100.00", tax="21.00", total="121.00")
    assert validate_invoice(invoice) == []


def test_totals_mismatch_is_reported():
    invoice = Invoice(subtotal="100.00", tax="21.00", total="120.00")
    codes = {issue.code for issue in validate_invoice(invoice)}
    assert "totals_mismatch" in codes


def test_incomplete_invoice_is_not_flagged():
    invoice = Invoice(total="121.00")
    assert validate_invoice(invoice) == []
