import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Inject, NotFoundException } from '@nestjs/common';
import { DeleteMovieCommand } from '../impl/delete-movie.command';
import type { IMovieRepository } from '../../../../domain/movie/repositories/movie.repository.interface';

@CommandHandler(DeleteMovieCommand)
export class DeleteMovieHandler implements ICommandHandler<DeleteMovieCommand> {
  constructor(
    @Inject('IMovieRepository')
    private readonly movieRepository: IMovieRepository,
  ) {}

  async execute(command: DeleteMovieCommand): Promise<void> {
    const { id } = command;

    const exists = await this.movieRepository.existsById(id);
    if (!exists) {
      throw new NotFoundException(`Movie with ID ${id} not found`);
    }

    await this.movieRepository.delete(id);
  }
}
