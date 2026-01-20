import { BaseEntity } from './base-entity';

/**
 * Abstract base class for aggregate roots with domain event support.
 */
export abstract class AggregateRoot extends BaseEntity {
  private domainEvents: any[] = [];

  /**
   * Adds a domain event to be dispatched after persistence.
   *
   * @param event - The domain event to add
   */
  protected addDomainEvent(event: any): void {
    this.domainEvents.push(event);
  }

  /**
   * Returns all pending domain events.
   *
   * @returns Array of domain events raised by this aggregate
   */
  public getDomainEvents(): any[] {
    return this.domainEvents;
  }

  /**
   * Clears all pending domain events.
   */
  public clearDomainEvents(): void {
    this.domainEvents = [];
  }
}
