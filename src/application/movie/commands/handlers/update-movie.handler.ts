import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Inject, NotFoundException } from '@nestjs/common';
import { UpdateMovieCommand } from '../impl/update-movie.command';
import type { IMovieRepository } from '../../../../domain/movie/repositories/movie.repository.interface';

@CommandHandler(UpdateMovieCommand)
export class UpdateMovieHandler implements ICommandHandler<UpdateMovieCommand> {
  constructor(
    @Inject('IMovieRepository')
    private readonly movieRepository: IMovieRepository,
  ) {}

  async execute(command: UpdateMovieCommand) {
    const { id, name, ageRestriction } = command;

    const movie = await this.movieRepository.findById(id);
    if (!movie) {
      throw new NotFoundException(`Movie with ID ${id} not found`);
    }

    if (name !== undefined) {
      movie.updateName(name);
    }

    if (ageRestriction !== undefined) {
      movie.updateAgeRestriction(ageRestriction);
    }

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
