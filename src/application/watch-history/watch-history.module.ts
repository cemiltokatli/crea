import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WatchController } from '../../presentation/http/controllers/watch.controller';
import { WatchMovieHandler } from './commands/handlers/watch-movie.handler';
import { GetWatchHistoryHandler } from './queries/handlers/get-watch-history.handler';
import { WatchHistorySchema } from '../../infrastructure/persistence/typeorm/entities/watch-history.schema';
import { WatchHistoryRepository } from '../../infrastructure/persistence/typeorm/repositories/watch-history.repository';
import { AuthModule } from '../auth/auth.module';
import { TicketModule } from '../ticket/ticket.module';
import { SessionModule } from '../session/session.module';

const CommandHandlers = [WatchMovieHandler];

const QueryHandlers = [GetWatchHistoryHandler];

@Module({
  imports: [
    CqrsModule,
    TypeOrmModule.forFeature([WatchHistorySchema]),
    AuthModule,
    TicketModule,
    SessionModule,
  ],
  controllers: [WatchController],
  providers: [
    ...CommandHandlers,
    ...QueryHandlers,
    {
      provide: 'IWatchHistoryRepository',
      useClass: WatchHistoryRepository,
    },
  ],
  exports: ['IWatchHistoryRepository'],
})
export class WatchHistoryModule {}
