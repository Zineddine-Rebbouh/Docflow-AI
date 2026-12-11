import uuid
from datetime import UTC, datetime

from fastapi import APIRouter, UploadFile

from docuflow.api.schemas import UploadResult
from docuflow.domain.document import Document, DocumentStatus

router = APIRouter(prefix="/documents", tags=["documents"])

_documents: dict[str, Document] = {}


@router.post("", response_model=UploadResult)
async def upload_document(file: UploadFile) -> UploadResult:
    document = Document(
        id=str(uuid.uuid4()),
        filename=file.filename or "upload",
        content_type=file.content_type or "application/octet-stream",
        status=DocumentStatus.UPLOADED,
        created_at=datetime.now(UTC),
    )
    _documents[document.id] = document
    return UploadResult(document_id=document.id, status=document.status.value)
