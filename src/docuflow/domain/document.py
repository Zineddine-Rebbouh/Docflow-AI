from datetime import datetime
from enum import StrEnum

from pydantic import BaseModel


class DocumentStatus(StrEnum):
    UPLOADED = "uploaded"
    PROCESSING = "processing"
    NEEDS_REVIEW = "needs_review"
    APPROVED = "approved"
    REJECTED = "rejected"


class Document(BaseModel):
    id: str
    filename: str
    content_type: str
    status: DocumentStatus = DocumentStatus.UPLOADED
    created_at: datetime

    def mark_processing(self) -> None:
        self.status = DocumentStatus.PROCESSING

    def mark_review(self) -> None:
        self.status = DocumentStatus.NEEDS_REVIEW
