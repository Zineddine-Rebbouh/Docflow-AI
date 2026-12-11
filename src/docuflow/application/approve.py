from docuflow.domain.document import Document, DocumentStatus


def approve_document(document: Document) -> Document:
    document.status = DocumentStatus.APPROVED
    return document
