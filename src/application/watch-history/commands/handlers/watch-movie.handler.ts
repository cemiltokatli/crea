import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Inject, NotFoundException, ForbiddenException } from '@nestjs/common';
import { WatchMovieCommand } from '../impl/watch-movie.command';
import type { IWatchHistoryRepository } from '../../../../domain/watch-history/repositories/watch-history.repository.interface';
import type { ITicketRepository } from '../../../../domain/ticket/repositories/ticket.repository.interface';
import type { ISessionRepository } from '../../../../domain/session/repositories/session.repository.interface';
import { WatchHistory } from '../../../../domain/watch-history/entities/watch-history.entity';

@CommandHandler(WatchMovieCommand)
export class WatchMovieHandler implements ICommandHandler<WatchMovieCommand> {
  constructor(
    @Inject('IWatchHistoryRepository')
    private readonly watchHistoryRepository: IWatchHistoryRepository,
    @Inject('ITicketRepository')
    private readonly ticketRepository: ITicketRepository,
    @Inject('ISessionRepository')
    private readonly sessionRepository: ISessionRepository,
  ) {}

  async execute(command: WatchMovieCommand) {
    const { userId, ticketId } = command;

    // Find the ticket
    const ticket = await this.ticketRepository.findById(ticketId);
    if (!ticket) {
      throw new NotFoundException(`Ticket with ID ${ticketId} not found`);
    }

    // Verify ticket belongs to the user
    if (Number(ticket.userId) !== Number(userId)) {
      throw new ForbiddenException('This ticket does not belong to you');
    }

    // Check if ticket is already used
    if (ticket.isUsed) {
      throw new ForbiddenException('This ticket has already been used');
    }

    // Get session to find movieId
    const session = await this.sessionRepository.findById(ticket.sessionId);
    if (!session) {
      throw new NotFoundException('Session not found for this ticket');
    }

    // Mark ticket as used
    ticket.markAsUsed();
    await this.ticketRepository.save(ticket);

    // Create watch history entry
    const watchHistory = WatchHistory.create(
      userId,
      session.movieId,
      session.id,
      ticketId,
    );
    const savedWatchHistory =
      await this.watchHistoryRepository.save(watchHistory);

    return {
      id: savedWatchHistory.id,
      userId: savedWatchHistory.userId,
      movieId: savedWatchHistory.movieId,
      sessionId: savedWatchHistory.sessionId,
      ticketId: savedWatchHistory.ticketId,
      watchedAt: savedWatchHistory.watchedAt,
    };
  }
}
