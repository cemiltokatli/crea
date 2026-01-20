import { DomainException } from './domain.exception';

/**
 * Exception thrown when input validation fails (400 Bad Request).
 */
export class ValidationException extends DomainException {
  /**
   * Creates a new validation exception.
   *
   * @param message - Description of what validation failed
   */
  constructor(message: string) {
    super(message);
    this.name = 'ValidationException';
  }
}
