export interface RoyaltyFile {
  id: string;
  fileName: string;
  source: 'stim' | 'spotify' | 'youtube';
  status: 'uploaded' | 'parsing' | 'validating' | 'processed' | 'error';
  totalAmount: number;
  processedDate?: Date;
}
