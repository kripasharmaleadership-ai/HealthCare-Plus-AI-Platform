from fastapi import FastAPI

from healthcare_plus.modules.model_serving.router import router as api_router
from platform_core import create_platform_app


def create_app() -> FastAPI:
    return create_platform_app("HealthCare Plus Model Serving Service", api_router)


app = create_app()