class S3FileStore:
    """S3-backed file store. Requires boto3 and a configured bucket."""

    def __init__(self, bucket: str) -> None:
        self._bucket = bucket

    def save(self, key: str, content: bytes) -> str:
        raise NotImplementedError("configure boto3 client for the bucket")

    def load(self, key: str) -> bytes:
        raise NotImplementedError("configure boto3 client for the bucket")
