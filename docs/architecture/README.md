# Architecture

## Overview

```
 upload -> API -> FileStore
                 -> JobQueue -> Worker -> OCR -> Extractor -> Validation
                                              -> Review UI -> Approve
```

The product package is organized as a hexagonal architecture:

- `domain` - entities and business rules, no I/O.
- `application` - use cases orchestrating ports.
- `ports` - interfaces (`OCREngine`, `Extractor`, `FileStore`, `JobQueue`).
- `adapters` - concrete implementations (OCR, extraction, persistence, storage, queue).
- `api`, `worker`, `cli` - entry points.

`ml/` is research-only and must never be imported by production code.

## Data flow

1. A document is uploaded to the API.
2. The file is stored and a job is enqueued.
3. A worker pulls the job, runs OCR and extraction, then validation.
4. Clean documents can be approved; anything else goes to review.
