import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "../../../components/navigation/PageHeader";
import { DataTable, type DataTableColumn } from "../../../components/common/DataTable";
import { StatusBadge } from "../../../components/common/StatusBadge";
import { getModels } from "../../../services/api/servingApi";
import type { ModelInfo } from "../../../types/healthcare";

const STATUS_TONE: Record<ModelInfo["status"], "success" | "neutral" | "warning"> = {
  Production: "success",
  Staging: "warning",
  Archived: "neutral",
};

const columns: Array<DataTableColumn<ModelInfo>> = [
  { key: "name", header: "Model", render: (row) => row.name, sortValue: (row) => row.name },
  { key: "module", header: "Module", render: (row) => row.module, sortValue: (row) => row.module },
  { key: "version", header: "Version", render: (row) => row.version },
  { key: "status", header: "Status", render: (row) => <StatusBadge label={row.status} tone={STATUS_TONE[row.status]} />, sortValue: (row) => row.status },
  { key: "endpoint", header: "Endpoint", render: (row) => <code>{row.endpoint}</code> },
  {
    key: "p95LatencyMs",
    header: "P95 Latency",
    align: "right",
    render: (row) => `${row.p95LatencyMs}ms`,
    sortValue: (row) => row.p95LatencyMs,
  },
  { key: "lastDeployed", header: "Last Deployed", render: (row) => row.lastDeployed, sortValue: (row) => row.lastDeployed },
];

export function ModelServingPage() {
  const models = useQuery({ queryKey: ["serving", "models"], queryFn: getModels });

  return (
    <div className="page-stack">
      <PageHeader title="Models" description="Deployed and staged models across every module, with their serving endpoints." />
      <section className="panel">
        <DataTable
          columns={columns}
          rows={models.data?.data ?? []}
          getRowKey={(row) => `${row.name}-${row.version}`}
          filterable
          filterPlaceholder="Filter by model or module..."
          filterRow={(row, q) => row.name.toLowerCase().includes(q) || row.module.toLowerCase().includes(q)}
        />
      </section>
    </div>
  );
}
