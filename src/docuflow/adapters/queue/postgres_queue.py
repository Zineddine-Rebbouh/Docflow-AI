class PostgresJobQueue:
    """Postgres-backed queue using SELECT ... FOR UPDATE SKIP LOCKED."""

    def __init__(self, dsn: str) -> None:
        self._dsn = dsn

    def enqueue(self, job_id: str) -> None:
        raise NotImplementedError("create the jobs table in migrations")

    def dequeue(self) -> str | None:
        raise NotImplementedError("create the jobs table in migrations")
