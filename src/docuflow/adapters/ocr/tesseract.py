class TesseractOCR:
    """OCR adapter backed by Tesseract."""

    def extract_text(self, image: bytes) -> str:
        raise NotImplementedError("install pytesseract and wire the binary path")
