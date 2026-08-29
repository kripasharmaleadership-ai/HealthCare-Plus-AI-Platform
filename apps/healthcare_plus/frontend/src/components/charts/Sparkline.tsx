type SparklineProps = {
  data: number[];
  width?: number;
  height?: number;
  tone?: "accent" | "success" | "warning" | "error";
};

const TONE_VAR: Record<string, string> = {
  accent: "var(--accent, var(--blue))",
  success: "var(--success)",
  warning: "var(--warning)",
  error: "var(--error)",
};

export function Sparkline({ data, width = 100, height = 28, tone = "accent" }: SparklineProps) {
  if (data.length < 2) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const stepX = width / (data.length - 1);
  const points = data.map((value, index) => {
    const x = index * stepX;
    const y = height - ((value - min) / range) * height;
    return `${x},${y}`;
  });
  const linePath = `M${points.join(" L")}`;
  const areaPath = `${linePath} L${width},${height} L0,${height} Z`;
  const color = TONE_VAR[tone] ?? TONE_VAR.accent;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="sparkline">
      <path d={areaPath} fill={color} opacity={0.12} stroke="none" />
      <path d={linePath} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
