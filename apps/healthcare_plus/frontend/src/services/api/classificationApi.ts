import { classificationEvaluationMock, classificationResultMock } from "../../mocks/classification";

export type ClassifyClaimRequest = {
  serviceType: string;
  diagnosisCode: string;
  billedAmount: number;
  providerSpecialty: string;
};

// Real backend endpoint (once implemented): GET /api/v1/classification/health today,
// likely POST /classification/classify once classification schemas land.
export function classifyClaim(_payload: ClassifyClaimRequest) {
  void _payload;
  return Promise.resolve({ data: classificationResultMock });
}

export function getClassificationEvaluation() {
  return Promise.resolve({ data: classificationEvaluationMock });
}
