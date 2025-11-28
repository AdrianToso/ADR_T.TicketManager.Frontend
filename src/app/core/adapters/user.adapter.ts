import { UserDto } from '../api-interfaces/user-dto';
import { User } from '../models/user.model';
export class UserAdapter {
    static toDomain(dto: UserDto): User {
        if (!dto) {
            console.warn('Attempted to map null or undefined UserDto to domain model.');
            return { id: '', nombre: '', mail: '' };
        }

        return {
            id: dto.id,
            nombre: dto.nombre,
            mail: dto.mail,
        };
    }

    static toDomainList(dtos: UserDto[]): User[] {
        if (!dtos) {
            return [];
        }
        return dtos.map(dto => UserAdapter.toDomain(dto));
    }
}
