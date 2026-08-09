from fastapi import APIRouter

from .schemas import ModuleHealthResponse
from .service import RiskPredictionService

router = APIRouter(prefix="/risk-prediction", tags=["risk-prediction"])
service = RiskPredictionService()


@router.get("/health", response_model=ModuleHealthResponse)
async def health() -> ModuleHealthResponse:
    return service.health()