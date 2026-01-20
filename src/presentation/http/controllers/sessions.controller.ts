import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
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
import { CreateSessionDto } from '../../../application/session/dtos/create-session.dto';
import { UpdateSessionDto } from '../../../application/session/dtos/update-session.dto';
import { SessionResponseDto } from '../../../application/session/dtos/session-response.dto';
import { CreateSessionCommand } from '../../../application/session/commands/impl/create-session.command';
import { UpdateSessionCommand } from '../../../application/session/commands/impl/update-session.command';
import { DeleteSessionCommand } from '../../../application/session/commands/impl/delete-session.command';
import { GetSessionsByMovieQuery } from '../../../application/session/queries/impl/get-sessions-by-movie.query';

@ApiTags('Sessions')
@Controller()
export class SessionsController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post('movies/:movieId/sessions')
  @Roles('manager')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Create a new session for a movie',
    description:
      'Create a new session for a specific movie (requires manager role)',
  })
  @ApiParam({
    name: 'movieId',
    description: 'Movie ID',
    type: Number,
  })
  @ApiResponse({
    status: 201,
    description: 'Session created successfully',
    type: SessionResponseDto,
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
    description: 'Forbidden - requires manager role',
  })
  @ApiResponse({
    status: 404,
    description: 'Movie not found',
  })
  @ApiResponse({
    status: 409,
    description: 'Room is already booked for this time slot',
  })
  async create(
    @Param('movieId', ParseIntPipe) movieId: number,
    @Body() dto: CreateSessionDto,
  ): Promise<SessionResponseDto> {
    return this.commandBus.execute(
      new CreateSessionCommand(movieId, dto.date, dto.timeSlot, dto.roomNumber),
    );
  }

  @Get('movies/:movieId/sessions')
  @ApiOperation({
    summary: 'Get all sessions for a movie',
    description: 'Get all sessions for a specific movie (public endpoint)',
  })
  @ApiParam({
    name: 'movieId',
    description: 'Movie ID',
    type: Number,
  })
  @ApiResponse({
    status: 200,
    description: 'List of sessions',
    type: [SessionResponseDto],
  })
  @ApiResponse({
    status: 404,
    description: 'Movie not found',
  })
  async findByMovie(
    @Param('movieId', ParseIntPipe) movieId: number,
  ): Promise<SessionResponseDto[]> {
    return this.queryBus.execute(new GetSessionsByMovieQuery(movieId));
  }

  @Patch('sessions/:id')
  @Roles('manager')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Update a session',
    description: 'Update an existing session (requires manager role)',
  })
  @ApiParam({
    name: 'id',
    description: 'Session ID',
    type: Number,
  })
  @ApiResponse({
    status: 200,
    description: 'Session updated successfully',
    type: SessionResponseDto,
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
    description: 'Forbidden - requires manager role',
  })
  @ApiResponse({
    status: 404,
    description: 'Session not found',
  })
  @ApiResponse({
    status: 409,
    description: 'Room is already booked for this time slot',
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateSessionDto,
  ): Promise<SessionResponseDto> {
    return this.commandBus.execute(
      new UpdateSessionCommand(id, dto.date, dto.timeSlot, dto.roomNumber),
    );
  }

  @Delete('sessions/:id')
  @Roles('manager')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Delete a session',
    description: 'Delete an existing session (requires manager role)',
  })
  @ApiParam({
    name: 'id',
    description: 'Session ID',
    type: Number,
  })
  @ApiResponse({
    status: 204,
    description: 'Session deleted successfully',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - requires manager role',
  })
  @ApiResponse({
    status: 404,
    description: 'Session not found',
  })
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.commandBus.execute(new DeleteSessionCommand(id));
  }
}
