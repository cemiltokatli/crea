import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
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
import { CreateMovieDto } from '../../../application/movie/dtos/create-movie.dto';
import { UpdateMovieDto } from '../../../application/movie/dtos/update-movie.dto';
import { MovieQueryDto } from '../../../application/movie/dtos/movie-query.dto';
import { MovieResponseDto } from '../../../application/movie/dtos/movie-response.dto';
import { CreateMovieCommand } from '../../../application/movie/commands/impl/create-movie.command';
import { UpdateMovieCommand } from '../../../application/movie/commands/impl/update-movie.command';
import { DeleteMovieCommand } from '../../../application/movie/commands/impl/delete-movie.command';
import { GetMoviesQuery } from '../../../application/movie/queries/impl/get-movies.query';
import { GetMovieByIdQuery } from '../../../application/movie/queries/impl/get-movie-by-id.query';

@ApiTags('Movies')
@Controller('movies')
export class MoviesController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @Roles('manager')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Create a new movie',
    description: 'Create a new movie (requires manager role)',
  })
  @ApiResponse({
    status: 201,
    description: 'Movie created successfully',
    type: MovieResponseDto,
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
  async create(@Body() dto: CreateMovieDto): Promise<MovieResponseDto> {
    return this.commandBus.execute(
      new CreateMovieCommand(dto.name, dto.ageRestriction),
    );
  }

  @Get()
  @ApiOperation({
    summary: 'Get all movies',
    description:
      'Get all movies with optional filtering and sorting (public endpoint)',
  })
  @ApiResponse({
    status: 200,
    description: 'List of movies',
    type: [MovieResponseDto],
  })
  async findAll(@Query() query: MovieQueryDto): Promise<MovieResponseDto[]> {
    return this.queryBus.execute(
      new GetMoviesQuery(
        query.name,
        query.ageRestriction,
        query.sortBy,
        query.sortOrder,
      ),
    );
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get movie by ID',
    description: 'Get a specific movie by its ID (public endpoint)',
  })
  @ApiParam({
    name: 'id',
    description: 'Movie ID',
    type: Number,
  })
  @ApiResponse({
    status: 200,
    description: 'Movie found',
    type: MovieResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Movie not found',
  })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<MovieResponseDto> {
    return this.queryBus.execute(new GetMovieByIdQuery(id));
  }

  @Patch(':id')
  @Roles('manager')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Update a movie',
    description: 'Update an existing movie (requires manager role)',
  })
  @ApiParam({
    name: 'id',
    description: 'Movie ID',
    type: Number,
  })
  @ApiResponse({
    status: 200,
    description: 'Movie updated successfully',
    type: MovieResponseDto,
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
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateMovieDto,
  ): Promise<MovieResponseDto> {
    return this.commandBus.execute(
      new UpdateMovieCommand(id, dto.name, dto.ageRestriction),
    );
  }

  @Delete(':id')
  @Roles('manager')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Delete a movie',
    description: 'Delete an existing movie (requires manager role)',
  })
  @ApiParam({
    name: 'id',
    description: 'Movie ID',
    type: Number,
  })
  @ApiResponse({
    status: 204,
    description: 'Movie deleted successfully',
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
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.commandBus.execute(new DeleteMovieCommand(id));
  }
}
