import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "../../../components/navigation/PageHeader";
import { SectionHeader } from "../../../components/common/SectionHeader";
import { DataTable, type DataTableColumn } from "../../../components/common/DataTable";
import { StatusBadge } from "../../../components/common/StatusBadge";
import { getDriftMetrics, getIncidents } from "../../../services/api/monitoringApi";
import type { DriftMetric } from "../../../types/healthcare";

const STATUS_TONE: Record<DriftMetric["status"], "success" | "warning" | "error"> = {
  Stable: "success",
  Watch: "warning",
  Drifting: "error",
};

const columns: Array<DataTableColumn<DriftMetric>> = [
  { key: "feature", header: "Feature", render: (row) => row.feature, sortValue: (row) => row.feature },
  {
    key: "driftScore",
    header: "Drift Score",
    align: "right",
    render: (row) => row.driftScore.toFixed(2),
    sortValue: (row) => row.driftScore,
  },
  {
    key: "status",
    header: "Status",
    render: (row) => <StatusBadge label={row.status} tone={STATUS_TONE[row.status]} />,
    sortValue: (row) => row.status,
  },
];

export function DriftIncidentsPage() {
  const drift = useQuery({ queryKey: ["monitoring", "drift"], queryFn: getDriftMetrics });
  const incidents = useQuery({ queryKey: ["monitoring", "incidents"], queryFn: getIncidents });

  return (
    <div className="page-stack">
      <PageHeader title="Drift & Incidents" description="Feature drift monitoring and a timeline of recent operational incidents." />
      <section className="panel">
        <SectionHeader title="Feature Drift" />
        <DataTable columns={columns} rows={drift.data?.data ?? []} getRowKey={(row) => row.feature} />
      </section>
      <section className="panel">
        <SectionHeader title="Incident Timeline" />
        <ul className="incident-timeline">
          {incidents.data?.data.map((incident) => (
            <li key={incident} className="incident-timeline-item">
              {incident}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
