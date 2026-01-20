import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';
import { GetMoviesQuery } from '../impl/get-movies.query';
import type { IMovieRepository } from '../../../../domain/movie/repositories/movie.repository.interface';

@QueryHandler(GetMoviesQuery)
export class GetMoviesHandler implements IQueryHandler<GetMoviesQuery> {
  constructor(
    @Inject('IMovieRepository')
    private readonly movieRepository: IMovieRepository,
  ) {}

  async execute(query: GetMoviesQuery) {
    const { name, ageRestriction, sortBy, sortOrder } = query;

    const movies = await this.movieRepository.findAll({
      name,
      ageRestriction,
      sortBy,
      sortOrder,
    });

    return movies.map((movie) => ({
      id: movie.id,
      name: movie.name,
      ageRestriction: movie.ageRestriction,
      createdAt: movie.createdAt,
      updatedAt: movie.updatedAt,
    }));
  }
}
