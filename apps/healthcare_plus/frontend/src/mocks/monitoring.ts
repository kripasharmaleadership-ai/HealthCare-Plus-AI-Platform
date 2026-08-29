import type { DriftMetric } from "../types/healthcare";

export const monitoringSnapshotMock = {
  predictionsToday: 4820,
  predictionsHistory: [3800, 4020, 4150, 4300, 4460, 4610, 4820],
  errorRate: "0.6%",
  errorRateHistory: [1.2, 1.0, 0.9, 0.8, 0.7, 0.65, 0.6],
  p95Latency: "74ms",
  latencyHistory: [90, 86, 82, 80, 78, 76, 74],
  modulesHealth: [
    { module: "Claims Intelligence", status: "healthy" as const },
    { module: "Cost Prediction", status: "healthy" as const },
    { module: "Claims Classification", status: "healthy" as const },
    { module: "Risk Prediction", status: "watch" as const },
    { module: "Model Serving", status: "healthy" as const },
    { module: "Monitoring", status: "healthy" as const },
  ],
};

export const driftMetricsMock: DriftMetric[] = [
  { feature: "prior_admissions_12mo", driftScore: 0.31, status: "Drifting" },
  { feature: "chronic_condition_count", driftScore: 0.12, status: "Stable" },
  { feature: "billed_amount", driftScore: 0.19, status: "Watch" },
  { feature: "provider_specialty", driftScore: 0.05, status: "Stable" },
];

export const incidentsMock = [
  "2026-08-27: Risk model recall dropped from 0.88 to 0.81",
  "2026-08-25: Cost prediction endpoint latency spike above p95 target",
  "2026-08-22: Feature drift detected for prior_admissions_12mo",
];
