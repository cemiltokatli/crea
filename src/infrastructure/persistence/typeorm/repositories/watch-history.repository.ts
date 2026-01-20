import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IWatchHistoryRepository } from '../../../../domain/watch-history/repositories/watch-history.repository.interface';
import { WatchHistory } from '../../../../domain/watch-history/entities/watch-history.entity';
import { WatchHistorySchema } from '../entities/watch-history.schema';
import { WatchHistoryMapper } from '../mappers/watch-history.mapper';

@Injectable()
export class WatchHistoryRepository implements IWatchHistoryRepository {
  constructor(
    @InjectRepository(WatchHistorySchema)
    private readonly repository: Repository<WatchHistorySchema>,
  ) {}

  async save(watchHistory: WatchHistory): Promise<WatchHistory> {
    const schema = WatchHistoryMapper.toPersistence(watchHistory);
    const saved = await this.repository.save(schema);
    return WatchHistoryMapper.toDomain(saved as WatchHistorySchema);
  }

  async findByUserId(userId: number): Promise<WatchHistory[]> {
    const schemas = await this.repository.find({
      where: { userId },
      order: { watchedAt: 'DESC' },
    });
    return schemas.map((schema) => WatchHistoryMapper.toDomain(schema));
  }

  async findByTicketId(ticketId: number): Promise<WatchHistory | null> {
    const schema = await this.repository.findOne({ where: { ticketId } });
    return schema ? WatchHistoryMapper.toDomain(schema) : null;
  }
}
