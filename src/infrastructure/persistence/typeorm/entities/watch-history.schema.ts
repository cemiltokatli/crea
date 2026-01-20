import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  Index,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { UserSchema } from './user.schema';
import { MovieSchema } from './movie.schema';
import { SessionSchema } from './session.schema';
import { TicketSchema } from './ticket.schema';

@Entity('watch_history')
@Index('IDX_watch_history_user', ['userId'])
@Index('IDX_watch_history_movie', ['movieId'])
@Index('IDX_watch_history_watched_at', ['watchedAt'])
export class WatchHistorySchema {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id: number;

  @Column({ type: 'bigint', unsigned: true })
  userId: number;

  @Column({ type: 'int', unsigned: true })
  movieId: number;

  @Column({ type: 'bigint', unsigned: true })
  sessionId: number;

  @Column({ type: 'bigint', unsigned: true })
  ticketId: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  watchedAt: Date;

  @ManyToOne(() => UserSchema, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: UserSchema;

  @ManyToOne(() => MovieSchema, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'movieId' })
  movie: MovieSchema;

  @ManyToOne(() => SessionSchema, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'sessionId' })
  session: SessionSchema;

  @ManyToOne(() => TicketSchema, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'ticketId' })
  ticket: TicketSchema;
}
