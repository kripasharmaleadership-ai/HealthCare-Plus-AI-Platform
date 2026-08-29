import type { IconProps } from "./types";

export function CostIcon({ size = 20, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v10" />
      <path d="M14.8 9.6c-.5-.7-1.5-1.1-2.6-1.1-1.5 0-2.7.8-2.7 1.9s1.2 1.6 2.7 1.9c1.5.3 2.7.8 2.7 1.9s-1.2 1.9-2.7 1.9c-1.1 0-2.1-.4-2.6-1.1" />
    </svg>
  );
}
