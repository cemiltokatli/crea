import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IUserRepository } from '../../../../domain/user/repositories/user.repository.interface';
import { User } from '../../../../domain/user/entities/user.entity';
import { UserSchema } from '../entities/user.schema';
import { UserMapper } from '../mappers/user.mapper';

@Injectable()
export class UserRepository implements IUserRepository {
  constructor(
    @InjectRepository(UserSchema)
    private readonly repository: Repository<UserSchema>,
  ) {}

  async save(user: User): Promise<User> {
    const schema = UserMapper.toPersistence(user);
    const saved = await this.repository.save(schema);
    return UserMapper.toDomain(saved as UserSchema);
  }

  async findById(id: number): Promise<User | null> {
    const schema = await this.repository.findOne({ where: { id } });
    return schema ? UserMapper.toDomain(schema) : null;
  }

  async findByUsername(username: string): Promise<User | null> {
    const schema = await this.repository.findOne({ where: { username } });
    return schema ? UserMapper.toDomain(schema) : null;
  }

  async existsByUsername(username: string): Promise<boolean> {
    const count = await this.repository.count({ where: { username } });
    return count > 0;
  }
}
