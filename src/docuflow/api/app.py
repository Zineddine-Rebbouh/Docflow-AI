from fastapi import FastAPI

from docuflow.api.middleware import RequestContextMiddleware
from docuflow.api.routers import documents, health


def create_app() -> FastAPI:
    app = FastAPI(title="DocuFlow AI", version="0.1.0")
    app.add_middleware(RequestContextMiddleware)
    app.include_router(health.router)
    app.include_router(documents.router)
    return app


app = create_app()
