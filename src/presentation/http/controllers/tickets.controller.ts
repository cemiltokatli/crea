import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../../../infrastructure/security/guards/jwt-auth.guard';
import { RolesGuard } from '../../../infrastructure/security/guards/roles.guard';
import { Roles } from '../../../infrastructure/security/decorators/roles.decorator';
import { CurrentUser } from '../../../infrastructure/security/decorators/current-user.decorator';
import { PurchaseTicketDto } from '../../../application/ticket/dtos/purchase-ticket.dto';
import { TicketResponseDto } from '../../../application/ticket/dtos/ticket-response.dto';
import { PurchaseTicketCommand } from '../../../application/ticket/commands/impl/purchase-ticket.command';
import { GetMyTicketsQuery } from '../../../application/ticket/queries/impl/get-my-tickets.query';

interface AuthenticatedUser {
  userId: string;
  username: string;
  role: string;
}

@ApiTags('Tickets')
@Controller('tickets')
export class TicketsController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post('purchase')
  @Roles('customer')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Purchase a ticket',
    description:
      'Purchase a ticket for a movie session (requires customer role)',
  })
  @ApiResponse({
    status: 201,
    description: 'Ticket purchased successfully',
    type: TicketResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid input data',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - requires customer role',
  })
  @ApiResponse({
    status: 404,
    description: 'Session not found',
  })
  async purchase(
    @Body() dto: PurchaseTicketDto,
    @CurrentUser() user: AuthenticatedUser,
  ): Promise<TicketResponseDto> {
    return this.commandBus.execute(
      new PurchaseTicketCommand(Number(user.userId), dto.sessionId),
    );
  }

  @Get('my-tickets')
  @Roles('customer')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Get my tickets',
    description:
      'Get all tickets for the current user (requires customer role)',
  })
  @ApiResponse({
    status: 200,
    description: 'List of tickets',
    type: [TicketResponseDto],
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - requires customer role',
  })
  async getMyTickets(
    @CurrentUser() user: AuthenticatedUser,
  ): Promise<TicketResponseDto[]> {
    return this.queryBus.execute(new GetMyTicketsQuery(Number(user.userId)));
  }
}
