import type { IconProps } from "./types";

export function ClassificationIcon({ size = 20, className }: IconProps) {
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
      <path d="m3.5 12 8.5-7 8.5 7-8.5 7-8.5-7Z" />
      <path d="M12 5v14" />
    </svg>
  );
}
