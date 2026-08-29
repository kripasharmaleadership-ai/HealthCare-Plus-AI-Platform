import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "../../../components/navigation/PageHeader";
import { SectionHeader } from "../../../components/common/SectionHeader";
import { AlertBanner } from "../../../components/common/AlertBanner";
import { MetricCard } from "../../../components/common/MetricCard";
import { StatusBadge } from "../../../components/common/StatusBadge";
import { getMonitoringSnapshot } from "../../../services/api/monitoringApi";

const STATUS_TONE: Record<"healthy" | "watch" | "down", "success" | "warning" | "error"> = {
  healthy: "success",
  watch: "warning",
  down: "error",
};

export function PlatformHealthPage() {
  const monitoring = useQuery({ queryKey: ["monitoring", "snapshot"], queryFn: getMonitoringSnapshot });
  const data = monitoring.data?.data;

  return (
    <div className="page-stack">
      <PageHeader title="Platform Health" description="Live-style view of prediction volume, latency, and per-module health." />
      <AlertBanner title="Platform scaffold" message="Each module currently only exposes a health-check endpoint — this view renders a synthetic snapshot shaped like the future response." />
      <section className="metrics-grid">
        <MetricCard label="Predictions today" value={data ? data.predictionsToday.toLocaleString() : "—"} trend={data?.predictionsHistory} />
        <MetricCard label="Error rate" value={data?.errorRate ?? "—"} trend={data?.errorRateHistory} tone="warning" />
        <MetricCard label="P95 latency" value={data?.p95Latency ?? "—"} trend={data?.latencyHistory} />
      </section>
      <section className="panel">
        <SectionHeader title="Module Health" />
        <div className="health-strip">
          {data?.modulesHealth.map((module) => (
            <div key={module.module} className="metric-card">
              <span>{module.module}</span>
              <strong>
                <StatusBadge label={module.status === "healthy" ? "Healthy" : "Watch"} tone={STATUS_TONE[module.status]} />
              </strong>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
