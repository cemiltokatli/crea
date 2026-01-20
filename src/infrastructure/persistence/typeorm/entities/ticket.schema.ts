import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  Index,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { UserSchema } from './user.schema';
import { SessionSchema } from './session.schema';

@Entity('tickets')
@Index('IDX_tickets_user', ['userId'])
@Index('IDX_tickets_session', ['sessionId'])
@Index('IDX_tickets_is_used', ['isUsed'])
export class TicketSchema {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id: number;

  @Column({ type: 'bigint', unsigned: true })
  userId: number;

  @Column({ type: 'bigint', unsigned: true })
  sessionId: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  purchaseDate: Date;

  @Column({ type: 'tinyint', width: 1, default: 0 })
  isUsed: boolean;

  @Column({ type: 'timestamp', nullable: true })
  usedAt: Date | null;

  @ManyToOne(() => UserSchema, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: UserSchema;

  @ManyToOne(() => SessionSchema, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'sessionId' })
  session: SessionSchema;
}
