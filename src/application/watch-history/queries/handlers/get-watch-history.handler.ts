import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';
import { GetWatchHistoryQuery } from '../impl/get-watch-history.query';
import type { IWatchHistoryRepository } from '../../../../domain/watch-history/repositories/watch-history.repository.interface';

@QueryHandler(GetWatchHistoryQuery)
export class GetWatchHistoryHandler implements IQueryHandler<GetWatchHistoryQuery> {
  constructor(
    @Inject('IWatchHistoryRepository')
    private readonly watchHistoryRepository: IWatchHistoryRepository,
  ) {}

  async execute(query: GetWatchHistoryQuery) {
    const { userId } = query;

    const watchHistory = await this.watchHistoryRepository.findByUserId(userId);

    return watchHistory.map((entry) => ({
      id: entry.id,
      userId: entry.userId,
      movieId: entry.movieId,
      sessionId: entry.sessionId,
      ticketId: entry.ticketId,
      watchedAt: entry.watchedAt,
    }));
  }
}
