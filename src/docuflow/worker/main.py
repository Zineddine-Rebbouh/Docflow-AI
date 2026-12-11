import logging
import time

from docuflow.ports.job_queue import JobQueue

logger = logging.getLogger(__name__)


def run_forever(queue: JobQueue, handler, poll_seconds: float = 1.0) -> None:
    logger.info("worker started")
    while True:
        job_id = queue.dequeue()
        if job_id is None:
            time.sleep(poll_seconds)
            continue
        try:
            handler(job_id)
        except Exception:
            logger.exception("job %s failed", job_id)
