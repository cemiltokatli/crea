import { DomainException } from './domain.exception';

/**
 * Exception thrown when an operation would create a conflict or duplicate (409 Conflict).
 */
export class ConflictException extends DomainException {
  /**
   * Creates a new conflict exception.
   *
   * @param message - Description of the conflict
   */
  constructor(message: string) {
    super(message);
    this.name = 'ConflictException';
  }
}
