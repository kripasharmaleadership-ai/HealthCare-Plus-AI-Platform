import type { RiskPredictionResult } from "../types/healthcare";

export const riskPredictionMock: RiskPredictionResult = {
  riskScore: 34,
  riskLevel: "MEDIUM",
  recommendation: "Enroll in care-management outreach within 30 days.",
  modelVersion: "risk-prediction-v1",
  topRiskFactors: [
    { label: "2+ chronic conditions", impact: 0.24 },
    { label: "Recent inpatient admission", impact: 0.19 },
    { label: "Medication count above 5", impact: 0.14 },
    { label: "Active primary care relationship", impact: -0.1 },
  ],
};

export const riskExplainabilityMock = {
  breakdown: [
    { label: "Clinical severity", value: "41 / 100" },
    { label: "Utilization pattern", value: "29 / 100" },
    { label: "Social risk factors", value: "22 / 100" },
    { label: "Care engagement", value: "12 / 100" },
  ],
};
