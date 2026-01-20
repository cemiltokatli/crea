/**
 * Abstract base class for all domain entities with id, createdAt, and updatedAt properties.
 */
export abstract class BaseEntity {
  id: number;
  createdAt: Date;
  updatedAt: Date;

  protected constructor() {
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  /**
   * Updates the updatedAt timestamp to the current time.
   */
  public touch(): void {
    this.updatedAt = new Date();
  }
}
