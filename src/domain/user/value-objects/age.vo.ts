import { ValueObject } from '../../../shared/domain/value-object';
import { ValidationException } from '../../../shared/exceptions/validation.exception';

interface AgeProps {
  value: number;
}

/**
 * Value object representing a user's age (0-150 years).
 */
export class Age extends ValueObject<AgeProps> {
  private constructor(props: AgeProps) {
    super(props);
  }

  /**
   * Creates a validated Age instance.
   *
   * @param age - The user's age in years (0-150)
   * @returns A new Age instance
   * @throws {ValidationException} If age is negative or exceeds 150
   */
  public static create(age: number): Age {
    if (age < 0) {
      throw new ValidationException('Age cannot be negative');
    }

    if (age > 150) {
      throw new ValidationException('Age cannot exceed 150');
    }

    return new Age({ value: age });
  }

  get value(): number {
    return this.props.value;
  }
}
