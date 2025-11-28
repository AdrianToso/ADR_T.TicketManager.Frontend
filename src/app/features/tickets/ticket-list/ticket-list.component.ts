import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PageEvent, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { finalize } from 'rxjs/operators';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { TicketService } from '../../../core/services/ticket.service';
import { Ticket, TicketStatus } from '../../../core/models/ticket.model';
import { User } from '../../../core/models/user.model';
import { PagedResponse } from '../../../core/models/paged-response.model';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-ticket-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    MatCardModule,
    MatTableModule,
    MatPaginatorModule,
    MatIconModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatToolbarModule,
    MatFormFieldModule,
    MatSelectModule,
    MatDialogModule,
    MatSnackBarModule
  ],
  templateUrl: './ticket-list.component.html',
  styleUrls: ['./ticket-list.component.scss']
})
export class TicketListComponent implements OnInit {
  public tickets = signal<PagedResponse<Ticket[]>>({ data: [], pageNumber: 1, pageSize: 10, totalRecords: 0, totalPages: 0 });
  public pageNumber = signal<number>(1);
  public pageSize = signal<number>(10);
  public statusFilter = signal<string | null>(null);
  public isLoading = signal<boolean>(false);
  public errorMessage = signal<string | null>(null);

  public displayedColumns: string[] = ['titulo', 'estado', 'prioridad', 'asignar', 'acciones'];
  public ticketStatuses = Object.values(TicketStatus);
  public tecnicos = signal<User[]>([]);

  private ticketService = inject(TicketService);
  private router = inject(Router);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  ngOnInit(): void {
    this.loadTickets();
    this.loadTecnicos();
  }

  private loadTecnicos(): void {
    this.ticketService.getTecnicos()
      .pipe(finalize(() => {}) )
      .subscribe({ next: list => this.tecnicos.set(list) });
  }

  loadTickets(): void {
    this.isLoading.set(true);
    this.ticketService.getTicketsPaged({
      pageNumber: this.pageNumber(),
      pageSize: this.pageSize(),
      statusFilter: this.statusFilter() || undefined
    }).pipe(
      finalize(() => this.isLoading.set(false))
    ).subscribe({
      next: paged => this.tickets.set(paged),
      error: () => this.errorMessage.set('Error al cargar tickets.')
    });
  }

  onPageChange(event: PageEvent): void {
    this.pageNumber.set(event.pageIndex + 1);
    this.pageSize.set(event.pageSize);
    this.loadTickets();
  }

  applyFilter(): void {
    this.pageNumber.set(1);
    this.loadTickets();
  }

  createTicket(): void {
    this.router.navigate(['/tickets/new']);
  }

  editTicket(id: string): void {
    this.router.navigate(['/tickets/edit', id]);
  }

  deleteTicket(id: string): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: { title: 'Confirmar eliminación', message: '¿Deseas eliminar este ticket?' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        this.isLoading.set(true);
        this.ticketService.deleteTicket(id)
          .pipe(finalize(() => this.isLoading.set(false)))
          .subscribe({
            next: () => {
              this.snackBar.open('Ticket eliminado', 'Cerrar', { duration: 3000 });
              this.loadTickets();
            },
            error: () => this.snackBar.open('Error al eliminar ticket', 'Cerrar', { duration: 3000 })
          });
      }
    });
  }

  assignTicket(ticketId: string, tecnicoId: string): void {
    this.isLoading.set(true);
    this.ticketService.assignTicket(ticketId, tecnicoId)
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: () => {
          this.snackBar.open('Ticket asignado', 'Cerrar', { duration: 3000 });
          this.loadTickets();
        },
        error: () => this.snackBar.open('Error al asignar ticket', 'Cerrar', { duration: 3000 })
      });
  }
}
