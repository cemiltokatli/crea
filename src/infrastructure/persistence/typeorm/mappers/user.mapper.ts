import { User } from '../../../../domain/user/entities/user.entity';
import { UserRole } from '../../../../domain/user/value-objects/user-role.vo';
import { UserSchema } from '../entities/user.schema';

export class UserMapper {
  public static toDomain(schema: UserSchema): User {
    return User.reconstitute(
      schema.id,
      schema.username,
      schema.password,
      schema.age,
      schema.role as UserRole,
      schema.createdAt,
      schema.updatedAt,
    );
  }

  public static toPersistence(user: User): Partial<UserSchema> {
    return {
      id: user.id,
      username: user.username,
      password: user.password,
      age: user.age,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}
