import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TicketsController } from '../../presentation/http/controllers/tickets.controller';
import { PurchaseTicketHandler } from './commands/handlers/purchase-ticket.handler';
import { GetMyTicketsHandler } from './queries/handlers/get-my-tickets.handler';
import { TicketSchema } from '../../infrastructure/persistence/typeorm/entities/ticket.schema';
import { TicketRepository } from '../../infrastructure/persistence/typeorm/repositories/ticket.repository';
import { AuthModule } from '../auth/auth.module';
import { SessionModule } from '../session/session.module';
import { MovieModule } from '../movie/movie.module';

const CommandHandlers = [PurchaseTicketHandler];

const QueryHandlers = [GetMyTicketsHandler];

@Module({
  imports: [
    CqrsModule,
    TypeOrmModule.forFeature([TicketSchema]),
    AuthModule,
    SessionModule,
    MovieModule,
  ],
  controllers: [TicketsController],
  providers: [
    ...CommandHandlers,
    ...QueryHandlers,
    {
      provide: 'ITicketRepository',
      useClass: TicketRepository,
    },
  ],
  exports: ['ITicketRepository'],
})
export class TicketModule {}
