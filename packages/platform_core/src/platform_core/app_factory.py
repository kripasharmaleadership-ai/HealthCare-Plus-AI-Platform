from fastapi import APIRouter, FastAPI

from .health import health_router


def create_platform_app(title: str, api_router: APIRouter) -> FastAPI:
    app = FastAPI(title=title, version="0.1.0")
    app.include_router(health_router)
    app.include_router(api_router, prefix="/api/v1")
    return app
