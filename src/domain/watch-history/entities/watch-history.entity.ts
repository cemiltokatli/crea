import { AggregateRoot } from '../../../shared/domain/aggregate-root';
import { ValidationException } from '../../../shared/exceptions/validation.exception';

/**
 * WatchHistory aggregate root representing a record of a user watching a movie.
 * Links the user, movie, session, and ticket used for audit purposes.
 */
export class WatchHistory extends AggregateRoot {
  private _userId: number;
  private _movieId: number;
  private _sessionId: number;
  private _ticketId: number;
  private _watchedAt: Date;

  private constructor(
    userId: number,
    movieId: number,
    sessionId: number,
    ticketId: number,
    watchedAt: Date,
  ) {
    super();
    this._userId = userId;
    this._movieId = movieId;
    this._sessionId = sessionId;
    this._ticketId = ticketId;
    this._watchedAt = watchedAt;
  }

  /**
   * Creates a new WatchHistory entry.
   *
   * @param userId - The ID of the user who watched the movie
   * @param movieId - The ID of the movie that was watched
   * @param sessionId - The ID of the session attended
   * @param ticketId - The ID of the ticket used for entry
   * @returns A new WatchHistory instance with current timestamp
   * @throws {ValidationException} If any required ID is missing
   */
  public static create(
    userId: number,
    movieId: number,
    sessionId: number,
    ticketId: number,
  ): WatchHistory {
    if (!userId) {
      throw new ValidationException('User ID is required');
    }
    if (!movieId) {
      throw new ValidationException('Movie ID is required');
    }
    if (!sessionId) {
      throw new ValidationException('Session ID is required');
    }
    if (!ticketId) {
      throw new ValidationException('Ticket ID is required');
    }

    return new WatchHistory(userId, movieId, sessionId, ticketId, new Date());
  }

  /**
   * Reconstitutes a WatchHistory from persistence data.
   *
   * @param id - The watch history's database ID
   * @param userId - The user who watched
   * @param movieId - The movie that was watched
   * @param sessionId - The session that was attended
   * @param ticketId - The ticket that was used
   * @param watchedAt - When the movie was watched
   * @returns A reconstituted WatchHistory instance
   */
  public static reconstitute(
    id: number,
    userId: number,
    movieId: number,
    sessionId: number,
    ticketId: number,
    watchedAt: Date,
  ): WatchHistory {
    const watchHistory = new WatchHistory(
      userId,
      movieId,
      sessionId,
      ticketId,
      watchedAt,
    );
    watchHistory.id = id;
    return watchHistory;
  }

  get userId(): number {
    return this._userId;
  }

  get movieId(): number {
    return this._movieId;
  }

  get sessionId(): number {
    return this._sessionId;
  }

  get ticketId(): number {
    return this._ticketId;
  }

  get watchedAt(): Date {
    return this._watchedAt;
  }
}
