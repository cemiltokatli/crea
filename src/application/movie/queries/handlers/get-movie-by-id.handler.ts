import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { Inject, NotFoundException } from '@nestjs/common';
import { GetMovieByIdQuery } from '../impl/get-movie-by-id.query';
import type { IMovieRepository } from '../../../../domain/movie/repositories/movie.repository.interface';

@QueryHandler(GetMovieByIdQuery)
export class GetMovieByIdHandler implements IQueryHandler<GetMovieByIdQuery> {
  constructor(
    @Inject('IMovieRepository')
    private readonly movieRepository: IMovieRepository,
  ) {}

  async execute(query: GetMovieByIdQuery) {
    const { id } = query;

    const movie = await this.movieRepository.findById(id);
    if (!movie) {
      throw new NotFoundException(`Movie with ID ${id} not found`);
    }

    return {
      id: movie.id,
      name: movie.name,
      ageRestriction: movie.ageRestriction,
      createdAt: movie.createdAt,
      updatedAt: movie.updatedAt,
    };
  }
}
