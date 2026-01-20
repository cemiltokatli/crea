import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { Inject, NotFoundException } from '@nestjs/common';
import { GetSessionsByMovieQuery } from '../impl/get-sessions-by-movie.query';
import type { ISessionRepository } from '../../../../domain/session/repositories/session.repository.interface';
import type { IMovieRepository } from '../../../../domain/movie/repositories/movie.repository.interface';

@QueryHandler(GetSessionsByMovieQuery)
export class GetSessionsByMovieHandler implements IQueryHandler<GetSessionsByMovieQuery> {
  constructor(
    @Inject('ISessionRepository')
    private readonly sessionRepository: ISessionRepository,
    @Inject('IMovieRepository')
    private readonly movieRepository: IMovieRepository,
  ) {}

  async execute(query: GetSessionsByMovieQuery) {
    const { movieId } = query;

    // Check if movie exists
    const movieExists = await this.movieRepository.existsById(movieId);
    if (!movieExists) {
      throw new NotFoundException(`Movie with ID ${movieId} not found`);
    }

    const sessions = await this.sessionRepository.findByMovieId(movieId);

    return sessions.map((session) => ({
      id: session.id,
      movieId: session.movieId,
      date: session.date,
      timeSlot: session.timeSlot,
      roomNumber: session.roomNumber,
      createdAt: session.createdAt,
      updatedAt: session.updatedAt,
    }));
  }
}
