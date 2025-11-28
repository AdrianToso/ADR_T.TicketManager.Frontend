import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment.development';

import { LoginCredentials } from '../models/auth.model';
import { CreateTicketPayload, UpdateTicketPayload } from '../models/ticket.model';


import { TicketDto } from '../api-interfaces/ticket-dto';
import { PagedResponseDto } from '../api-interfaces/paged-response-dto';
import { UserDto } from '../api-interfaces/user-dto';
import { TicketStatisticsDto } from '../api-interfaces/ticket-statistics-dto';


export interface GetTicketsPagedParams {
  pageNumber?: number;
  pageSize?: number;
  statusFilter?: string;
}

@Injectable({
  providedIn: 'root',
})
export class ApiWrapperService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    let headers = new HttpHeaders();
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }
     headers = headers.set('Content-Type', 'application/json');
    return headers;
  }

  login(credentials: LoginCredentials) {
    return this.http.post<{ token: string, userId: string }>(
      `${this.apiUrl}/api/auth/login`, credentials
    );
  }

  register(registrationData: any): Observable<{ userId: string }> {
    const url = `${this.apiUrl}/api/auth/register`;
    return this.http.post<{ userId: string }>(url, registrationData);
  }

  createTicket(payload: CreateTicketPayload): Observable<string> {
    const url = `${this.apiUrl}/api/tickets`;
    const headers = this.getAuthHeaders();
    return this.http.post<string>(url, payload, { headers });
  }

  getAllTickets(): Observable<TicketDto[]> {
    const url = `${this.apiUrl}/api/tickets`;
    const headers = this.getAuthHeaders();
    return this.http.get<TicketDto[]>(url, { headers });
  }

  getPagedTickets(params: GetTicketsPagedParams): Observable<PagedResponseDto<TicketDto[]>> {
    const url = `${this.apiUrl}/api/tickets/paged`;
    const headers = this.getAuthHeaders();
    let httpParams = new HttpParams();
    if (params.pageNumber !== undefined) {
      httpParams = httpParams.set('pageNumber', params.pageNumber.toString());
    }
    if (params.pageSize !== undefined) {
      httpParams = httpParams.set('pageSize', params.pageSize.toString());
    }
    if (params.statusFilter !== undefined && params.statusFilter !== null) {
      httpParams = httpParams.set('statusFilter', params.statusFilter);
    }

    return this.http.get<PagedResponseDto<TicketDto[]>>(url, { headers, params: httpParams });
  }

  getTicketById(id: string): Observable<TicketDto> {
    const url = `${this.apiUrl}/api/tickets/${id}`;
    const headers = this.getAuthHeaders();
    return this.http.get<TicketDto>(url, { headers });
  }

  updateTicket(id: string, payload: UpdateTicketPayload): Observable<void> {
    const url = `${this.apiUrl}/api/tickets/${id}`;
    const headers = this.getAuthHeaders();
    return this.http.put<void>(url, payload, { headers });
  }

  deleteTicket(id: string): Observable<void> {
    const url = `${this.apiUrl}/api/tickets/${id}`;
    const headers = this.getAuthHeaders();
    return this.http.delete<void>(url, { headers });
  }

  assignTicket(ticketId: string, tecnicoId: string): Observable<void> {
    const url = `${this.apiUrl}/api/tickets/${ticketId}/assign/${tecnicoId}`;
    const headers = this.getAuthHeaders();
    return this.http.put<void>(url, null, { headers });
  }

  getTecnicos(): Observable<UserDto[]> {
    const url = `${this.apiUrl}/api/tecnicos`;
    const headers = this.getAuthHeaders();
    return this.http.get<UserDto[]>(url, { headers });
  }

  getUserById(id: string): Observable<UserDto> {
     const url = `${this.apiUrl}/api/users/${id}`;
     const headers = this.getAuthHeaders();
     return this.http.get<UserDto>(url, { headers });
  }

   getTicketStatistics(): Observable<TicketStatisticsDto> {
    const url = `${this.apiUrl}/api/tickets/statistics`;
    const headers = this.getAuthHeaders();
    return this.http.get<TicketStatisticsDto>(url, { headers });
   }
}
