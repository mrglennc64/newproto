export interface Notification {
  id: string;
  type: 'payment' | 'system' | 'compliance' | 'message';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  title: string;
  message: string;
  read: boolean;
  action?: NotificationAction;
  createdAt: Date;
}
