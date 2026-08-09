from .schemas import ModuleHealthResponse


class RiskPredictionService:
    module_name = "risk-prediction"

    def health(self) -> ModuleHealthResponse:
        return ModuleHealthResponse(module=self.module_name)