import { Injectable } from '@angular/core';
import { of, delay } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  getAccessToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  storeToken(token: string) {
    localStorage.setItem('accessToken', token);
  }

  refreshToken() {
    console.log('Refreshing JWT Token...');

    const newToken = 'jwt-token-' + Date.now();

    return of({
      accessToken: newToken,
    }).pipe(delay(1500));
  }

  logout() {
    localStorage.removeItem('accessToken');
  }
}
