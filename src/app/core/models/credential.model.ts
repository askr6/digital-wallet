export interface Credential {
  id: string;
  type: 'aadhaar' | 'pan' | 'driving-license' | 'passport';
  label: string;
  sensitiveValue: string;
  maskedValue: string;
  issuedBy: string;
  issuedDate: string;
  status: 'active' | 'expired' | 'revoked';
}