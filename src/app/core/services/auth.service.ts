import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { LoginResponse } from '../models/auth.model';
import { environment } from '../../../environments/environment.development';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  // Clave de almacenamiento unificada para token
  private readonly TOKEN_KEY = 'token';
  private readonly USERID_KEY = 'userId';

  /**
   * Ejecuta login y almacena token y userId en localStorage
   */
  login(credentials: { email: string; password: string }): Observable<LoginResponse> {
    const url = `${environment.apiUrl}/api/auth/login`;
    return this.http.post<LoginResponse>(url, credentials).pipe(
      tap(res => {
        localStorage.setItem(this.TOKEN_KEY, res.token);
        localStorage.setItem(this.USERID_KEY, res.userId);
      })
    );
  }

  /** Recupera el JWT desde localStorage */
  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  /** Recupera el userId almacenado */
  getUserId(): string | null {
    return localStorage.getItem(this.USERID_KEY);
  }

  /** Indica si el usuario está autenticado */
  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  /** Decodifica el JWT para extraer el userName */
  getUserName(): string | null {
    const token = this.getToken();
    if (!token) return null;
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload['unique_name'] || payload['name'] || payload['email'] || null;
    } catch {
      return null;
    }
  }

  /** Elimina credenciales */
  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USERID_KEY);
  }
}
