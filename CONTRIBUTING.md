# Contributing

Thanks for helping. Keep changes small and focused.

## Workflow

1. Branch from `main`.
2. Install hooks: `pre-commit install`.
3. Make your change; add tests for new logic.
4. Run `make lint`, `make typecheck`, `make test`.
5. Open a pull request describing the change and the risk.

## Rules of thumb

- Domain code stays pure Python and framework-free.
- New integrations go behind a port in `src/docuflow/ports` and an adapter in `src/docuflow/adapters`.
- Production code must never import from `ml/`.
- Commit messages follow `type: short summary` (e.g. `feat: add VAT rule`).

## Tests

- `tests/unit` - fast, no I/O.
- `tests/integration` - database, queue, adapter boundaries.
- `tests/e2e` - upload to approval through the real API.
