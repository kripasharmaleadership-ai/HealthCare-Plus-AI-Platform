type Series = { label: string; color: string; points: number[] };

type LineChartProps = {
  series: Series[];
  xLabels?: string[];
  height?: number;
  markerIndex?: number;
};

export function LineChart({ series, xLabels, height = 160, markerIndex }: LineChartProps) {
  const width = 320;
  const allValues = series.flatMap((s) => s.points);
  const min = Math.min(...allValues, 0);
  const max = Math.max(...allValues, 1);
  const range = max - min || 1;
  const pointCount = Math.max(...series.map((s) => s.points.length), 1);
  const stepX = pointCount > 1 ? width / (pointCount - 1) : width;

  return (
    <div className="line-chart">
      <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
        {series.map((s) => {
          const path = s.points
            .map((value, index) => {
              const x = index * stepX;
              const y = height - ((value - min) / range) * height;
              return `${index === 0 ? "M" : "L"}${x},${y}`;
            })
            .join(" ");
          return <path key={s.label} d={path} fill="none" stroke={s.color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />;
        })}
        {markerIndex !== undefined ? (
          <line x1={markerIndex * stepX} x2={markerIndex * stepX} y1={0} y2={height} stroke="var(--outline, var(--border))" strokeDasharray="4 4" />
        ) : null}
      </svg>
      <div className="line-chart-legend">
        {series.map((s) => (
          <span key={s.label} className="line-chart-legend-item">
            <i style={{ background: s.color }} />
            {s.label}
          </span>
        ))}
      </div>
      {xLabels ? (
        <div className="line-chart-legend">
          {xLabels.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
