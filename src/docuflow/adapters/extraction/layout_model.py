from docuflow.domain.invoice import Invoice


class LayoutModelExtractor:
    """Extractor backed by a layout-aware model."""

    def extract(self, text: str) -> Invoice:
        raise NotImplementedError("load a trained layout model")
