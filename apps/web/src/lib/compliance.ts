export interface ComplianceStatus {
  gdpr: { status: 'compliant' | 'review' | 'non-compliant', expiry?: Date };
  amlKyc: { status: 'verified' | 'pending' | 'expired' };
  tax: { jurisdictions: TaxJurisdiction[], forms: TaxForm[] };
  audit: { lastAudit: Date, findings: number };
}
