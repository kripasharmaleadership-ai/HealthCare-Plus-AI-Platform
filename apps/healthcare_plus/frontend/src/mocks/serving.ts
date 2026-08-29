import type { ModelInfo } from "../types/healthcare";

export const modelsMock: ModelInfo[] = [
  { name: "claims-quality-v1", module: "Claims Intelligence", version: "1.0.0", status: "Production", endpoint: "/api/v1/claims/quality", p95LatencyMs: 62, lastDeployed: "2026-08-12" },
  { name: "cost-prediction-v1", module: "Cost Prediction", version: "1.0.0", status: "Production", endpoint: "/api/v1/cost/predict", p95LatencyMs: 84, lastDeployed: "2026-08-15" },
  { name: "claims-classification-v1", module: "Claims Classification", version: "1.0.0", status: "Production", endpoint: "/api/v1/classification/classify", p95LatencyMs: 71, lastDeployed: "2026-08-18" },
  { name: "claims-classification-v0", module: "Claims Classification", version: "0.9.0", status: "Archived", endpoint: "/api/v1/classification/classify", p95LatencyMs: 90, lastDeployed: "2026-06-02" },
  { name: "risk-prediction-v1", module: "Risk Prediction", version: "1.0.0", status: "Production", endpoint: "/api/v1/risk/score", p95LatencyMs: 58, lastDeployed: "2026-08-20" },
  { name: "cost-prediction-v2", module: "Cost Prediction", version: "2.0.0-rc1", status: "Staging", endpoint: "/api/v1/cost/predict", p95LatencyMs: 79, lastDeployed: "2026-08-27" },
];

export const inferencePlaygroundMock = {
  latencyMs: 68,
  modelVersion: "cost-prediction-v1",
  rawResponse: '{"predicted_cost": 8420.0, "confidence_interval": [6980.0, 9860.0]}',
};
