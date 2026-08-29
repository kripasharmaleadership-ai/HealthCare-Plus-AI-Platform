import { inferencePlaygroundMock, modelsMock } from "../../mocks/serving";

export type InferenceRequest = {
  modelName: string;
  payload: string;
};

// Real backend endpoint (once implemented): GET /api/v1/serving/health today,
// likely GET /serving/models and POST /serving/invoke once model-serving schemas land.
export function getModels() {
  return Promise.resolve({ data: modelsMock });
}

export function runInference(_payload: InferenceRequest) {
  void _payload;
  return Promise.resolve({ data: inferencePlaygroundMock });
}
