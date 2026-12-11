from decimal import Decimal, InvalidOperation


def parse_amount(value: str) -> Decimal | None:
    cleaned = value.strip().replace(" ", "").replace(",", "")
    cleaned = cleaned.replace("$", "").replace("€", "").replace("£", "")
    try:
        return Decimal(cleaned)
    except InvalidOperation:
        return None
