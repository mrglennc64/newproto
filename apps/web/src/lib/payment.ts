export interface InstantPaymentRequest {
  id: string;
  amount: number;
  currency: string;
  fee: number; // 0.5% - 2%
  netAmount: number;
  destination: PaymentDestination;
  status: 'requested' | 'processing' | 'completed' | 'failed';
  estimatedArrival: Date;
}
