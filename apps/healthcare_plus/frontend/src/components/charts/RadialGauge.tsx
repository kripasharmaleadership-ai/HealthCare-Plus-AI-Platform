import { useCountUp } from "../../hooks/useCountUp";
import { toneForRatio, type Tone } from "../../utils/tone";

type RadialGaugeProps = {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  tone?: Tone;
  label?: string;
  formatValue?: (value: number) => string;
};

const TONE_VAR: Record<Tone, string> = {
  success: "var(--success)",
  warning: "var(--warning)",
  error: "var(--error)",
};

const TONE_TINT_VAR: Record<Tone, string> = {
  success: "var(--success-tint)",
  warning: "var(--warning-tint)",
  error: "var(--error-tint)",
};

export function RadialGauge({ value, max = 1, size = 140, strokeWidth = 12, tone, label, formatValue }: RadialGaugeProps) {
  const ratio = max === 0 ? 0 : Math.min(1, Math.max(0, value / max));
  const resolvedTone = tone ?? toneForRatio(ratio);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - ratio);
  const format = formatValue ?? ((v: number) => (max === 1 ? `${Math.round(v * 100)}%` : Math.round(v).toString()));
  const display = useCountUp(value, { formatter: format });

  return (
    <div className="radial-gauge" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={TONE_TINT_VAR[resolvedTone]} strokeWidth={strokeWidth} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={TONE_VAR[resolvedTone]}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          className="radial-gauge-fill"
        />
      </svg>
      <div className="radial-gauge-label">
        <strong>{display}</strong>
        {label ? <span>{label}</span> : null}
      </div>
    </div>
  );
}
