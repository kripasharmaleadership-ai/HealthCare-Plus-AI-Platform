from fastapi import FastAPI

from healthcare_plus.modules.claims_classification.router import router as api_router
from platform_core import create_platform_app


def create_app() -> FastAPI:
    return create_platform_app("HealthCare Plus Claims Classification Service", api_router)


app = create_app()