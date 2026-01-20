import { Session } from '../entities/session.entity';

/**
 * Repository interface for Session aggregate persistence.
 */
export interface ISessionRepository {
  /**
   * Persists a session to the database.
   *
   * @param session - The session domain entity to save
   * @returns The saved session with generated ID and timestamps
   */
  save(session: Session): Promise<Session>;

  /**
   * Finds a session by its unique identifier.
   *
   * @param id - The session's database ID
   * @returns The session if found, null otherwise
   */
  findById(id: number): Promise<Session | null>;

  /**
   * Retrieves all sessions for a specific movie.
   *
   * @param movieId - The movie's database ID
   * @returns Array of sessions for the movie
   */
  findByMovieId(movieId: number): Promise<Session[]>;

  /**
   * Deletes a session from the database.
   *
   * @param id - The session's database ID
   */
  delete(id: number): Promise<void>;

  /**
   * Checks if a session exists with the given ID.
   *
   * @param id - The session's database ID
   * @returns True if the session exists, false otherwise
   */
  existsById(id: number): Promise<boolean>;

  /**
   * Checks if a room is already booked for a specific date and time slot.
   *
   * @param date - The session date
   * @param timeSlot - The time slot
   * @param roomNumber - The room number
   * @param excludeSessionId - Optional session ID to exclude (for updates)
   * @returns True if the room is already booked, false if available
   */
  existsByDateTimeSlotAndRoom(
    date: Date,
    timeSlot: string,
    roomNumber: number,
    excludeSessionId?: number,
  ): Promise<boolean>;
}
