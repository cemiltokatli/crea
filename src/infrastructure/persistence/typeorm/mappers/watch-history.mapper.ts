import { WatchHistory } from '../../../../domain/watch-history/entities/watch-history.entity';
import { WatchHistorySchema } from '../entities/watch-history.schema';

export class WatchHistoryMapper {
  public static toDomain(schema: WatchHistorySchema): WatchHistory {
    return WatchHistory.reconstitute(
      schema.id,
      schema.userId,
      schema.movieId,
      schema.sessionId,
      schema.ticketId,
      schema.watchedAt,
    );
  }

  public static toPersistence(
    watchHistory: WatchHistory,
  ): Partial<WatchHistorySchema> {
    return {
      id: watchHistory.id,
      userId: watchHistory.userId,
      movieId: watchHistory.movieId,
      sessionId: watchHistory.sessionId,
      ticketId: watchHistory.ticketId,
      watchedAt: watchHistory.watchedAt,
    };
  }
}
