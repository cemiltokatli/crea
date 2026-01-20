import { Movie } from '../entities/movie.entity';

/**
 * Query options for filtering and sorting movies.
 */
export interface MovieQueryOptions {
  name?: string;
  ageRestriction?: number;
  sortBy?: 'name' | 'ageRestriction' | 'createdAt' | 'updatedAt';
  sortOrder?: 'ASC' | 'DESC';
}

/**
 * Repository interface for Movie aggregate persistence.
 */
export interface IMovieRepository {
  /**
   * Persists a movie to the database.
   *
   * @param movie - The movie domain entity to save
   * @returns The saved movie with generated ID and timestamps
   */
  save(movie: Movie): Promise<Movie>;

  /**
   * Finds a movie by its unique identifier.
   *
   * @param id - The movie's database ID
   * @returns The movie if found, null otherwise
   */
  findById(id: number): Promise<Movie | null>;

  /**
   * Retrieves all movies with optional filtering and sorting.
   *
   * @param options - Query options for filtering and sorting
   * @returns Array of movies matching the criteria
   */
  findAll(options?: MovieQueryOptions): Promise<Movie[]>;

  /**
   * Deletes a movie from the database.
   *
   * @param id - The movie's database ID
   */
  delete(id: number): Promise<void>;

  /**
   * Checks if a movie exists with the given ID.
   *
   * @param id - The movie's database ID
   * @returns True if the movie exists, false otherwise
   */
  existsById(id: number): Promise<boolean>;
}
