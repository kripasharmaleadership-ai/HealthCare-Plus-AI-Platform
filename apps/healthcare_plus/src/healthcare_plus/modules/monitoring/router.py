from fastapi import APIRouter

from .schemas import ModuleHealthResponse
from .service import MonitoringService

router = APIRouter(prefix="/monitoring", tags=["monitoring"])
service = MonitoringService()


@router.get("/health", response_model=ModuleHealthResponse)
async def health() -> ModuleHealthResponse:
    return service.health()