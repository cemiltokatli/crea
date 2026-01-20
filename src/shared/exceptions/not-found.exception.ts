import { DomainException } from './domain.exception';

/**
 * Exception thrown when a requested entity does not exist (404 Not Found).
 */
export class NotFoundException extends DomainException {
  /**
   * Creates a new not-found exception.
   *
   * @param entity - The type of entity that was not found
   * @param id - The identifier that was searched for
   */
  constructor(entity: string, id: number | string) {
    super(`${entity} with id ${id} not found`);
    this.name = 'NotFoundException';
  }
}
