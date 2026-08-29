import { Sparkline } from "../charts/Sparkline";

type MetricCardProps = {
  label: string;
  value: string;
  hint?: string;
  trend?: number[];
  tone?: "accent" | "success" | "warning" | "error";
};

export function MetricCard({ label, value, hint, trend, tone = "accent" }: MetricCardProps) {
  return (
    <article className="metric-card">
      <span>{label}</span>
      <strong>{value}</strong>
      {hint ? <small>{hint}</small> : null}
      {trend && trend.length > 1 ? (
        <div className="metric-card-trend">
          <Sparkline data={trend} tone={tone} width={100} height={28} />
        </div>
      ) : null}
    </article>
  );
}
