import { ValueObject } from '../../../shared/domain/value-object';
import { ValidationException } from '../../../shared/exceptions/validation.exception';

interface MovieNameProps {
  value: string;
}

/**
 * Value object representing a validated movie name (1-255 characters, auto-trimmed).
 */
export class MovieName extends ValueObject<MovieNameProps> {
  private constructor(props: MovieNameProps) {
    super(props);
  }

  /**
   * Creates a validated MovieName instance.
   *
   * @param name - The movie name (1-255 characters)
   * @returns A new MovieName instance
   * @throws {ValidationException} If name is empty or exceeds 255 characters
   */
  public static create(name: string): MovieName {
    if (!name || name.trim().length === 0) {
      throw new ValidationException('Movie name cannot be empty');
    }

    if (name.length > 255) {
      throw new ValidationException('Movie name cannot exceed 255 characters');
    }

    return new MovieName({ value: name.trim() });
  }

  get value(): string {
    return this.props.value;
  }
}
