import { notificationsMock } from "../../mocks/notifications";

export function getNotifications() {
  return Promise.resolve({ data: notificationsMock });
}
