import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { MovieSchema } from './movie.schema';

@Entity('sessions')
@Index('IDX_sessions_unique', ['movieId', 'date', 'timeSlot', 'roomNumber'], {
  unique: true,
})
@Index('IDX_sessions_date', ['date'])
@Index('IDX_sessions_movie', ['movieId'])
export class SessionSchema {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id: number;

  @Column({ type: 'int', unsigned: true })
  movieId: number;

  @Column({ type: 'date' })
  date: Date;

  @Column({
    type: 'enum',
    enum: [
      '10:00-12:00',
      '12:00-14:00',
      '14:00-16:00',
      '16:00-18:00',
      '18:00-20:00',
      '20:00-22:00',
      '22:00-00:00',
    ],
  })
  timeSlot: string;

  @Column({ type: 'int', unsigned: true })
  roomNumber: number;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @ManyToOne(() => MovieSchema, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'movieId' })
  movie: MovieSchema;
}
