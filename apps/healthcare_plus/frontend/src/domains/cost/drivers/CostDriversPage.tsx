import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "../../../components/navigation/PageHeader";
import { SectionHeader } from "../../../components/common/SectionHeader";
import { LineChart } from "../../../components/charts/LineChart";
import { DataTable, type DataTableColumn } from "../../../components/common/DataTable";
import { getCostDriverFeatures, getCostTrend } from "../../../services/api/costApi";
import type { CostDriverFeature } from "../../../types/healthcare";

const columns: Array<DataTableColumn<CostDriverFeature>> = [
  { key: "feature", header: "Feature", render: (row) => row.feature, sortValue: (row) => row.feature },
  {
    key: "importance",
    header: "Importance",
    align: "right",
    render: (row) => `${Math.round(row.importance * 100)}%`,
    sortValue: (row) => row.importance,
  },
];

export function CostDriversPage() {
  const trend = useQuery({ queryKey: ["cost", "trend"], queryFn: getCostTrend });
  const features = useQuery({ queryKey: ["cost", "features"], queryFn: getCostDriverFeatures });

  return (
    <div className="page-stack">
      <PageHeader title="Cost Drivers & Trends" description="Historical average cost trend alongside the model's leading cost-driver features." />
      <section className="panel">
        <SectionHeader title="Average Cost Trend" description="Synthetic weekly trend, current year vs. prior year." />
        {trend.data ? <LineChart series={trend.data.data.series} /> : null}
      </section>
      <section className="panel">
        <SectionHeader title="Global Feature Importance" />
        <DataTable columns={columns} rows={features.data?.data ?? []} getRowKey={(row) => row.feature} />
      </section>
    </div>
  );
}
