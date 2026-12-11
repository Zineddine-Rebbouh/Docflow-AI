class DocTR:
    """OCR adapter backed by docTR."""

    def extract_text(self, image: bytes) -> str:
        raise NotImplementedError("install python-doctr and load the model")
