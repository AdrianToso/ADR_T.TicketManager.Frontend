export interface TicketStatisticsDto {
  totalTickets: number;
  ticketsAbiertos: number;
  ticketsEnProgreso: number;
  ticketsResueltos: number;
  ticketsCerrados: number;
  ticketsPorPrioridad: { [key: string]: number };
  ticketsPorEstado: { [key: string]: number };
  ticketsPorTecnico: { [id: string]: number };
  resolutionTimes: { fecha: string; promedioDias: number }[];
}
