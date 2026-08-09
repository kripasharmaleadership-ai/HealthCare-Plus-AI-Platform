from .schemas import ModuleHealthResponse


class ClaimsClassificationService:
    module_name = "claims-classification"

    def health(self) -> ModuleHealthResponse:
        return ModuleHealthResponse(module=self.module_name)