import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MoviesController } from '../../presentation/http/controllers/movies.controller';
import { CreateMovieHandler } from './commands/handlers/create-movie.handler';
import { UpdateMovieHandler } from './commands/handlers/update-movie.handler';
import { DeleteMovieHandler } from './commands/handlers/delete-movie.handler';
import { GetMoviesHandler } from './queries/handlers/get-movies.handler';
import { GetMovieByIdHandler } from './queries/handlers/get-movie-by-id.handler';
import { MovieSchema } from '../../infrastructure/persistence/typeorm/entities/movie.schema';
import { MovieRepository } from '../../infrastructure/persistence/typeorm/repositories/movie.repository';
import { AuthModule } from '../auth/auth.module';

const CommandHandlers = [
  CreateMovieHandler,
  UpdateMovieHandler,
  DeleteMovieHandler,
];

const QueryHandlers = [GetMoviesHandler, GetMovieByIdHandler];

@Module({
  imports: [CqrsModule, TypeOrmModule.forFeature([MovieSchema]), AuthModule],
  controllers: [MoviesController],
  providers: [
    ...CommandHandlers,
    ...QueryHandlers,
    {
      provide: 'IMovieRepository',
      useClass: MovieRepository,
    },
  ],
  exports: ['IMovieRepository'],
})
export class MovieModule {}
