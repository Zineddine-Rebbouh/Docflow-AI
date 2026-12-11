from docuflow.domain.invoice import Invoice


class VLMExtractor:
    """Extractor backed by a vision-language model."""

    def extract(self, text: str) -> Invoice:
        raise NotImplementedError("configure a VLM endpoint and API key")
