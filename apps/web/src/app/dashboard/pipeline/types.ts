export interface PipelineStatus {
  totalAssets: number;
  todayProcessed: number;
  processingSpeed: string;
  successRate: number;
  uptime: string;
}

export interface StageHealth {
  id: string;
  name: string;
  status: 'healthy' | 'degraded' | 'down';
  latency: string;
  throughput: string;
  storageUsed: string;
  lastUpdated: string;
}

export interface SystemMetric {
  name: string;
  value: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  threshold: number;
}
