import { costDriverFeaturesMock, costPredictionMock, costTrendMock } from "../../mocks/cost";

export type CostPredictionRequest = {
  age: number;
  chronicConditionCount: number;
  priorAdmissions: number;
  procedureType: string;
  lengthOfStay: number;
  region: string;
};

// Real backend endpoint (once implemented): GET /api/v1/cost/health today,
// likely POST /cost/predict once cost-prediction schemas land.
export function predictCost(_payload: CostPredictionRequest) {
  void _payload;
  return Promise.resolve({ data: costPredictionMock });
}

export function getCostTrend() {
  return Promise.resolve({ data: costTrendMock });
}

export function getCostDriverFeatures() {
  return Promise.resolve({ data: costDriverFeaturesMock });
}
