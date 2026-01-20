import { Movie } from '../../../../domain/movie/entities/movie.entity';
import { MovieSchema } from '../entities/movie.schema';

export class MovieMapper {
  public static toDomain(schema: MovieSchema): Movie {
    return Movie.reconstitute(
      schema.id,
      schema.name,
      schema.ageRestriction,
      schema.createdAt,
      schema.updatedAt,
    );
  }

  public static toPersistence(movie: Movie): Partial<MovieSchema> {
    return {
      id: movie.id,
      name: movie.name,
      ageRestriction: movie.ageRestriction,
      createdAt: movie.createdAt,
      updatedAt: movie.updatedAt,
    };
  }
}
