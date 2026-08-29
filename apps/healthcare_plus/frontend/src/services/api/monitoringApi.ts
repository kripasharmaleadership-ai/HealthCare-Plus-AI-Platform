import { driftMetricsMock, incidentsMock, monitoringSnapshotMock } from "../../mocks/monitoring";

// Real backend endpoint (once implemented): GET /api/v1/monitoring/health today,
// likely GET /monitoring/snapshot and /monitoring/drift once monitoring schemas land.
export function getMonitoringSnapshot() {
  return Promise.resolve({ data: monitoringSnapshotMock });
}

export function getDriftMetrics() {
  return Promise.resolve({ data: driftMetricsMock });
}

export function getIncidents() {
  return Promise.resolve({ data: incidentsMock });
}
