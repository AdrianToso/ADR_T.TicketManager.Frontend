import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/login/login.component').then((m) => m.LoginComponent)
  },
  {
    path: 'tickets',
    canActivate: [authGuard],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/tickets/ticket-list/ticket-list.component')
            .then((m) => m.TicketListComponent)
      },
      {
        path: 'new',
        loadComponent: () =>
          import('./features/tickets/ticket-form/ticket-form.component')
            .then((m) => m.TicketFormComponent)
      },
      {
        path: 'edit/:id',
        loadComponent: () =>
          import('./features/tickets/ticket-form/ticket-form.component')
            .then((m) => m.TicketFormComponent)
      },
     {
   path: 'stats',
   loadComponent: () => import('./features/tickets/ticket-stats/ticket-stats.component').then(m => m.TicketStatsComponent)
 }
    ]
  },
  {
    path: '**',
    redirectTo: '/login'
  }
];
