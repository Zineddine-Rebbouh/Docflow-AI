from docuflow.domain.document import Document
from docuflow.ports.file_store import FileStore
from docuflow.ports.job_queue import JobQueue


def submit_document(
    document: Document, content: bytes, store: FileStore, queue: JobQueue
) -> str:
    key = store.save(document.id, content)
    queue.enqueue(document.id)
    return key
