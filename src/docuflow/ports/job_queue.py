from typing import Protocol


class JobQueue(Protocol):
    def enqueue(self, job_id: str) -> None: ...

    def dequeue(self) -> str | None: ...
