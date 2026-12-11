# DocuFlow AI

Intelligent document processing and workflow automation. Upload invoices, run OCR
and extraction, validate the data, then route it for human review or approval.

## Screenshots

The review console (`ui/review`) turns extracted invoices into a fast
human-in-the-loop queue: every document, every field and every problem on one screen.

| Queue | Review workspace |
|-------|------------------|
| ![Review queue with 14 waiting invoices and problem counts](docs/screenshots/queue-light.png) | ![Side-by-side document and extracted fields with the flagged date and total](docs/screenshots/workspace-review.png) |
| **Problem filter** - only invoices that need attention | **Possible duplicates** - catch double submissions |
| ![Queue filtered to invoices with problems](docs/screenshots/queue-problems.png) | ![Queue filtered to possible duplicates](docs/screenshots/queue-duplicates.png) |
| **Dark mode** | **Arabic / RTL** |
| ![Review workspace in dark mode](docs/screenshots/workspace-dark.png) | ![Review workspace in Arabic right-to-left layout](docs/screenshots/workspace-arabic.png) |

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
ui/review/      Review UI (React/Vite; app.py is a Streamlit prototype)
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
