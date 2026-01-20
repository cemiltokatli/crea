import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';
import { CreateMovieCommand } from '../impl/create-movie.command';
import type { IMovieRepository } from '../../../../domain/movie/repositories/movie.repository.interface';
import { Movie } from '../../../../domain/movie/entities/movie.entity';

@CommandHandler(CreateMovieCommand)
export class CreateMovieHandler implements ICommandHandler<CreateMovieCommand> {
  constructor(
    @Inject('IMovieRepository')
    private readonly movieRepository: IMovieRepository,
  ) {}

  async execute(command: CreateMovieCommand) {
    const { name, ageRestriction } = command;

    const movie = Movie.create(name, ageRestriction);
    const savedMovie = await this.movieRepository.save(movie);

    return {
      id: savedMovie.id,
      name: savedMovie.name,
      ageRestriction: savedMovie.ageRestriction,
      createdAt: savedMovie.createdAt,
      updatedAt: savedMovie.updatedAt,
    };
  }
}
