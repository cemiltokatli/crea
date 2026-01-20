import { ValueObject } from '../../../shared/domain/value-object';
import { ValidationException } from '../../../shared/exceptions/validation.exception';

interface RoomNumberProps {
  value: number;
}

/**
 * Value object representing a cinema room/theater number (positive integer >= 1).
 */
export class RoomNumber extends ValueObject<RoomNumberProps> {
  private constructor(props: RoomNumberProps) {
    super(props);
  }

  /**
   * Creates a validated RoomNumber instance.
   *
   * @param roomNumber - The room number (positive integer >= 1)
   * @returns A new RoomNumber instance
   * @throws {ValidationException} If room number is missing, not an integer, or less than 1
   */
  public static create(roomNumber: number): RoomNumber {
    if (roomNumber === undefined || roomNumber === null) {
      throw new ValidationException('Room number is required');
    }

    if (!Number.isInteger(roomNumber)) {
      throw new ValidationException('Room number must be an integer');
    }

    if (roomNumber < 1) {
      throw new ValidationException('Room number must be at least 1');
    }

    return new RoomNumber({ value: roomNumber });
  }

  get value(): number {
    return this.props.value;
  }
}
