from docuflow.adapters.storage.local import LocalFileStore


def test_local_store_round_trip(tmp_path):
    store = LocalFileStore(tmp_path)
    store.save("doc.txt", b"hello")
    assert store.load("doc.txt") == b"hello"
