/**
 * Base exception class for all domain-level errors.
 */
export class DomainException extends Error {
  /**
   * Creates a new domain exception.
   *
   * @param message - Human-readable error description
   */
  constructor(message: string) {
    super(message);
    this.name = 'DomainException';
    Error.captureStackTrace(this, this.constructor);
  }
}
