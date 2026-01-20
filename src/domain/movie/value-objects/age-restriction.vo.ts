import { ValueObject } from '../../../shared/domain/value-object';
import { ValidationException } from '../../../shared/exceptions/validation.exception';

interface AgeRestrictionProps {
  value: number;
}

/**
 * Value object representing a movie's age restriction (0-18).
 */
export class AgeRestriction extends ValueObject<AgeRestrictionProps> {
  private constructor(props: AgeRestrictionProps) {
    super(props);
  }

  /**
   * Creates a validated AgeRestriction instance.
   *
   * @param ageRestriction - The minimum age (0-18, must be an integer)
   * @returns A new AgeRestriction instance
   * @throws {ValidationException} If value is negative, exceeds 18, or is not an integer
   */
  public static create(ageRestriction: number): AgeRestriction {
    if (ageRestriction < 0) {
      throw new ValidationException('Age restriction cannot be negative');
    }

    if (ageRestriction > 18) {
      throw new ValidationException('Age restriction cannot exceed 18');
    }

    if (!Number.isInteger(ageRestriction)) {
      throw new ValidationException('Age restriction must be an integer');
    }

    return new AgeRestriction({ value: ageRestriction });
  }

  get value(): number {
    return this.props.value;
  }

  /**
   * Checks if a user of the given age meets this restriction.
   *
   * @param userAge - The user's age in years
   * @returns `true` if userAge >= this restriction value
   */
  public isAllowedForAge(userAge: number): boolean {
    return userAge >= this.props.value;
  }
}
