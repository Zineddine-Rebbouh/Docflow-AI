class RedisJobQueue:
    """Redis-backed queue."""

    def __init__(self, url: str) -> None:
        self._url = url

    def enqueue(self, job_id: str) -> None:
        raise NotImplementedError("install redis and connect to the URL")

    def dequeue(self) -> str | None:
        raise NotImplementedError("install redis and connect to the URL")
