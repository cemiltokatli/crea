import { AggregateRoot } from '../../../shared/domain/aggregate-root';
import { MovieName } from '../value-objects/movie-name.vo';
import { AgeRestriction } from '../value-objects/age-restriction.vo';

/**
 * Movie aggregate root representing a film in the cinema system.
 * Movies have age restrictions that determine which users can purchase tickets.
 */
export class Movie extends AggregateRoot {
  private _name: MovieName;
  private _ageRestriction: AgeRestriction;

  private constructor(name: MovieName, ageRestriction: AgeRestriction) {
    super();
    this._name = name;
    this._ageRestriction = ageRestriction;
  }

  /**
   * Creates a new Movie instance with validation.
   *
   * @param name - The movie title (1-255 characters)
   * @param ageRestriction - Minimum age required to watch (0-18)
   * @returns A new Movie instance
   * @throws {ValidationException} If name or age restriction is invalid
   */
  public static create(name: string, ageRestriction: number): Movie {
    const nameVO = MovieName.create(name);
    const ageRestrictionVO = AgeRestriction.create(ageRestriction);

    const movie = new Movie(nameVO, ageRestrictionVO);
    return movie;
  }

  /**
   * Reconstitutes a Movie from persistence data.
   *
   * @param id - The movie's database ID
   * @param name - The movie title
   * @param ageRestriction - Minimum age required
   * @param createdAt - Original creation timestamp
   * @param updatedAt - Last update timestamp
   * @returns A reconstituted Movie instance
   */
  public static reconstitute(
    id: number,
    name: string,
    ageRestriction: number,
    createdAt: Date,
    updatedAt: Date,
  ): Movie {
    const movie = new Movie(
      MovieName.create(name),
      AgeRestriction.create(ageRestriction),
    );
    movie.id = id;
    movie.createdAt = createdAt;
    movie.updatedAt = updatedAt;
    return movie;
  }

  get name(): string {
    return this._name.value;
  }

  get ageRestriction(): number {
    return this._ageRestriction.value;
  }

  /**
   * Updates the movie's name.
   *
   * @param name - The new movie title (1-255 characters)
   * @throws {ValidationException} If the name is invalid
   */
  public updateName(name: string): void {
    this._name = MovieName.create(name);
  }

  /**
   * Updates the movie's age restriction.
   *
   * @param ageRestriction - The new minimum age (0-18)
   * @throws {ValidationException} If the age restriction is invalid
   */
  public updateAgeRestriction(ageRestriction: number): void {
    this._ageRestriction = AgeRestriction.create(ageRestriction);
  }

  /**
   * Checks if a user of the given age is allowed to watch this movie.
   *
   * @param userAge - The user's age in years
   * @returns `true` if the user meets the age requirement, `false` otherwise
   */
  public isAllowedForAge(userAge: number): boolean {
    return this._ageRestriction.isAllowedForAge(userAge);
  }
}
