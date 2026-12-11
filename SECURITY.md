# Security Policy

## Reporting a vulnerability

Please do not open a public issue. Report privately to the maintainers listed in
`.github/CODEOWNERS` or by email at security@example.com. We aim to acknowledge
within 3 business days.

## Scope

- The FastAPI service and worker.
- File upload and storage handling.
- Secrets in configuration (never commit `.env`).

## Handling documents

Documents may contain personal and financial data. Do not log raw document text
or extracted amounts. Use request IDs to correlate logs.
