import { TicketDto } from '../api-interfaces/ticket-dto';
import { Ticket, TicketPriority, TicketStatus, CreateTicketPayload, UpdateTicketPayload } from '../models/ticket.model';

export class TicketAdapter {
  static toDomain(dto: TicketDto): Ticket {
    if (!dto) {
       console.warn('Attempted to map null or undefined TicketDto to domain model.');
       return {
           id: '', titulo: '', descripcion: '',
           estado: TicketStatus.Abierto, prioridad: TicketPriority.Baja,
           creadoPorUsuarioId: ''
       };
    }

    return {
      id: dto.id,
      titulo: dto.titulo,
      descripcion: dto.descripcion,
      prioridad: (TicketPriority as any)[dto.prioridad] || TicketPriority.Baja,
      estado: (TicketStatus as any)[dto.estado] || TicketStatus.Abierto,
      creadoPorUsuarioId: dto.creadoPorUsuarioId,
    };
  }

  static toDomainList(dtos: TicketDto[]): Ticket[] {
      if (!dtos) {
          return [];
      }
      return dtos.map(dto => TicketAdapter.toDomain(dto));
  }

  static toUpdatePayload(ticket: Ticket): UpdateTicketPayload {
       if (!ticket) {
           console.warn('Attempted to map null or undefined Ticket domain model to update payload.');
           return { id: '', titulo: '', descripcion: '', status: '', prioridad: '', creadoByUserId: '' };
       }
       return {
           id: ticket.id,
           titulo: ticket.titulo,
           descripcion: ticket.descripcion,
           status: ticket.estado.toString(),
           prioridad: ticket.prioridad.toString(),
           creadoByUserId: ticket.creadoPorUsuarioId
       };
   }

  static toCreatePayload(ticket: Ticket): CreateTicketPayload {
        if (!ticket) {
            console.warn('Attempted to map null or undefined Ticket domain model to create payload.');

           return { titulo: '', descripcion: '', prioridad: '', creadoByUserId: '' };
       }

        return {
            titulo: ticket.titulo,
            descripcion: ticket.descripcion,
            prioridad: ticket.prioridad.toString(),
            creadoByUserId: ticket.creadoPorUsuarioId
        };
  }
}
