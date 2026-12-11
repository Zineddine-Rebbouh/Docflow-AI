from datetime import date
from decimal import Decimal

from pydantic import BaseModel, field_validator


class Invoice(BaseModel):
    supplier_name: str | None = None
    invoice_number: str | None = None
    invoice_date: date | None = None
    currency: str | None = None
    subtotal: Decimal | None = None
    tax: Decimal | None = None
    total: Decimal | None = None

    @field_validator("subtotal", "tax", "total", mode="before")
    @classmethod
    def _decimal_from_float(cls, value):
        if isinstance(value, float):
            return Decimal(str(value))
        return value
