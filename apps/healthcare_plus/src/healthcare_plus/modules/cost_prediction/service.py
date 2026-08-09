from .schemas import ModuleHealthResponse


class CostPredictionService:
    module_name = "cost-prediction"

    def health(self) -> ModuleHealthResponse:
        return ModuleHealthResponse(module=self.module_name)