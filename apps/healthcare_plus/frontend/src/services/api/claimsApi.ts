import { claimQualityMock, claimsListMock, claimsSummaryMock } from "../../mocks/claims";

export type ClaimQualityScanRequest = {
  billedAmount: number;
  serviceType: string;
  daysToFile: number;
  priorClaimsCount: number;
  diagnosisCodeCount: number;
};

// Real backend endpoint (once implemented): GET /api/v1/claims/health today,
// likely GET /claims and POST /claims/quality/scan once claims schemas land.
export function getClaims() {
  return Promise.resolve({ data: claimsListMock });
}

export function getClaimsSummary() {
  return Promise.resolve({ data: claimsSummaryMock });
}

export function scanClaimQuality(_payload: ClaimQualityScanRequest) {
  void _payload;
  return Promise.resolve({ data: claimQualityMock });
}
