import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ISessionRepository } from '../../../../domain/session/repositories/session.repository.interface';
import { Session } from '../../../../domain/session/entities/session.entity';
import { SessionSchema } from '../entities/session.schema';
import { SessionMapper } from '../mappers/session.mapper';

@Injectable()
export class SessionRepository implements ISessionRepository {
  constructor(
    @InjectRepository(SessionSchema)
    private readonly repository: Repository<SessionSchema>,
  ) {}

  async save(session: Session): Promise<Session> {
    const schema = SessionMapper.toPersistence(session);
    const saved = await this.repository.save(schema);
    return SessionMapper.toDomain(saved as SessionSchema);
  }

  async findById(id: number): Promise<Session | null> {
    const schema = await this.repository.findOne({ where: { id } });
    return schema ? SessionMapper.toDomain(schema) : null;
  }

  async findByMovieId(movieId: number): Promise<Session[]> {
    const schemas = await this.repository.find({
      where: { movieId },
      order: { date: 'ASC', timeSlot: 'ASC' },
    });
    return schemas.map((schema) => SessionMapper.toDomain(schema));
  }

  async delete(id: number): Promise<void> {
    await this.repository.delete(id);
  }

  async existsById(id: number): Promise<boolean> {
    const count = await this.repository.count({ where: { id } });
    return count > 0;
  }

  async existsByDateTimeSlotAndRoom(
    date: Date,
    timeSlot: string,
    roomNumber: number,
    excludeSessionId?: number,
  ): Promise<boolean> {
    const queryBuilder = this.repository
      .createQueryBuilder('session')
      .where('session.date = :date', { date })
      .andWhere('session.timeSlot = :timeSlot', { timeSlot })
      .andWhere('session.roomNumber = :roomNumber', { roomNumber });

    if (excludeSessionId) {
      queryBuilder.andWhere('session.id != :excludeSessionId', {
        excludeSessionId,
      });
    }

    const count = await queryBuilder.getCount();
    return count > 0;
  }
}
