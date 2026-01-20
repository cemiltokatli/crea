import { Ticket } from '../../../../domain/ticket/entities/ticket.entity';
import { TicketSchema } from '../entities/ticket.schema';

export class TicketMapper {
  public static toDomain(schema: TicketSchema): Ticket {
    return Ticket.reconstitute(
      schema.id,
      schema.userId,
      schema.sessionId,
      schema.purchaseDate,
      Boolean(schema.isUsed),
      schema.usedAt,
    );
  }

  public static toPersistence(ticket: Ticket): Partial<TicketSchema> {
    return {
      id: ticket.id,
      userId: ticket.userId,
      sessionId: ticket.sessionId,
      purchaseDate: ticket.purchaseDate,
      isUsed: ticket.isUsed,
      usedAt: ticket.usedAt,
    };
  }
}
