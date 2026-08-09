from pydantic import BaseModel


class ModuleHealthResponse(BaseModel):
    module: str
    status: str = "ready"
