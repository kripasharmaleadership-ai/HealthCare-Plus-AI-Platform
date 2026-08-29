import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "../../../components/navigation/PageHeader";
import { MetricCard } from "../../../components/common/MetricCard";
import { AlertBanner } from "../../../components/common/AlertBanner";
import { DataTable, type DataTableColumn } from "../../../components/common/DataTable";
import { StatusBadge } from "../../../components/common/StatusBadge";
import { getClaims, getClaimsSummary } from "../../../services/api/claimsApi";
import type { ClaimRecord } from "../../../types/healthcare";

const STATUS_TONE: Record<ClaimRecord["status"], "success" | "warning" | "error" | "neutral"> = {
  Approved: "success",
  "Under Review": "warning",
  Pending: "neutral",
  Denied: "error",
};

const columns: Array<DataTableColumn<ClaimRecord>> = [
  { key: "claimId", header: "Claim ID", render: (row) => row.claimId, sortValue: (row) => row.claimId },
  { key: "patientId", header: "Patient ID", render: (row) => row.patientId, sortValue: (row) => row.patientId },
  { key: "provider", header: "Provider", render: (row) => row.provider, sortValue: (row) => row.provider },
  { key: "serviceType", header: "Service Type", render: (row) => row.serviceType, sortValue: (row) => row.serviceType },
  {
    key: "billedAmount",
    header: "Billed Amount",
    align: "right",
    render: (row) => `$${row.billedAmount.toLocaleString()}`,
    sortValue: (row) => row.billedAmount,
  },
  {
    key: "dataQualityScore",
    header: "Data Quality",
    align: "right",
    render: (row) => `${Math.round(row.dataQualityScore * 100)}%`,
    sortValue: (row) => row.dataQualityScore,
  },
  {
    key: "status",
    header: "Status",
    render: (row) => <StatusBadge label={row.status} tone={STATUS_TONE[row.status]} />,
    sortValue: (row) => row.status,
  },
];

export function ClaimsOverviewPage() {
  const claims = useQuery({ queryKey: ["claims", "list"], queryFn: getClaims });
  const summary = useQuery({ queryKey: ["claims", "summary"], queryFn: getClaimsSummary });
  const summaryData = summary.data?.data;

  return (
    <div className="page-stack">
      <PageHeader title="Claims Overview" description="Claims profiling, schema validation, and data quality across recent submissions." />
      <AlertBanner
        title="Platform scaffold"
        message="Claims Intelligence currently exposes a health check only — this table renders synthetic claim records shaped like the future response."
      />
      <section className="metrics-grid">
        <MetricCard
          label="Claims processed today"
          value={summaryData ? summaryData.claimsProcessedToday.toLocaleString() : "—"}
          trend={summaryData?.claimsProcessedTrend}
        />
        <MetricCard label="Flagged for review" value={summaryData ? String(summaryData.flaggedForReview) : "—"} tone="warning" />
        <MetricCard
          label="Avg data quality score"
          value={summaryData ? `${Math.round(summaryData.avgDataQualityScore * 100)}%` : "—"}
        />
      </section>
      <section className="panel">
        <DataTable
          columns={columns}
          rows={claims.data?.data ?? []}
          getRowKey={(row) => row.claimId}
          filterable
          filterPlaceholder="Filter by claim, patient, or provider..."
          filterRow={(row, q) =>
            row.claimId.toLowerCase().includes(q) || row.patientId.toLowerCase().includes(q) || row.provider.toLowerCase().includes(q)
          }
        />
      </section>
    </div>
  );
}
