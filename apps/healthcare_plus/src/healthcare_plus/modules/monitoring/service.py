from .schemas import ModuleHealthResponse


class MonitoringService:
    module_name = "monitoring"

    def health(self) -> ModuleHealthResponse:
        return ModuleHealthResponse(module=self.module_name)