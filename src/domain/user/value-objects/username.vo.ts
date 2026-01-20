import { ValueObject } from '../../../shared/domain/value-object';
import { ValidationException } from '../../../shared/exceptions/validation.exception';

interface UsernameProps {
  value: string;
}

/**
 * Value object representing a validated username (1-255 characters, non-empty).
 */
export class Username extends ValueObject<UsernameProps> {
  private constructor(props: UsernameProps) {
    super(props);
  }

  /**
   * Creates a validated Username instance.
   *
   * @param username - The username (1-255 characters, non-empty)
   * @returns A new Username instance
   * @throws {ValidationException} If username is empty or exceeds 255 characters
   */
  public static create(username: string): Username {
    if (!username || username.trim().length === 0) {
      throw new ValidationException('Username cannot be empty');
    }

    if (username.length > 255) {
      throw new ValidationException('Username cannot exceed 255 characters');
    }

    return new Username({ value: username });
  }

  get value(): string {
    return this.props.value;
  }
}
