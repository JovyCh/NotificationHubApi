export type NotificationUrgency = 0 | 1 | 2;

export interface NotificationPayload {
  id: string;
  message: string;
  urgency: NotificationUrgency;
  createdAt: string;
}