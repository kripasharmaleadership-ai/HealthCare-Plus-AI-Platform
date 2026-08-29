import type { CostPredictionResult, CostDriverFeature } from "../types/healthcare";

export const costPredictionMock: CostPredictionResult = {
  predictedCost: 8420,
  costRangeLow: 6980,
  costRangeHigh: 9860,
  modelVersion: "cost-prediction-v1",
  costDrivers: [
    { label: "Chronic condition count", impact: 0.32 },
    { label: "Prior admissions (12mo)", impact: 0.21 },
    { label: "Age band 65+", impact: 0.14 },
    { label: "Preventive care adherence", impact: -0.11 },
  ],
};

export const costTrendMock = {
  categories: ["Inpatient", "Outpatient", "Emergency", "Diagnostic", "Pharmacy"],
  series: [
    { label: "This year", color: "var(--green)", points: [4200, 4460, 4310, 4590, 4820, 5010, 5240] },
    { label: "Last year", color: "var(--outline-variant, var(--border))", points: [3900, 4050, 4120, 4200, 4380, 4510, 4680] },
  ],
};

export const costDriverFeaturesMock: CostDriverFeature[] = [
  { feature: "chronic_condition_count", importance: 0.32 },
  { feature: "prior_admissions_12mo", importance: 0.21 },
  { feature: "age_band", importance: 0.14 },
  { feature: "length_of_stay", importance: 0.12 },
  { feature: "procedure_type", importance: 0.09 },
  { feature: "region", importance: 0.06 },
];
