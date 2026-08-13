export interface ReportTemplate {
  id: string;
  name: string;
  type: 'statement' | 'ledger' | 'tax' | 'custom';
  format: 'pdf' | 'csv' | 'excel';
  filters: ReportFilter[];
  schedule?: ReportSchedule;
}
