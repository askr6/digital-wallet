import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

export interface AuthUser {
  username: string;
  fullName: string;
  aadhaarRef: string;
}

const MOCK_USER = {
  username: 'testuser',
  password: 'test@123',
  fullName: 'Adarsh Koundinya',
  aadhaarRef: 'XXXX-XXXX-9012'
};

@Injectable({ providedIn: 'root' })
export class AuthService {

  private _isLoggedIn = signal(false);
  private _user = signal<AuthUser | null>(null);

  isLoggedIn = this._isLoggedIn.asReadonly();
  user       = this._user.asReadonly();

  constructor(private router: Router) {
    // Persist login across page refresh
    const stored = sessionStorage.getItem('wallet_user');
    if (stored) {
      this._isLoggedIn.set(true);
      this._user.set(JSON.parse(stored));
    }
  }

  login(username: string, password: string): boolean {
    if (username === MOCK_USER.username && password === MOCK_USER.password) {
      const user: AuthUser = {
        username: MOCK_USER.username,
        fullName: MOCK_USER.fullName,
        aadhaarRef: MOCK_USER.aadhaarRef
      };
      this._isLoggedIn.set(true);
      this._user.set(user);
      sessionStorage.setItem('wallet_user', JSON.stringify(user));
      return true;
    }
    return false;
  }

  logout(): void {
    this._isLoggedIn.set(false);
    this._user.set(null);
    sessionStorage.removeItem('wallet_user');
    this.router.navigate(['/login']);
  }
}