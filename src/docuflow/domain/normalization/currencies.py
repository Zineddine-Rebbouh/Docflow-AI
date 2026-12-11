_SYMBOLS = {"$": "USD", "€": "EUR", "£": "GBP"}


def normalize_currency(value: str) -> str | None:
    value = value.strip()
    if value in _SYMBOLS:
        return _SYMBOLS[value]
    if len(value) == 3 and value.isalpha():
        return value.upper()
    return None
