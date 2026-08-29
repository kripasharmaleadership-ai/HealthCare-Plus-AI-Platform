import { CheckCircleIcon } from "../icons/CheckCircleIcon";
import { AlertTriangleIcon } from "../icons/AlertTriangleIcon";
import { XCircleIcon } from "../icons/XCircleIcon";

type Tone = "neutral" | "success" | "warning" | "error" | "info";

const TONE_ICON: Partial<Record<Tone, typeof CheckCircleIcon>> = {
  success: CheckCircleIcon,
  warning: AlertTriangleIcon,
  error: XCircleIcon,
};

export function StatusBadge({ label, tone = "neutral" }: { label: string; tone?: Tone }) {
  const Icon = TONE_ICON[tone];
  return (
    <span className={`status-badge ${tone}`}>
      {Icon ? <Icon size={13} /> : null}
      {label}
    </span>
  );
}
