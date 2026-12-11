# Model Card - Rule Extractor

## What
Regex-based extraction of invoice number, date and total
(`src/docuflow/adapters/extraction/rules.py`).

## Intended use
Baseline and fallback. Good for clean, single-column invoices.

## Metrics
- Measured on: synthetic set (`ml/datagen`)
- Field accuracy: _update after each eval run_

## Limits
- Fragile to layout changes and multi-column invoices.
- Only extracts a subset of fields.
- No confidence scores.
