import { Component, ChangeDetectionStrategy, ChangeDetectorRef, OnDestroy, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/header/header.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { LoadingService } from './core/services/loading.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    RouterOutlet,
    HeaderComponent,
    MatSnackBarModule,
    MatProgressSpinnerModule
  ],
  template: `
    <app-header></app-header>

    <ng-container *ngIf="isLoading">
      <div class="loading-overlay">
        <mat-progress-spinner
          color="accent"
          mode="indeterminate"
          diameter="50"
        ></mat-progress-spinner>
      </div>
    </ng-container>

    <router-outlet></router-outlet>
  `,
  styles: [`
    .loading-overlay {
      position: fixed;
      top: 0; left: 0;
      width: 100%; height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      background: rgba(255,255,255,0.7); // Fondo claro por defecto
      z-index: 1000;
    }
  `]
})
export class AppComponent implements OnDestroy, OnInit {
  private loadingService = inject(LoadingService);
  private cdr = inject(ChangeDetectorRef);

  public isLoading = false;

  private loadingSub: Subscription;

  constructor() {
    this.loadingSub = this.loadingService.loading$
      .subscribe(state => {
        this.isLoading = state;
        this.cdr.markForCheck();
      });
  }
  ngOnInit(): void {
  }

  ngOnDestroy(): void {
    this.loadingSub.unsubscribe();
  }
}
