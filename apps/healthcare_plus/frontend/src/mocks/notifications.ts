export type NotificationItem = {
  id: string;
  tone: "success" | "warning" | "error";
  message: string;
  timestamp: string;
};

export const notificationsMock: NotificationItem[] = [
  { id: "n1", tone: "warning", message: "Claim data-quality score dipped below 0.85 for Provider Group 12", timestamp: "12 min ago" },
  { id: "n2", tone: "success", message: "Cost prediction model v1.2 promoted to production", timestamp: "1 hr ago" },
  { id: "n3", tone: "error", message: "Feature drift detected on prior_admissions", timestamp: "3 hr ago" },
];
