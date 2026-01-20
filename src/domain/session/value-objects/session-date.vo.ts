import { ValueObject } from '../../../shared/domain/value-object';
import { ValidationException } from '../../../shared/exceptions/validation.exception';

interface SessionDateProps {
  value: Date;
}

/**
 * Value object representing a validated session date (must be today or in the future).
 */
export class SessionDate extends ValueObject<SessionDateProps> {
  private constructor(props: SessionDateProps) {
    super(props);
  }

  /**
   * Creates a validated SessionDate instance.
   *
   * @param date - The session date (Date object or ISO string)
   * @returns A new SessionDate instance
   * @throws {ValidationException} If date is missing, invalid, or in the past
   */
  public static create(date: Date | string): SessionDate {
    if (!date) {
      throw new ValidationException('Session date is required');
    }

    const dateValue = typeof date === 'string' ? new Date(date) : date;

    if (isNaN(dateValue.getTime())) {
      throw new ValidationException('Invalid date format');
    }

    // Check if date is not in the past (compare only date part, not time)
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const sessionDate = new Date(dateValue);
    sessionDate.setHours(0, 0, 0, 0);

    if (sessionDate < today) {
      throw new ValidationException('Session date cannot be in the past');
    }

    return new SessionDate({ value: dateValue });
  }

  /**
   * Reconstitutes a SessionDate from persistence data (bypasses date validation).
   *
   * @param date - The session date from the database
   * @returns A SessionDate instance
   */
  public static reconstitute(date: Date | string): SessionDate {
    const dateValue = typeof date === 'string' ? new Date(date) : date;
    return new SessionDate({ value: dateValue });
  }

  get value(): Date {
    return this.props.value;
  }

  /**
   * Formats the date as an ISO date string (YYYY-MM-DD).
   *
   * @returns The date in ISO format without time component
   */
  public toISODateString(): string {
    return this.props.value.toISOString().split('T')[0];
  }
}
