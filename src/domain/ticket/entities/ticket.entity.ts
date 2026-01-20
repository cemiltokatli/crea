import { AggregateRoot } from '../../../shared/domain/aggregate-root';
import { ValidationException } from '../../../shared/exceptions/validation.exception';

/**
 * Ticket aggregate root representing a purchased movie session ticket.
 * Each ticket can only be used once and is tied to a specific user.
 */
export class Ticket extends AggregateRoot {
  private _userId: number;
  private _sessionId: number;
  private _purchaseDate: Date;
  private _isUsed: boolean;
  private _usedAt: Date | null;

  private constructor(
    userId: number,
    sessionId: number,
    purchaseDate: Date,
    isUsed: boolean,
    usedAt: Date | null,
  ) {
    super();
    this._userId = userId;
    this._sessionId = sessionId;
    this._purchaseDate = purchaseDate;
    this._isUsed = isUsed;
    this._usedAt = usedAt;
  }

  /**
   * Creates a new Ticket for a user and session.
   *
   * @param userId - The ID of the purchasing user
   * @param sessionId - The ID of the movie session
   * @returns A new Ticket instance with current timestamp as purchase date
   * @throws {ValidationException} If userId or sessionId is missing
   */
  public static create(userId: number, sessionId: number): Ticket {
    if (!userId) {
      throw new ValidationException('User ID is required');
    }

    if (!sessionId) {
      throw new ValidationException('Session ID is required');
    }

    return new Ticket(userId, sessionId, new Date(), false, null);
  }

  /**
   * Reconstitutes a Ticket from persistence data.
   *
   * @param id - The ticket's database ID
   * @param userId - The owner's user ID
   * @param sessionId - The associated session ID
   * @param purchaseDate - When the ticket was purchased
   * @param isUsed - Whether the ticket has been used
   * @param usedAt - When the ticket was used (null if unused)
   * @returns A reconstituted Ticket instance
   */
  public static reconstitute(
    id: number,
    userId: number,
    sessionId: number,
    purchaseDate: Date,
    isUsed: boolean,
    usedAt: Date | null,
  ): Ticket {
    const ticket = new Ticket(userId, sessionId, purchaseDate, isUsed, usedAt);
    ticket.id = id;
    return ticket;
  }

  get userId(): number {
    return this._userId;
  }

  get sessionId(): number {
    return this._sessionId;
  }

  get purchaseDate(): Date {
    return this._purchaseDate;
  }

  get isUsed(): boolean {
    return this._isUsed;
  }

  get usedAt(): Date | null {
    return this._usedAt;
  }

  /**
   * Marks the ticket as used, recording the current timestamp.
   *
   * @throws {ValidationException} If the ticket has already been used
   */
  public markAsUsed(): void {
    if (this._isUsed) {
      throw new ValidationException('Ticket has already been used');
    }
    this._isUsed = true;
    this._usedAt = new Date();
  }

  /**
   * Checks if the ticket can be used by a specific user.
   *
   * @param userId - The ID of the user attempting to use the ticket
   * @returns `true` if the user owns this ticket and it hasn't been used
   */
  public canBeUsedBy(userId: number): boolean {
    return this._userId === userId && !this._isUsed;
  }
}
