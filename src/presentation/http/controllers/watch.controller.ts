import {
  Controller,
  Get,
  Post,
  Param,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../../../infrastructure/security/guards/jwt-auth.guard';
import { RolesGuard } from '../../../infrastructure/security/guards/roles.guard';
import { Roles } from '../../../infrastructure/security/decorators/roles.decorator';
import { CurrentUser } from '../../../infrastructure/security/decorators/current-user.decorator';
import { WatchHistoryResponseDto } from '../../../application/watch-history/dtos/watch-history-response.dto';
import { WatchMovieCommand } from '../../../application/watch-history/commands/impl/watch-movie.command';
import { GetWatchHistoryQuery } from '../../../application/watch-history/queries/impl/get-watch-history.query';

interface AuthenticatedUser {
  userId: string;
  username: string;
  role: string;
}

@ApiTags('Watch History')
@Controller('watch')
export class WatchController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post(':ticketId')
  @Roles('customer')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Watch a movie',
    description: 'Use a ticket to watch a movie (requires customer role)',
  })
  @ApiParam({
    name: 'ticketId',
    description: 'Ticket ID',
    type: Number,
  })
  @ApiResponse({
    status: 201,
    description: 'Movie watched successfully',
    type: WatchHistoryResponseDto,
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - ticket already used or does not belong to user',
  })
  @ApiResponse({
    status: 404,
    description: 'Ticket not found',
  })
  async watchMovie(
    @Param('ticketId', ParseIntPipe) ticketId: number,
    @CurrentUser() user: AuthenticatedUser,
  ): Promise<WatchHistoryResponseDto> {
    return this.commandBus.execute(
      new WatchMovieCommand(Number(user.userId), ticketId),
    );
  }

  @Get('history')
  @Roles('customer')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Get watch history',
    description:
      'Get the watch history for the current user (requires customer role)',
  })
  @ApiResponse({
    status: 200,
    description: 'List of watched movies',
    type: [WatchHistoryResponseDto],
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - requires customer role',
  })
  async getHistory(
    @CurrentUser() user: AuthenticatedUser,
  ): Promise<WatchHistoryResponseDto[]> {
    return this.queryBus.execute(new GetWatchHistoryQuery(Number(user.userId)));
  }
}
