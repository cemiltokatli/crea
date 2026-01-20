/**
 * Abstract base class for immutable value objects compared by their properties.
 */
export abstract class ValueObject<T> {
  protected readonly props: T;

  /**
   * Creates a new value object with frozen properties.
   *
   * @param props - The properties to encapsulate
   */
  protected constructor(props: T) {
    this.props = Object.freeze(props);
  }

  /**
   * Compares this value object with another for equality.
   *
   * @param vo - The value object to compare with
   * @returns True if both value objects have identical properties
   */
  public equals(vo?: ValueObject<T>): boolean {
    if (vo === null || vo === undefined) {
      return false;
    }
    if (vo.props === undefined) {
      return false;
    }
    return JSON.stringify(this.props) === JSON.stringify(vo.props);
  }
}
