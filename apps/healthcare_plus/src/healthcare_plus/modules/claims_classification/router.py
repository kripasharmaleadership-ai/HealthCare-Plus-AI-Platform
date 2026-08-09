from fastapi import APIRouter

from .schemas import ModuleHealthResponse
from .service import ClaimsClassificationService

router = APIRouter(prefix="/claims-classification", tags=["claims-classification"])
service = ClaimsClassificationService()


@router.get("/health", response_model=ModuleHealthResponse)
async def health() -> ModuleHealthResponse:
    return service.health()