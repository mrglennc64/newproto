export interface UploadService {
  uploadFile: (file: File, onProgress?: (progress: number) => void) => Promise<string>;
  parseRoyaltyFile: (fileId: string, source: string) => Promise<any>;
  validateRoyaltyData: (data: any, schema: string) => Promise<ValidationError[]>;
  saveProcessedData: (userId: string, data: any) => Promise<void>;
}
