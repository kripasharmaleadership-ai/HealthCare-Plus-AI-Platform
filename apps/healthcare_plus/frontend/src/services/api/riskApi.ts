import { riskExplainabilityMock, riskPredictionMock } from "../../mocks/risk";

export type RiskScoringRequest = {
  age: number;
  chronicConditionCount: number;
  recentAdmissions: number;
  medicationCount: number;
  socialRiskFactors: number;
};

// Real backend endpoint (once implemented): GET /api/v1/risk/health today,
// likely POST /risk/score once risk-prediction schemas land.
export function scoreRisk(_payload: RiskScoringRequest) {
  void _payload;
  return Promise.resolve({ data: riskPredictionMock });
}

export function getRiskExplainability() {
  return Promise.resolve({ data: riskExplainabilityMock });
}
