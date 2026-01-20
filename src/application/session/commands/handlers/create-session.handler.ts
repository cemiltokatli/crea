import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Inject, NotFoundException, ConflictException } from '@nestjs/common';
import { CreateSessionCommand } from '../impl/create-session.command';
import type { ISessionRepository } from '../../../../domain/session/repositories/session.repository.interface';
import type { IMovieRepository } from '../../../../domain/movie/repositories/movie.repository.interface';
import { Session } from '../../../../domain/session/entities/session.entity';

@CommandHandler(CreateSessionCommand)
export class CreateSessionHandler implements ICommandHandler<CreateSessionCommand> {
  constructor(
    @Inject('ISessionRepository')
    private readonly sessionRepository: ISessionRepository,
    @Inject('IMovieRepository')
    private readonly movieRepository: IMovieRepository,
  ) {}

  async execute(command: CreateSessionCommand) {
    const { movieId, date, timeSlot, roomNumber } = command;

    // Check if movie exists
    const movieExists = await this.movieRepository.existsById(movieId);
    if (!movieExists) {
      throw new NotFoundException(`Movie with ID ${movieId} not found`);
    }

    // Check for room double-booking (same date, timeSlot, and room)
    const isRoomBooked =
      await this.sessionRepository.existsByDateTimeSlotAndRoom(
        new Date(date),
        timeSlot,
        roomNumber,
      );
    if (isRoomBooked) {
      throw new ConflictException(
        `Room ${roomNumber} is already booked for ${timeSlot} on ${date}`,
      );
    }

    const session = Session.create(movieId, date, timeSlot, roomNumber);
    const savedSession = await this.sessionRepository.save(session);

    return {
      id: savedSession.id,
      movieId: savedSession.movieId,
      date: savedSession.date,
      timeSlot: savedSession.timeSlot,
      roomNumber: savedSession.roomNumber,
      createdAt: savedSession.createdAt,
      updatedAt: savedSession.updatedAt,
    };
  }
}
