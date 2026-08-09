from fastapi import APIRouter

from .schemas import ModuleHealthResponse
from .service import ModelServingService

router = APIRouter(prefix="/model-serving", tags=["model-serving"])
service = ModelServingService()


@router.get("/health", response_model=ModuleHealthResponse)
async def health() -> ModuleHealthResponse:
    return service.health()