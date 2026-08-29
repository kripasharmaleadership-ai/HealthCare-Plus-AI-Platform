export type TornadoDatum = { label: string; value: number };

type TornadoChartProps = {
  data: TornadoDatum[];
  positiveTone?: "success" | "error";
  negativeTone?: "success" | "error";
  formatValue?: (value: number) => string;
};

export function TornadoChart({ data, positiveTone = "error", negativeTone = "success", formatValue }: TornadoChartProps) {
  const maxAbs = Math.max(...data.map((item) => Math.abs(item.value)), 0.0001);
  const format = formatValue ?? ((value: number) => `${value > 0 ? "+" : ""}${value.toFixed(2)}`);

  return (
    <div className="tornado-chart">
      {data.map((item) => {
        const isPositive = item.value >= 0;
        const tone = isPositive ? positiveTone : negativeTone;
        const widthPct = (Math.abs(item.value) / maxAbs) * 100;
        return (
          <div className="tornado-row" key={item.label}>
            <span className="tornado-label">{item.label}</span>
            <div className="tornado-track">
              <div className="tornado-half tornado-half-negative">
                {!isPositive ? <div className={`tornado-bar tone-${tone}`} style={{ width: `${widthPct}%` }} /> : null}
              </div>
              <div className="tornado-half tornado-half-positive">
                {isPositive ? <div className={`tornado-bar tone-${tone}`} style={{ width: `${widthPct}%` }} /> : null}
              </div>
            </div>
            <span className="tornado-value">{format(item.value)}</span>
          </div>
        );
      })}
    </div>
  );
}
