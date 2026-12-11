import os
from dataclasses import dataclass


@dataclass(frozen=True)
class Settings:
    environment: str = os.getenv("DOCUFLOW_ENV", "development")
    database_url: str = os.getenv("DOCUFLOW_DATABASE_URL", "sqlite:///./docuflow.db")
    storage_root: str = os.getenv("DOCUFLOW_STORAGE_ROOT", "data/raw")
    queue_backend: str = os.getenv("DOCUFLOW_QUEUE_BACKEND", "postgres")


def get_settings() -> Settings:
    return Settings()
