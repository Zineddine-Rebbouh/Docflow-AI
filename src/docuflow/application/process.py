from docuflow.domain.document import Document, DocumentStatus
from docuflow.domain.invoice import Invoice
from docuflow.domain.validation import ValidationIssue, validate_invoice
from docuflow.ports.extractor import Extractor
from docuflow.ports.ocr_engine import OCREngine


def process_document(
    document: Document, image: bytes, ocr: OCREngine, extractor: Extractor
) -> tuple[Invoice, list[ValidationIssue]]:
    document.mark_processing()
    text = ocr.extract_text(image)
    invoice = extractor.extract(text)
    issues = validate_invoice(invoice)
    if issues:
        document.mark_review()
    else:
        document.status = DocumentStatus.NEEDS_REVIEW
    return invoice, issues
