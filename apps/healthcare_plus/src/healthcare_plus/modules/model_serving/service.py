from .schemas import ModuleHealthResponse


class ModelServingService:
    module_name = "model-serving"

    def health(self) -> ModuleHealthResponse:
        return ModuleHealthResponse(module=self.module_name)