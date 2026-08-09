from fastapi import APIRouter

from .schemas import ModuleHealthResponse
from .service import ClaimsIntelligenceService

router = APIRouter(prefix="/claims", tags=["claims-intelligence"])
service = ClaimsIntelligenceService()


@router.get("/health", response_model=ModuleHealthResponse)
async def health() -> ModuleHealthResponse:
    return service.health()
