import { toneForRiskLevel } from "../../utils/tone";
import { CheckCircleIcon } from "../icons/CheckCircleIcon";
import { AlertTriangleIcon } from "../icons/AlertTriangleIcon";
import { XCircleIcon } from "../icons/XCircleIcon";

const TONE_ICON = {
  success: CheckCircleIcon,
  warning: AlertTriangleIcon,
  error: XCircleIcon,
};

export function RiskBadge({ level }: { level: "LOW" | "MEDIUM" | "HIGH" }) {
  const tone = toneForRiskLevel(level);
  const Icon = TONE_ICON[tone];
  return (
    <span className={`risk-badge ${tone}`}>
      <Icon size={14} />
      {level}
    </span>
  );
}
