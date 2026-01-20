import { Test, TestingModule } from '@nestjs/testing';
import { CreateMovieHandler } from './create-movie.handler';
import { CreateMovieCommand } from '../impl/create-movie.command';

describe('CreateMovieHandler', () => {
  let handler: CreateMovieHandler;
  let mockMovieRepository: {
    save: jest.Mock;
    findById: jest.Mock;
    findAll: jest.Mock;
    delete: jest.Mock;
    existsById: jest.Mock;
  };

  beforeEach(async () => {
    mockMovieRepository = {
      save: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      delete: jest.fn(),
      existsById: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CreateMovieHandler,
        {
          provide: 'IMovieRepository',
          useValue: mockMovieRepository,
        },
      ],
    }).compile();

    handler = module.get<CreateMovieHandler>(CreateMovieHandler);
  });

  it('should be defined', () => {
    expect(handler).toBeDefined();
  });

  it('should create a movie successfully', async () => {
    const command = new CreateMovieCommand('Inception', 13);

    const savedMovie = {
      id: 1,
      name: 'Inception',
      ageRestriction: 13,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    mockMovieRepository.save.mockResolvedValue(savedMovie);

    const result = await handler.execute(command);

    expect(result).toEqual({
      id: savedMovie.id,
      name: savedMovie.name,
      ageRestriction: savedMovie.ageRestriction,
      createdAt: savedMovie.createdAt,
      updatedAt: savedMovie.updatedAt,
    });
    expect(mockMovieRepository.save).toHaveBeenCalledTimes(1);
  });

  it('should throw error for invalid movie data', async () => {
    const command = new CreateMovieCommand('', 13);

    await expect(handler.execute(command)).rejects.toThrow();
  });
});
