import { AggregateRoot } from '../../../shared/domain/aggregate-root';
import { Username } from '../value-objects/username.vo';
import { Age } from '../value-objects/age.vo';
import { UserRole } from '../value-objects/user-role.vo';

/**
 * User aggregate root representing a system user (manager or customer).
 * Users are authenticated via JWT tokens and have role-based permissions.
 */
export class User extends AggregateRoot {
  private _username: Username;
  private _password: string;
  private _age: Age;
  private _role: UserRole;

  private constructor(
    username: Username,
    password: string,
    age: Age,
    role: UserRole,
  ) {
    super();
    this._username = username;
    this._password = password;
    this._age = age;
    this._role = role;
  }

  /**
   * Creates a new User instance.
   *
   * @param username - Unique username (1-255 characters)
   * @param hashedPassword - Pre-hashed password
   * @param age - User's age (0-150)
   * @param role - User role (manager or customer)
   * @returns A new User instance
   * @throws {ValidationException} If username or age is invalid
   */
  public static create(
    username: string,
    hashedPassword: string,
    age: number,
    role: UserRole,
  ): User {
    const usernameVO = Username.create(username);
    const ageVO = Age.create(age);

    return new User(usernameVO, hashedPassword, ageVO, role);
  }

  /**
   * Reconstitutes a User from persistence data.
   *
   * @param id - The user's database ID
   * @param username - The username
   * @param password - The hashed password
   * @param age - The user's age
   * @param role - The user's role
   * @param createdAt - Original creation timestamp
   * @param updatedAt - Last update timestamp
   * @returns A reconstituted User instance
   */
  public static reconstitute(
    id: number,
    username: string,
    password: string,
    age: number,
    role: UserRole,
    createdAt: Date,
    updatedAt: Date,
  ): User {
    const user = new User(
      Username.create(username),
      password,
      Age.create(age),
      role,
    );
    user.id = id;
    user.createdAt = createdAt;
    user.updatedAt = updatedAt;
    return user;
  }

  get username(): string {
    return this._username.value;
  }

  get password(): string {
    return this._password;
  }

  get age(): number {
    return this._age.value;
  }

  get role(): UserRole {
    return this._role;
  }

  /**
   * Checks if the user has manager privileges.
   *
   * @returns `true` if the user is a manager
   */
  public isManager(): boolean {
    return this._role === UserRole.MANAGER;
  }

  /**
   * Checks if the user is a customer.
   *
   * @returns `true` if the user is a customer
   */
  public isCustomer(): boolean {
    return this._role === UserRole.CUSTOMER;
  }
}
