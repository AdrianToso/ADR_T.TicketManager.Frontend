import { TicketStatisticsDto } from '../api-interfaces/ticket-statistics-dto';
import { TicketStatistics } from '../models/statistics.model';

export class StatisticsAdapter {
  static toDomain(dto: TicketStatisticsDto): TicketStatistics {
    if (!dto) {
       console.warn('Attempted to map null or undefined TicketStatisticsDto to domain model.');
       return {
           totalTickets: 0,
           ticketsAbiertos: 0,
           ticketsEnProgreso: 0,
           ticketsResueltos: 0,
           ticketsCerrados: 0,
           ticketsPorPrioridad: {},
           ticketsPorEstado: {},
           ticketsPorTecnico: {},
           resolutionTimes: []
       };
    }

    return {
      totalTickets: dto.totalTickets ?? 0,
      ticketsAbiertos: dto.ticketsAbiertos ?? 0,
      ticketsEnProgreso: dto.ticketsEnProgreso ?? 0,
      ticketsResueltos: dto.ticketsResueltos ?? 0,
      ticketsCerrados: dto.ticketsCerrados ?? 0,
      ticketsPorPrioridad: dto.ticketsPorPrioridad ?? {},
      ticketsPorEstado: dto.ticketsPorEstado ?? {},
      ticketsPorTecnico: dto.ticketsPorTecnico ?? {},
      resolutionTimes: []
    };
  }
}
