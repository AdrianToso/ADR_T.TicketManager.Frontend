import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';

import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import {
  CreateTicketPayload,
  UpdateTicketPayload,
  TicketPriority,
  TicketStatus
} from '../../../core/models/ticket.model';
import { TicketService } from '../../../core/services/ticket.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-ticket-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatToolbarModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './ticket-form.component.html',
  styleUrls: ['./ticket-form.component.scss']
})
export class TicketFormComponent implements OnInit {
  ticketForm!: FormGroup;
  isEditMode = false;
  isLoading = false;

  ticketStatuses = Object.values(TicketStatus);
  ticketPriorities = Object.values(TicketPriority);

  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private ticketService = inject(TicketService);
  private authService = inject(AuthService);

  ngOnInit(): void {
    this.ticketForm = this.fb.group({
      id: [null],
      titulo: ['', Validators.required],
      descripcion: ['', Validators.required],
      prioridad: ['', Validators.required],
      estado: [{ value: '', disabled: true }]
    });

    const potentialUserId = this.authService.getUserId();
    if (!potentialUserId) {
      console.warn('Usuario no autenticado, redirigiendo a login');
      this.router.navigate(['/login']);
      return;
    }

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.isLoading = true;
      this.ticketService.getTicketById(id)
        .pipe(finalize(() => this.isLoading = false))
        .subscribe({
          next: ticket => this.ticketForm.patchValue(ticket),
          error: err => {
            console.error('Error al cargar ticket:', err);
            this.router.navigate(['/tickets']);
          }
        });
    }
  }

  onSubmit(): void {
    if (this.ticketForm.invalid) {
      return;
    }
    this.isLoading = true;


    const userId = this.authService.getUserId()!;

    const formValue = this.ticketForm.getRawValue();
    let request$: Observable<string | void>;

    if (this.isEditMode) {
      const payload: UpdateTicketPayload = {
        id: formValue.id!,
        titulo: formValue.titulo,
        descripcion: formValue.descripcion,
        status: formValue.estado,
        prioridad: formValue.prioridad,
        creadoByUserId: userId
      };
      const request$ = this.ticketService.updateTicket(payload);
      request$.pipe(finalize(() => this.isLoading = false))
        .subscribe(() => this.router.navigate(['/tickets']));
    }  else {
      const payload: CreateTicketPayload = {
        titulo: formValue.titulo,
        descripcion: formValue.descripcion,
        prioridad: formValue.prioridad,
        creadoByUserId: userId
      };

      const request$ = this.ticketService.createTicket(payload);
      request$.pipe(finalize(() => this.isLoading = false))
        .subscribe(() => this.router.navigate(['/tickets']));
    }

  }

  onCancel(): void {
    this.router.navigate(['/tickets']);
  }
}
