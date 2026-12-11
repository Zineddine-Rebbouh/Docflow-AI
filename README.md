# DocuFlow AI

Intelligent document processing and workflow automation. Upload invoices, run OCR
and extraction, validate the data, then route it for human review or approval.

## Stack

- **Domain** - pure Python entities and rules (invoices, documents, validation, normalization)
- **Application** - use cases: submit, process, approve, correct
- **Ports / adapters** - pluggable OCR, extraction, storage, persistence and queue backends
- **API** - FastAPI
- **Worker** - queue consumer driving the same use cases
- **ML** - synthetic data, training, evaluation (never imported by production code)

## Quickstart

```bash
python -m venv .venv
. .venv/Scripts/activate        # Windows
python -m pip install -e ".[dev]"

make test
make run                         # http://127.0.0.1:8000/docs
```

Copy `.env.example` to `.env` and adjust values as needed.

## Layout

```
src/docuflow/   product package (domain, application, ports, adapters, api, worker, cli)
ml/             research and training
ui/review/      Streamlit review UI
migrations/     Alembic migrations
tests/          unit, integration, e2e, fixtures
deploy/         Docker, compose, monitoring
docs/           architecture, ADRs, model cards, runbooks
```

## Common tasks

| Command    | What it does                          |
|------------|---------------------------------------|
| `make test`| unit + integration tests              |
| `make lint`| ruff                                  |
| `make eval`| generate synthetic data + eval suite  |
| `make up`  | docker compose stack                  |

## License

MIT - see [LICENSE](LICENSE).
