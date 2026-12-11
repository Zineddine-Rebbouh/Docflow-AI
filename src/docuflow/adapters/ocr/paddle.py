class PaddleOCR:
    """OCR adapter backed by PaddleOCR."""

    def extract_text(self, image: bytes) -> str:
        raise NotImplementedError("install paddleocr and load the model")
