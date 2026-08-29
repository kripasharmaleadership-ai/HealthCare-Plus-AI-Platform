import { RadialGauge } from "../charts/RadialGauge";
import type { Tone } from "../../utils/tone";

type ScoreBreakdownItem = { label: string; value: string };

type RiskScoreCardProps = {
  score: number;
  maxScore?: number;
  label?: string;
  tone?: Tone;
  breakdown: ScoreBreakdownItem[];
};

export function RiskScoreCard({ score, maxScore = 100, label = "Risk score", tone, breakdown }: RiskScoreCardProps) {
  return (
    <div className="score-card">
      <RadialGauge value={score} max={maxScore} label={label} tone={tone} formatValue={(v) => Math.round(v).toString()} />
      <div className="score-breakdown">
        {breakdown.map((item) => (
          <div key={item.label} className="score-row">
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}
