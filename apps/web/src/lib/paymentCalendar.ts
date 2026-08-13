export interface PaymentDistribution {
  quarter: string;
  source: string;
  estimatedDate: Date;
  status: 'upcoming' | 'processing' | 'distributed';
  amount: number;
  currency: string;
}
