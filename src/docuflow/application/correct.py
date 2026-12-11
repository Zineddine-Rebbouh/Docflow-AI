from docuflow.domain.invoice import Invoice


def correct_invoice(invoice: Invoice, updates: dict) -> Invoice:
    return invoice.model_copy(update=updates)
