import type { ClaimRecord, ClaimQualityResult } from "../types/healthcare";

export const claimsListMock: ClaimRecord[] = [
  { claimId: "CLM-10245", patientId: "PT-88213", provider: "Northgate Medical Group", serviceType: "Outpatient", billedAmount: 1240.5, status: "Approved", dataQualityScore: 0.96, submittedAt: "2026-08-24" },
  { claimId: "CLM-10246", patientId: "PT-88214", provider: "Riverside Family Care", serviceType: "Emergency", billedAmount: 5320.0, status: "Under Review", dataQualityScore: 0.78, submittedAt: "2026-08-25" },
  { claimId: "CLM-10247", patientId: "PT-88215", provider: "Cedar Valley Clinic", serviceType: "Diagnostic Imaging", billedAmount: 890.25, status: "Pending", dataQualityScore: 0.91, submittedAt: "2026-08-26" },
  { claimId: "CLM-10248", patientId: "PT-88216", provider: "Northgate Medical Group", serviceType: "Inpatient", billedAmount: 18420.0, status: "Approved", dataQualityScore: 0.88, submittedAt: "2026-08-26" },
  { claimId: "CLM-10249", patientId: "PT-88217", provider: "Harborview Specialists", serviceType: "Physical Therapy", billedAmount: 410.0, status: "Denied", dataQualityScore: 0.62, submittedAt: "2026-08-27" },
  { claimId: "CLM-10250", patientId: "PT-88218", provider: "Riverside Family Care", serviceType: "Outpatient", billedAmount: 275.75, status: "Approved", dataQualityScore: 0.94, submittedAt: "2026-08-28" },
];

export const claimsSummaryMock = {
  claimsProcessedToday: 342,
  flaggedForReview: 18,
  avgDataQualityScore: 0.89,
  claimsProcessedTrend: [284, 301, 296, 318, 325, 330, 342],
};

export const claimQualityMock: ClaimQualityResult = {
  qualityScore: 0.91,
  verdict: "Clean",
  modelVersion: "claims-quality-v1",
  anomalySignals: [
    { label: "Diagnosis code count within norm", impact: -0.08 },
    { label: "Filed within expected window", impact: -0.05 },
    { label: "Billed amount above provider average", impact: 0.06 },
  ],
};
