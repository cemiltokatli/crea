import { User } from '../../user/entities/user.entity';
import { Movie } from '../../movie/entities/movie.entity';
import { ValidationException } from '../../../shared/exceptions/validation.exception';

/**
 * Domain service for ticket purchase operations.
 */
export class TicketPurchaseService {
  /**
   * Validates that a user meets the age requirement for a movie.
   *
   * @param user - The user attempting to purchase
   * @param movie - The movie being purchased
   * @throws {ValidationException} If the user is too young for the movie
   */
  public validateAgeRestriction(user: User, movie: Movie): void {
    if (!movie.isAllowedForAge(user.age)) {
      throw new ValidationException(
        `User must be at least ${movie.ageRestriction} years old to purchase a ticket for this movie`,
      );
    }
  }
}
