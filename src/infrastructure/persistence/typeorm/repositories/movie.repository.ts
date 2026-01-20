import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  IMovieRepository,
  MovieQueryOptions,
} from '../../../../domain/movie/repositories/movie.repository.interface';
import { Movie } from '../../../../domain/movie/entities/movie.entity';
import { MovieSchema } from '../entities/movie.schema';
import { MovieMapper } from '../mappers/movie.mapper';

@Injectable()
export class MovieRepository implements IMovieRepository {
  constructor(
    @InjectRepository(MovieSchema)
    private readonly repository: Repository<MovieSchema>,
  ) {}

  async save(movie: Movie): Promise<Movie> {
    const schema = MovieMapper.toPersistence(movie);
    const saved = await this.repository.save(schema);
    return MovieMapper.toDomain(saved as MovieSchema);
  }

  async findById(id: number): Promise<Movie | null> {
    const schema = await this.repository.findOne({ where: { id } });
    return schema ? MovieMapper.toDomain(schema) : null;
  }

  async findAll(options?: MovieQueryOptions): Promise<Movie[]> {
    const queryBuilder = this.repository.createQueryBuilder('movie');

    if (options?.name) {
      queryBuilder.andWhere('LOWER(movie.name) LIKE LOWER(:name)', {
        name: `%${options.name}%`,
      });
    }

    if (options?.ageRestriction !== undefined) {
      queryBuilder.andWhere('movie.ageRestriction <= :ageRestriction', {
        ageRestriction: options.ageRestriction,
      });
    }

    if (options?.sortBy) {
      const sortOrder = options.sortOrder || 'ASC';
      queryBuilder.orderBy(`movie.${options.sortBy}`, sortOrder);
    } else {
      queryBuilder.orderBy('movie.createdAt', 'DESC');
    }

    const schemas = await queryBuilder.getMany();
    return schemas.map((schema) => MovieMapper.toDomain(schema));
  }

  async delete(id: number): Promise<void> {
    await this.repository.delete(id);
  }

  async existsById(id: number): Promise<boolean> {
    const count = await this.repository.count({ where: { id } });
    return count > 0;
  }
}
