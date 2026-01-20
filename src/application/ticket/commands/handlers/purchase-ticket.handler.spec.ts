import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { PurchaseTicketHandler } from './purchase-ticket.handler';
import { PurchaseTicketCommand } from '../impl/purchase-ticket.command';

describe('PurchaseTicketHandler', () => {
  let handler: PurchaseTicketHandler;
  let mockTicketRepository: {
    save: jest.Mock;
    findById: jest.Mock;
    findByUserId: jest.Mock;
    existsById: jest.Mock;
  };
  let mockSessionRepository: {
    existsById: jest.Mock;
    findById: jest.Mock;
  };
  let mockUserRepository: {
    findById: jest.Mock;
  };
  let mockMovieRepository: {
    findById: jest.Mock;
  };

  beforeEach(async () => {
    mockTicketRepository = {
      save: jest.fn(),
      findById: jest.fn(),
      findByUserId: jest.fn(),
      existsById: jest.fn(),
    };

    mockSessionRepository = {
      existsById: jest.fn(),
      findById: jest.fn(),
    };

    mockUserRepository = {
      findById: jest.fn(),
    };

    mockMovieRepository = {
      findById: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PurchaseTicketHandler,
        {
          provide: 'ITicketRepository',
          useValue: mockTicketRepository,
        },
        {
          provide: 'ISessionRepository',
          useValue: mockSessionRepository,
        },
        {
          provide: 'IUserRepository',
          useValue: mockUserRepository,
        },
        {
          provide: 'IMovieRepository',
          useValue: mockMovieRepository,
        },
      ],
    }).compile();

    handler = module.get<PurchaseTicketHandler>(PurchaseTicketHandler);
  });

  it('should be defined', () => {
    expect(handler).toBeDefined();
  });

  it('should purchase a ticket successfully', async () => {
    const command = new PurchaseTicketCommand(1, 1);

    const mockUser = { id: 1, age: 25 };
    const mockSession = { id: 1, movieId: 1 };
    const mockMovie = {
      id: 1,
      ageRestriction: 13,
      isAllowedForAge: (age: number) => age >= 13,
    };

    mockUserRepository.findById.mockResolvedValue(mockUser);
    mockSessionRepository.findById.mockResolvedValue(mockSession);
    mockMovieRepository.findById.mockResolvedValue(mockMovie);

    const savedTicket = {
      id: 1,
      userId: 1,
      sessionId: 1,
      purchaseDate: new Date(),
      isUsed: false,
      usedAt: null,
    };

    mockTicketRepository.save.mockResolvedValue(savedTicket);

    const result = await handler.execute(command);

    expect(result.id).toBe(1);
    expect(result.userId).toBe(1);
    expect(result.sessionId).toBe(1);
    expect(result.isUsed).toBe(false);
    expect(mockUserRepository.findById).toHaveBeenCalledWith(1);
    expect(mockSessionRepository.findById).toHaveBeenCalledWith(1);
    expect(mockMovieRepository.findById).toHaveBeenCalledWith(1);
    expect(mockTicketRepository.save).toHaveBeenCalledTimes(1);
  });

  it('should throw NotFoundException if session does not exist', async () => {
    const command = new PurchaseTicketCommand(1, 999);

    const mockUser = { id: 1, age: 25 };

    mockUserRepository.findById.mockResolvedValue(mockUser);
    mockSessionRepository.findById.mockResolvedValue(null);

    await expect(handler.execute(command)).rejects.toThrow(NotFoundException);
    await expect(handler.execute(command)).rejects.toThrow(
      'Session with ID 999 not found',
    );
  });
});
