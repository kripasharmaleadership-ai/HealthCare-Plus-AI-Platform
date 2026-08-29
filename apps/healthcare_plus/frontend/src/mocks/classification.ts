import type { ClaimClassificationResult } from "../types/healthcare";

export const classificationResultMock: ClaimClassificationResult = {
  category: "Outpatient Specialist Visit",
  outcome: "Likely Approved",
  confidence: 0.87,
  modelVersion: "claims-classification-v1",
  contributingFactors: [
    { label: "In-network provider", impact: -0.18 },
    { label: "Matches prior authorization", impact: -0.12 },
    { label: "Billed amount above category median", impact: 0.09 },
  ],
};

export const classificationEvaluationMock = {
  summary: { accuracy: 0.92, precision: 0.89, recall: 0.85, f1: 0.87, rocAuc: 0.94 },
  comparisonRows: [
    { model: "claims-classification-v1", version: "1.0.0", precision: 0.89, recall: 0.85, f1: 0.87, status: "Production" },
    { model: "claims-classification-v0", version: "0.9.0", precision: 0.84, recall: 0.8, f1: 0.82, status: "Archived" },
  ],
  confusionMatrix: { truePositive: 612, falsePositive: 54, falseNegative: 71, trueNegative: 3108 },
};
