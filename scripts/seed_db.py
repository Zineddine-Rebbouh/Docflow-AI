"""Seed the database with a couple of documents for local development."""

import uuid
from datetime import UTC, datetime

from docuflow.domain.document import Document, DocumentStatus


def seed() -> list[Document]:
    now = datetime.now(UTC)
    return [
        Document(
            id=str(uuid.uuid4()),
            filename="sample-invoice.pdf",
            content_type="application/pdf",
            status=DocumentStatus.UPLOADED,
            created_at=now,
        )
    ]


if __name__ == "__main__":
    for document in seed():
        print(document.model_dump_json())
