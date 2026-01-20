import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ITicketRepository } from '../../../../domain/ticket/repositories/ticket.repository.interface';
import { Ticket } from '../../../../domain/ticket/entities/ticket.entity';
import { TicketSchema } from '../entities/ticket.schema';
import { TicketMapper } from '../mappers/ticket.mapper';

@Injectable()
export class TicketRepository implements ITicketRepository {
  constructor(
    @InjectRepository(TicketSchema)
    private readonly repository: Repository<TicketSchema>,
  ) {}

  async save(ticket: Ticket): Promise<Ticket> {
    const schema = TicketMapper.toPersistence(ticket);
    const saved = await this.repository.save(schema);
    return TicketMapper.toDomain(saved as TicketSchema);
  }

  async findById(id: number): Promise<Ticket | null> {
    const schema = await this.repository.findOne({ where: { id } });
    return schema ? TicketMapper.toDomain(schema) : null;
  }

  async findByUserId(userId: number): Promise<Ticket[]> {
    const schemas = await this.repository.find({
      where: { userId },
      order: { purchaseDate: 'DESC' },
    });
    return schemas.map((schema) => TicketMapper.toDomain(schema));
  }

  async findBySessionId(sessionId: number): Promise<Ticket[]> {
    const schemas = await this.repository.find({
      where: { sessionId },
      order: { purchaseDate: 'DESC' },
    });
    return schemas.map((schema) => TicketMapper.toDomain(schema));
  }

  async existsById(id: number): Promise<boolean> {
    const count = await this.repository.count({ where: { id } });
    return count > 0;
  }
}
