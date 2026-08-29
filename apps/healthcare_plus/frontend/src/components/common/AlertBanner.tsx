import type { ReactNode } from "react";

export function AlertBanner({ title, message, tone = "info" }: { title: string; message: ReactNode; tone?: "info" | "warning" | "error" }) {
  return (
    <div className={`alert-banner alert-${tone}`} role={tone === "error" ? "alert" : "status"}>
      <strong>{title}</strong>
      <p>{message}</p>
    </div>
  );
}
