import { useQuery } from "@tanstack/react-query";
import { AlertBanner } from "../../components/common/AlertBanner";
import { ModuleCard } from "../../components/common/ModuleCard";
import { MetricCard } from "../../components/common/MetricCard";
import { PageHeader } from "../../components/navigation/PageHeader";
import { modules } from "../../components/navigation/moduleConfig";
import { getMonitoringSnapshot } from "../../services/api/monitoringApi";
import { getClaimsSummary } from "../../services/api/claimsApi";

export function DashboardPage() {
  const monitoring = useQuery({ queryKey: ["monitoring", "snapshot"], queryFn: getMonitoringSnapshot });
  const claimsSummary = useQuery({ queryKey: ["claims", "summary"], queryFn: getClaimsSummary });

  const monitoringData = monitoring.data?.data;
  const summary = claimsSummary.data?.data;

  const moduleStats: Record<string, { statValue: string; statLabel: string; trend?: number[] }> = {
    claims: {
      statValue: summary ? summary.claimsProcessedToday.toLocaleString() : "—",
      statLabel: "Claims processed today",
      trend: summary?.claimsProcessedTrend,
    },
    cost: { statValue: "$8,420", statLabel: "Avg predicted cost", trend: [7800, 7950, 8100, 8050, 8200, 8340, 8420] },
    classification: { statValue: "92%", statLabel: "Classification accuracy" },
    risk: { statValue: "34", statLabel: "Avg risk score (0-100)" },
    serving: { statValue: "6", statLabel: "Deployed models" },
    monitoring: { statValue: monitoringData ? monitoringData.errorRate : "—", statLabel: "Platform error rate" },
  };

  return (
    <div className="page-stack">
      <PageHeader
        title="Dashboard"
        description="Here's what's happening across claims, cost, classification, risk, and ML operations today."
      />
      <AlertBanner
        title="Platform scaffold"
        message="This workspace is driven by synthetic healthcare data and mock service responses so the architecture stays the focus while real models are built out."
      />
      <section className="metrics-grid">
        <MetricCard
          label="Predictions today"
          value={monitoringData ? monitoringData.predictionsToday.toLocaleString() : "—"}
          hint="Across all production models"
          trend={monitoringData?.predictionsHistory}
        />
        <MetricCard
          label="Error rate"
          value={monitoringData?.errorRate ?? "—"}
          hint="Trailing 7-window average"
          trend={monitoringData?.errorRateHistory}
          tone="warning"
        />
        <MetricCard
          label="P95 latency"
          value={monitoringData?.p95Latency ?? "—"}
          hint="Model-serving response time"
          trend={monitoringData?.latencyHistory}
        />
      </section>
      <section className="module-grid">
        {modules.map((module) => (
          <ModuleCard key={module.key} module={module} {...moduleStats[module.key]} />
        ))}
      </section>
    </div>
  );
}
