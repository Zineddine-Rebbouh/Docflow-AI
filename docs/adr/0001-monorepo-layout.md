# 0001 - Use a single installable package with ports and adapters

- Status: accepted
- Date: 2026-01-01

## Context

OCR engines, extractors and storage backends will change often. Research code
must not leak into production.

## Decision

One package, `src/docuflow`, split into domain, application, ports and adapters.
Every external dependency sits behind a port. `ml/` is a separate tree that
production never imports.

## Consequences

- Swapping an OCR or extraction backend is a new adapter, not a refactor.
- Domain tests stay fast and dependency-free.
- Slight indirection cost at the boundaries.
