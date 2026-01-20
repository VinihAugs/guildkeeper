import { Injectable } from '@angular/core';

const KEY = 'gk_token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  getToken(): string | null {
    try {
      return localStorage.getItem(KEY);
    } catch {
      return null;
    }
  }

  setToken(token: string | null): void {
    try {
      if (!token) localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, token);
    } catch {
      // ignore
    }
  }
}
