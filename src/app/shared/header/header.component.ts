import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';


@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    RouterModule,
  ],
  template: `
    <mat-toolbar color="primary">
      <span class="app-title">Ticket Manager</span>
      <span class="spacer"></span>
      <nav class="nav-links">
        <button mat-button routerLink="/tickets">Tickets</button>
        <button mat-button routerLink="/tickets/stats">Dashboard</button>
      </nav>
      <ng-container *ngIf="auth.isAuthenticated()">
        <span class="user-label">User: {{ auth.getUserName() }}</span>
        <button mat-button (click)="onLogout()">Logout</button>
      </ng-container>
    </mat-toolbar>
  `,
  styles: [`
    .spacer { flex: 1 1 auto; }
    .user-label { margin: 0 1rem; }
    .nav-links button { margin-right: 0.5rem; }
  `]
})
export class HeaderComponent {
  auth = inject(AuthService);
  private router = inject(Router);
  constructor() {
  }

  onLogout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
