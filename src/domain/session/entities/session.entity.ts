import { AggregateRoot } from '../../../shared/domain/aggregate-root';
import { SessionDate } from '../value-objects/session-date.vo';
import { TimeSlot, TimeSlotEnum } from '../value-objects/time-slot.vo';
import { RoomNumber } from '../value-objects/room-number.vo';

/**
 * Session aggregate root representing a scheduled movie screening.
 * Links a movie to a specific date, time slot, and room.
 */
export class Session extends AggregateRoot {
  private _movieId: number;
  private _date: SessionDate;
  private _timeSlot: TimeSlot;
  private _roomNumber: RoomNumber;

  private constructor(
    movieId: number,
    date: SessionDate,
    timeSlot: TimeSlot,
    roomNumber: RoomNumber,
  ) {
    super();
    this._movieId = movieId;
    this._date = date;
    this._timeSlot = timeSlot;
    this._roomNumber = roomNumber;
  }

  /**
   * Creates a new Session instance with validation.
   *
   * @param movieId - The ID of the movie being screened
   * @param date - The session date (must be today or in the future)
   * @param timeSlot - The time slot (e.g., '14:00-16:00')
   * @param roomNumber - The room/theater number (must be >= 1)
   * @returns A new Session instance
   * @throws {ValidationException} If any parameter is invalid or date is in the past
   */
  public static create(
    movieId: number,
    date: Date | string,
    timeSlot: string,
    roomNumber: number,
  ): Session {
    const dateVO = SessionDate.create(date);
    const timeSlotVO = TimeSlot.create(timeSlot);
    const roomNumberVO = RoomNumber.create(roomNumber);

    return new Session(movieId, dateVO, timeSlotVO, roomNumberVO);
  }

  /**
   * Reconstitutes a Session from persistence data.
   *
   * @param id - The session's database ID
   * @param movieId - The associated movie ID
   * @param date - The session date
   * @param timeSlot - The time slot
   * @param roomNumber - The room number
   * @param createdAt - Original creation timestamp
   * @param updatedAt - Last update timestamp
   * @returns A reconstituted Session instance
   */
  public static reconstitute(
    id: number,
    movieId: number,
    date: Date | string,
    timeSlot: string,
    roomNumber: number,
    createdAt: Date,
    updatedAt: Date,
  ): Session {
    const session = new Session(
      movieId,
      SessionDate.reconstitute(date),
      TimeSlot.create(timeSlot),
      RoomNumber.create(roomNumber),
    );
    session.id = id;
    session.createdAt = createdAt;
    session.updatedAt = updatedAt;
    return session;
  }

  get movieId(): number {
    return this._movieId;
  }

  get date(): Date {
    return this._date.value;
  }

  get timeSlot(): TimeSlotEnum {
    return this._timeSlot.value;
  }

  get roomNumber(): number {
    return this._roomNumber.value;
  }

  /**
   * Updates the session date.
   *
   * @param date - The new date (must be today or in the future)
   * @throws {ValidationException} If the date is in the past
   */
  public updateDate(date: Date | string): void {
    this._date = SessionDate.create(date);
  }

  /**
   * Updates the session time slot.
   *
   * @param timeSlot - The new time slot (must be a valid TimeSlotEnum value)
   * @throws {ValidationException} If the time slot is invalid
   */
  public updateTimeSlot(timeSlot: string): void {
    this._timeSlot = TimeSlot.create(timeSlot);
  }

  /**
   * Updates the session room number.
   *
   * @param roomNumber - The new room number (must be >= 1)
   * @throws {ValidationException} If the room number is invalid
   */
  public updateRoomNumber(roomNumber: number): void {
    this._roomNumber = RoomNumber.create(roomNumber);
  }
}
