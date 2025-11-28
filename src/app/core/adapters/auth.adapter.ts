import { LoginResponse as DomainLoginResponse } from '../models/auth.model';

interface RawLoginResponse {
  token: string;
  userId: string;
}

export class AuthAdapter {
  /**
   * Mapea la respuesta cruda de la API de login al modelo de dominio LoginResponse.
   * @param raw La respuesta cruda recibida del HttpClient.
   * @returns El modelo de dominio LoginResponse.
   */
  static toDomain(raw: RawLoginResponse): DomainLoginResponse {
    if (!raw || typeof raw.token !== 'string' || typeof raw.userId !== 'string') {
      throw new Error('Respuesta de login inválida recibida de la API.');
    }

    return {
      token: raw.token,
      userId: raw.userId
    };
  }
}
