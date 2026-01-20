import { User } from '../entities/user.entity';

/**
 * Repository interface for User aggregate persistence.
 */
export interface IUserRepository {
  /**
   * Persists a user to the database.
   *
   * @param user - The user domain entity to save
   * @returns The saved user with generated ID and timestamps
   */
  save(user: User): Promise<User>;

  /**
   * Finds a user by their unique identifier.
   *
   * @param id - The user's database ID
   * @returns The user if found, null otherwise
   */
  findById(id: number): Promise<User | null>;

  /**
   * Finds a user by their username.
   *
   * @param username - The username to search for
   * @returns The user if found, null otherwise
   */
  findByUsername(username: string): Promise<User | null>;

  /**
   * Checks if a username is already taken.
   *
   * @param username - The username to check
   * @returns True if the username exists, false otherwise
   */
  existsByUsername(username: string): Promise<boolean>;
}
