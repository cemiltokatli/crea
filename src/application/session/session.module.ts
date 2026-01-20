import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SessionsController } from '../../presentation/http/controllers/sessions.controller';
import { CreateSessionHandler } from './commands/handlers/create-session.handler';
import { UpdateSessionHandler } from './commands/handlers/update-session.handler';
import { DeleteSessionHandler } from './commands/handlers/delete-session.handler';
import { GetSessionsByMovieHandler } from './queries/handlers/get-sessions-by-movie.handler';
import { SessionSchema } from '../../infrastructure/persistence/typeorm/entities/session.schema';
import { SessionRepository } from '../../infrastructure/persistence/typeorm/repositories/session.repository';
import { AuthModule } from '../auth/auth.module';
import { MovieModule } from '../movie/movie.module';

const CommandHandlers = [
  CreateSessionHandler,
  UpdateSessionHandler,
  DeleteSessionHandler,
];

const QueryHandlers = [GetSessionsByMovieHandler];

@Module({
  imports: [
    CqrsModule,
    TypeOrmModule.forFeature([SessionSchema]),
    AuthModule,
    MovieModule,
  ],
  controllers: [SessionsController],
  providers: [
    ...CommandHandlers,
    ...QueryHandlers,
    {
      provide: 'ISessionRepository',
      useClass: SessionRepository,
    },
  ],
  exports: ['ISessionRepository'],
})
export class SessionModule {}
