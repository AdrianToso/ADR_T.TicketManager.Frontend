export enum TicketStatus {
  Abierto = 'Abierto',
  Asignado = 'Asignado',
  EnProgreso = 'EnProgreso',
  Resuelto = 'Resuelto',
  Cerrado = 'Cerrado'
}

export enum TicketPriority {
  Baja = 'Baja',
  Media = 'Media',
  Alta = 'Alta',
  Critica = 'Critica'
}

export interface Ticket {
id: string;
titulo: string;
descripcion: string;
estado: TicketStatus;
prioridad: TicketPriority;
creadoPorUsuarioId: string;

}


export interface CreateTicketPayload {
  titulo: string;
  descripcion: string;
  prioridad: string;
  creadoByUserId: string;
}

export interface UpdateTicketPayload {
  id: string;
  titulo: string;
  descripcion: string;
  status: string;
  prioridad: string;
  creadoByUserId: string;
}
