import { WatchHistory } from '../entities/watch-history.entity';

/**
 * Repository interface for WatchHistory aggregate persistence.
 */
export interface IWatchHistoryRepository {
  /**
   * Persists a watch history entry to the database.
   *
   * @param watchHistory - The watch history domain entity to save
   * @returns The saved watch history with generated ID
   */
  save(watchHistory: WatchHistory): Promise<WatchHistory>;

  /**
   * Retrieves all watch history entries for a specific user.
   *
   * @param userId - The user's database ID
   * @returns Array of watch history entries
   */
  findByUserId(userId: number): Promise<WatchHistory[]>;

  /**
   * Finds a watch history entry by the ticket used.
   *
   * @param ticketId - The ticket's database ID
   * @returns The watch history entry if ticket was used, null otherwise
   */
  findByTicketId(ticketId: number): Promise<WatchHistory | null>;
}
