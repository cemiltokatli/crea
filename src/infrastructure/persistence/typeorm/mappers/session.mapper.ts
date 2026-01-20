import { Session } from '../../../../domain/session/entities/session.entity';
import { SessionSchema } from '../entities/session.schema';

export class SessionMapper {
  public static toDomain(schema: SessionSchema): Session {
    return Session.reconstitute(
      schema.id,
      schema.movieId,
      schema.date,
      schema.timeSlot,
      schema.roomNumber,
      schema.createdAt,
      schema.updatedAt,
    );
  }

  public static toPersistence(session: Session): Partial<SessionSchema> {
    return {
      id: session.id,
      movieId: session.movieId,
      date: session.date,
      timeSlot: session.timeSlot,
      roomNumber: session.roomNumber,
      createdAt: session.createdAt,
      updatedAt: session.updatedAt,
    };
  }
}
