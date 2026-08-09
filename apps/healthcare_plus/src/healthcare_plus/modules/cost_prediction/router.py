from fastapi import APIRouter

from .schemas import ModuleHealthResponse
from .service import CostPredictionService

router = APIRouter(prefix="/cost-prediction", tags=["cost-prediction"])
service = CostPredictionService()


@router.get("/health", response_model=ModuleHealthResponse)
async def health() -> ModuleHealthResponse:
    return service.health()