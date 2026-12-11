from datetime import date
from decimal import Decimal

from docuflow.domain.normalization import (
    normalize_currency,
    normalize_digits,
    parse_amount,
    parse_date,
)


def test_parse_date_accepts_common_formats():
    assert parse_date("2024-03-15") == date(2024, 3, 15)
    assert parse_date("15/03/2024") == date(2024, 3, 15)
    assert parse_date("not a date") is None


def test_parse_amount_strips_separators():
    assert parse_amount("1,234.50") == Decimal("1234.50")
    assert parse_amount("€ 10") == Decimal("10")
    assert parse_amount("n/a") is None


def test_normalize_currency_and_digits():
    assert normalize_currency("€") == "EUR"
    assert normalize_currency("usd") == "USD"
    assert normalize_currency("ruble") is None
    assert normalize_digits("١٢٣") == "123"
