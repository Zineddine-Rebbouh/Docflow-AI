from pydantic import BaseModel


class DocumentOut(BaseModel):
    id: str
    filename: str
    status: str


class UploadResult(BaseModel):
    document_id: str
    status: str
