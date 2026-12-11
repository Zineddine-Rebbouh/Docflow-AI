from sqlalchemy.orm import Session

from docuflow.adapters.persistence.models import DocumentRow
from docuflow.domain.document import Document, DocumentStatus


class DocumentRepository:
    def __init__(self, session: Session) -> None:
        self._session = session

    def add(self, document: Document) -> None:
        self._session.add(
            DocumentRow(
                id=document.id,
                filename=document.filename,
                status=document.status.value,
            )
        )
        self._session.commit()

    def get(self, document_id: str) -> DocumentStatus | None:
        row = self._session.get(DocumentRow, document_id)
        return DocumentStatus(row.status) if row else None
