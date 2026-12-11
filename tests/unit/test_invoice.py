from datetime import date
from decimal import Decimal

import pytest
from pydantic import ValidationError

from docuflow.domain.invoice import Invoice


def test_valid_invoice():
    invoice = Invoice(
        supplier_name="Acme Ltd",
        invoice_number="INV-001",
        invoice_date="2024-03-15",
        currency="EUR",
        subtotal="100.00",
        tax="21.00",
        total="121.00",
    )

    assert invoice.invoice_date == date(2024, 3, 15)
    assert invoice.subtotal == Decimal("100.00")
    assert invoice.tax == Decimal("21.00")
    assert invoice.total == Decimal("121.00")
    assert isinstance(invoice.total, Decimal)


def test_invalid_date_is_rejected():
    with pytest.raises(ValidationError):
        Invoice(invoice_date="2024-13-01")


def test_float_amount_is_converted_safely():
    invoice = Invoice(subtotal=0.1, tax=0.2, total=19.99)

    assert invoice.subtotal == Decimal("0.1")
    assert str(invoice.subtotal) == "0.1"
    assert invoice.total == Decimal("19.99")
    assert isinstance(invoice.total, Decimal)
