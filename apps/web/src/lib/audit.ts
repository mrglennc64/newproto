export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  resource: string;
  changes: ChangeRecord[];
  ipAddress: string;
  timestamp: Date;
}
