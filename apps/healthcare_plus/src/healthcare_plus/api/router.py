from fastapi import APIRouter

from healthcare_plus.modules.claims_intelligence.router import router as claims_router
from healthcare_plus.modules.claims_classification.router import router as claims_classification_router
from healthcare_plus.modules.cost_prediction.router import router as cost_prediction_router
from healthcare_plus.modules.model_serving.router import router as model_serving_router
from healthcare_plus.modules.monitoring.router import router as monitoring_router
from healthcare_plus.modules.risk_prediction.router import router as risk_prediction_router

router = APIRouter()
router.include_router(claims_router)
router.include_router(cost_prediction_router)
router.include_router(claims_classification_router)
router.include_router(risk_prediction_router)
router.include_router(model_serving_router)
router.include_router(monitoring_router)
