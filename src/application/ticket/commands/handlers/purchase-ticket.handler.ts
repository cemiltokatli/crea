import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Inject, NotFoundException } from '@nestjs/common';
import { PurchaseTicketCommand } from '../impl/purchase-ticket.command';
import type { ITicketRepository } from '../../../../domain/ticket/repositories/ticket.repository.interface';
import type { ISessionRepository } from '../../../../domain/session/repositories/session.repository.interface';
import type { IUserRepository } from '../../../../domain/user/repositories/user.repository.interface';
import type { IMovieRepository } from '../../../../domain/movie/repositories/movie.repository.interface';
import { Ticket } from '../../../../domain/ticket/entities/ticket.entity';
import { TicketPurchaseService } from '../../../../domain/ticket/services/ticket-purchase.service';

@CommandHandler(PurchaseTicketCommand)
export class PurchaseTicketHandler implements ICommandHandler<PurchaseTicketCommand> {
  private readonly ticketPurchaseService: TicketPurchaseService;

  constructor(
    @Inject('ITicketRepository')
    private readonly ticketRepository: ITicketRepository,
    @Inject('ISessionRepository')
    private readonly sessionRepository: ISessionRepository,
    @Inject('IUserRepository')
    private readonly userRepository: IUserRepository,
    @Inject('IMovieRepository')
    private readonly movieRepository: IMovieRepository,
  ) {
    this.ticketPurchaseService = new TicketPurchaseService();
  }

  async execute(command: PurchaseTicketCommand) {
    const { userId, sessionId } = command;

    // Fetch aggregates
    const [user, session] = await Promise.all([
      this.userRepository.findById(userId),
      this.sessionRepository.findById(sessionId),
    ]);

    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    if (!session) {
      throw new NotFoundException(`Session with ID ${sessionId} not found`);
    }

    const movie = await this.movieRepository.findById(session.movieId);
    if (!movie) {
      throw new NotFoundException(`Movie with ID ${session.movieId} not found`);
    }

    // Use Domain Service to validate business rule
    this.ticketPurchaseService.validateAgeRestriction(user, movie);

    const ticket = Ticket.create(userId, sessionId);
    const savedTicket = await this.ticketRepository.save(ticket);

    return {
      id: savedTicket.id,
      userId: savedTicket.userId,
      sessionId: savedTicket.sessionId,
      purchaseDate: savedTicket.purchaseDate,
      isUsed: savedTicket.isUsed,
      usedAt: savedTicket.usedAt,
    };
  }
}
