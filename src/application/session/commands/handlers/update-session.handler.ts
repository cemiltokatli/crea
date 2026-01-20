import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Inject, NotFoundException, ConflictException } from '@nestjs/common';
import { UpdateSessionCommand } from '../impl/update-session.command';
import type { ISessionRepository } from '../../../../domain/session/repositories/session.repository.interface';

@CommandHandler(UpdateSessionCommand)
export class UpdateSessionHandler implements ICommandHandler<UpdateSessionCommand> {
  constructor(
    @Inject('ISessionRepository')
    private readonly sessionRepository: ISessionRepository,
  ) {}

  async execute(command: UpdateSessionCommand) {
    const { id, date, timeSlot, roomNumber } = command;

    const session = await this.sessionRepository.findById(id);
    if (!session) {
      throw new NotFoundException(`Session with ID ${id} not found`);
    }

    // Apply updates
    if (date !== undefined) {
      session.updateDate(date);
    }

    if (timeSlot !== undefined) {
      session.updateTimeSlot(timeSlot);
    }

    if (roomNumber !== undefined) {
      session.updateRoomNumber(roomNumber);
    }

    // Check for room double-booking with the new values (excluding current session)
    const isRoomBooked =
      await this.sessionRepository.existsByDateTimeSlotAndRoom(
        session.date,
        session.timeSlot,
        session.roomNumber,
        id, // Exclude current session from check
      );
    if (isRoomBooked) {
      throw new ConflictException(
        `Room ${session.roomNumber} is already booked for ${session.timeSlot} on ${session.date.toISOString().split('T')[0]}`,
      );
    }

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
