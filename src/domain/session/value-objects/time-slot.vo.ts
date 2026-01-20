import { ValueObject } from '../../../shared/domain/value-object';
import { ValidationException } from '../../../shared/exceptions/validation.exception';

/**
 * Enumeration of valid cinema time slots (fixed 2-hour windows from 10:00 to midnight).
 */
export enum TimeSlotEnum {
  SLOT_10_12 = '10:00-12:00',
  SLOT_12_14 = '12:00-14:00',
  SLOT_14_16 = '14:00-16:00',
  SLOT_16_18 = '16:00-18:00',
  SLOT_18_20 = '18:00-20:00',
  SLOT_20_22 = '20:00-22:00',
  SLOT_22_00 = '22:00-00:00',
}

const VALID_TIME_SLOTS = Object.values(TimeSlotEnum);

interface TimeSlotProps {
  value: TimeSlotEnum;
}

/**
 * Value object representing a validated session time slot.
 */
export class TimeSlot extends ValueObject<TimeSlotProps> {
  private constructor(props: TimeSlotProps) {
    super(props);
  }

  /**
   * Creates a validated TimeSlot instance.
   *
   * @param timeSlot - The time slot string (e.g., '14:00-16:00')
   * @returns A new TimeSlot instance
   * @throws {ValidationException} If the time slot is empty or not a valid slot
   */
  public static create(timeSlot: string): TimeSlot {
    if (!timeSlot) {
      throw new ValidationException('Time slot cannot be empty');
    }

    if (!VALID_TIME_SLOTS.includes(timeSlot as TimeSlotEnum)) {
      throw new ValidationException(
        `Invalid time slot. Valid options: ${VALID_TIME_SLOTS.join(', ')}`,
      );
    }

    return new TimeSlot({ value: timeSlot as TimeSlotEnum });
  }

  get value(): TimeSlotEnum {
    return this.props.value;
  }

  /**
   * Returns all valid time slot values.
   *
   * @returns Array of valid time slot strings
   */
  public static getValidSlots(): string[] {
    return VALID_TIME_SLOTS;
  }
}
