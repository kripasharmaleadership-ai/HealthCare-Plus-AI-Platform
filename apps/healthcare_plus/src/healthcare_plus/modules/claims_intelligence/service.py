from .schemas import ModuleHealthResponse


class ClaimsIntelligenceService:
    module_name = "claims-intelligence"

    def health(self) -> ModuleHealthResponse:
        return ModuleHealthResponse(module=self.module_name)
