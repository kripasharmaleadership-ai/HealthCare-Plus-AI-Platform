export type WeightedFactor = {
  label: string;
  // Signed contribution to the predicted outcome: negative is favorable,
  // positive is unfavorable. Magnitude drives the TornadoChart bar length.
  impact: number;
};

export type ClaimStatus = "Pending" | "Approved" | "Denied" | "Under Review";

export type ClaimRecord = {
  claimId: string;
  patientId: string;
  provider: string;
  serviceType: string;
  billedAmount: number;
  status: ClaimStatus;
  dataQualityScore: number;
  submittedAt: string;
};

export type ClaimQualityResult = {
  qualityScore: number;
  verdict: "Clean" | "Flagged" | "Anomalous";
  modelVersion: string;
  anomalySignals: WeightedFactor[];
};

export type CostPredictionResult = {
  predictedCost: number;
  costRangeLow: number;
  costRangeHigh: number;
  modelVersion: string;
  costDrivers: WeightedFactor[];
};

export type CostDriverFeature = {
  feature: string;
  importance: number;
};

export type ClaimClassificationResult = {
  category: string;
  outcome: "Likely Approved" | "Likely Denied" | "Needs Review";
  confidence: number;
  modelVersion: string;
  contributingFactors: WeightedFactor[];
};

export type RiskPredictionResult = {
  riskScore: number;
  riskLevel: "LOW" | "MEDIUM" | "HIGH";
  recommendation: string;
  modelVersion: string;
  topRiskFactors: WeightedFactor[];
};

export type ModelInfo = {
  name: string;
  module: string;
  version: string;
  status: "Production" | "Staging" | "Archived";
  endpoint: string;
  p95LatencyMs: number;
  lastDeployed: string;
};

export type DriftMetric = {
  feature: string;
  driftScore: number;
  status: "Stable" | "Watch" | "Drifting";
};

export type MetricCardDatum = {
  label: string;
  value: string;
  hint: string;
};
