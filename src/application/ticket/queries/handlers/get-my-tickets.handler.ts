import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';
import { GetMyTicketsQuery } from '../impl/get-my-tickets.query';
import type { ITicketRepository } from '../../../../domain/ticket/repositories/ticket.repository.interface';

@QueryHandler(GetMyTicketsQuery)
export class GetMyTicketsHandler implements IQueryHandler<GetMyTicketsQuery> {
  constructor(
    @Inject('ITicketRepository')
    private readonly ticketRepository: ITicketRepository,
  ) {}

  async execute(query: GetMyTicketsQuery) {
    const { userId } = query;

    const tickets = await this.ticketRepository.findByUserId(userId);

    return tickets.map((ticket) => ({
      id: ticket.id,
      userId: ticket.userId,
      sessionId: ticket.sessionId,
      purchaseDate: ticket.purchaseDate,
      isUsed: ticket.isUsed,
      usedAt: ticket.usedAt,
    }));
  }
}
