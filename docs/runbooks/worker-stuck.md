# Runbook - Worker Stuck

## Symptoms
- Queue depth keeps growing.
- No new documents move to review.
- Worker logs stop advancing.

## Steps
1. Check the worker process is running: `docker compose ps`.
2. Inspect logs: `docker compose logs -f worker`.
3. Check database connectivity from the worker container.
4. Look for a job that keeps failing; the worker logs the job id and traceback.
5. Restart the worker: `docker compose restart worker`.

## Escalate if
- The same job fails after a restart.
- The queue table is locked by a long-running transaction.
