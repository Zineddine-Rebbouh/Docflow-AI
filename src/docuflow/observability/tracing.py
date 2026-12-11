from contextlib import contextmanager


@contextmanager
def trace(span: str):
    yield span
