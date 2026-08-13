export interface Integration {
  id: string;
  provider: 'stim' | 'ascap' | 'distrokid' | 'spotify' | 'bank';
  status: 'connected' | 'disconnected' | 'error';
  lastSync: Date;
  syncSchedule: SyncSchedule;
  dataMappings: DataMapping[];
}
