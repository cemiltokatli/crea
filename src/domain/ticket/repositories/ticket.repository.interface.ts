import { Ticket } from '../entities/ticket.entity';

/**
 * Repository interface for Ticket aggregate persistence.
 */
export interface ITicketRepository {
  /**
   * Persists a ticket to the database.
   *
   * @param ticket - The ticket domain entity to save
   * @returns The saved ticket with generated ID
   */
  save(ticket: Ticket): Promise<Ticket>;

  /**
   * Finds a ticket by its unique identifier.
   *
   * @param id - The ticket's database ID
   * @returns The ticket if found, null otherwise
   */
  findById(id: number): Promise<Ticket | null>;

  /**
   * Retrieves all tickets purchased by a specific user.
   *
   * @param userId - The user's database ID
   * @returns Array of tickets owned by the user
   */
  findByUserId(userId: number): Promise<Ticket[]>;

  /**
   * Retrieves all tickets sold for a specific session.
   *
   * @param sessionId - The session's database ID
   * @returns Array of tickets for the session
   */
  findBySessionId(sessionId: number): Promise<Ticket[]>;

  /**
   * Checks if a ticket exists with the given ID.
   *
   * @param id - The ticket's database ID
   * @returns True if the ticket exists, false otherwise
   */
  existsById(id: number): Promise<boolean>;
}
