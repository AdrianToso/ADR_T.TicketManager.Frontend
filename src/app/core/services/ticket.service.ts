import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ApiWrapperService } from './api-wrapper.service';
import { PagedResponse } from '../models/paged-response.model';
import { Ticket, CreateTicketPayload, UpdateTicketPayload } from '../models/ticket.model';
import { TicketAdapter } from '../adapters/ticket.adapter';
import { User } from '../models/user.model';
import { UserAdapter } from '../adapters/user.adapter';
import { TicketStatistics } from '../models/statistics.model';
import { StatisticsAdapter } from '../adapters/statistics.adapter';

export interface GetTicketsPagedParams {
  pageNumber?: number;
  pageSize?: number;
  statusFilter?: string;
}

@Injectable({
  providedIn: 'root',
})
export class TicketService {
  constructor(private apiWrapper: ApiWrapperService) {}

  getAllTickets(): Observable<Ticket[]> {
    return this.apiWrapper.getAllTickets()
      .pipe(map(dtos => TicketAdapter.toDomainList(dtos)));
  }
  getTicketsPaged(params: GetTicketsPagedParams): Observable<PagedResponse<Ticket[]>> {
      return this.apiWrapper.getPagedTickets(params).pipe(
          map(pagedResponseDto => {
              const ticketsDominio = TicketAdapter.toDomainList(pagedResponseDto.data);
              const pagedResponseDominio: PagedResponse<Ticket[]> = {
                  data: ticketsDominio,
                  pageNumber: pagedResponseDto.pageNumber,
                  pageSize: pagedResponseDto.pageSize,
                  totalRecords: pagedResponseDto.totalRecords,
                  totalPages: pagedResponseDto.totalPages
              };
              return pagedResponseDominio;
          })
      );
  }

   getTicketById(id: string): Observable<Ticket> {
       return this.apiWrapper.getTicketById(id).pipe(
           map(ticketDto => TicketAdapter.toDomain(ticketDto))
       );
   }

   createTicket(payload: CreateTicketPayload): Observable<string> {
       return this.apiWrapper.createTicket(payload);
   }

   updateTicket(payload: UpdateTicketPayload): Observable<void> {
       return this.apiWrapper.updateTicket(payload.id, payload);
   }

   deleteTicket(id: string): Observable<void> {
       return this.apiWrapper.deleteTicket(id);
   }

   assignTicket(ticketId: string, tecnicoId: string): Observable<void> {
       return this.apiWrapper.assignTicket(ticketId, tecnicoId);
   }

   getTecnicos(): Observable<User[]> {
       return this.apiWrapper.getTecnicos().pipe(
           map(userDtos => UserAdapter.toDomainList(userDtos))
       );
   }

    getTicketStatistics(): Observable<TicketStatistics> {
        return this.apiWrapper.getTicketStatistics().pipe(
            map(statsDto => StatisticsAdapter.toDomain(statsDto))
        );
    }
}
