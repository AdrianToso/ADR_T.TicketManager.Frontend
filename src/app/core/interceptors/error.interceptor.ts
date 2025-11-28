import { Injectable, inject } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { NotificationService } from '../services/notification.service';
import { Router } from '@angular/router';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  private notifier = inject(NotificationService);
  private router = inject(Router);

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(req).pipe(
      catchError((err: HttpErrorResponse) => {
        if (err.status === 401) {
          this.notifier.error('Sesión expirada. Redirigiendo al login.');
          this.router.navigate(['/login']);
        } else if (err.status >= 400 && err.status < 500) {
          this.notifier.error(err.error?.message || 'Error en la petición');
        } else {
          this.notifier.error('Error de servidor. Intenta más tarde.');
        }
        return throwError(() => err);
      })
    );
  }
}
