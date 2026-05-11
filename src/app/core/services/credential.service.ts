import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay, switchMap } from 'rxjs/operators';
import { Credential } from '../models/credential.model';

const MOCK_CREDENTIALS: Credential[] = [
  {
    id: 'cred-001',
    type: 'aadhaar',
    label: 'Aadhaar Card',
    sensitiveValue: '1234-5678-9012',
    maskedValue: 'XXXX-XXXX-9012',
    issuedBy: 'UIDAI',
    issuedDate: '2023-01-15',
    status: 'active'
  },
  {
    id: 'cred-002',
    type: 'pan',
    label: 'PAN Card',
    sensitiveValue: 'ABCDE1234F',
    maskedValue: 'XXXXX1234X',
    issuedBy: 'Income Tax Dept.',
    issuedDate: '2020-06-10',
    status: 'active'
  },
  {
    id: 'cred-003',
    type: 'driving-license',
    label: 'Driving License',
    sensitiveValue: 'KA-01-20190012345',
    maskedValue: 'KA-XX-XXXXXXXXX45',
    issuedBy: 'RTO Karnataka',
    issuedDate: '2019-03-22',
    status: 'active'
  }
];

@Injectable({ providedIn: 'root' })
export class CredentialService {

  private simulateError = false;

  getCredentials(): Observable<Credential[]> {
    return of(null).pipe(
      delay(1500),
      switchMap(() => {
        if (this.simulateError) {
          return throwError(() => new Error('Network error: Unable to fetch credentials'));
        }
        return of(MOCK_CREDENTIALS);
      })
    );
  }
}