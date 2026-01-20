import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from '../src/app.module';

interface ApiResponse<T> {
  success: boolean;
  data: T;
  timestamp: string;
}

interface UserResponse {
  id: number;
  username: string;
  role: string;
}

interface AuthResponse {
  access_token: string;
}

interface MovieResponse {
  id: number;
  name: string;
  ageRestriction: number;
}

interface SessionResponse {
  id: number;
  movieId: number;
  date: string;
  timeSlot: string;
  roomNumber: number;
}

interface TicketResponse {
  id: number;
  userId: number;
  sessionId: number;
  isUsed: boolean;
}

interface WatchHistoryResponse {
  id: number;
  ticketId: number;
  movieId: number;
}

describe('Movie Management System (e2e)', () => {
  let app: INestApplication<App>;
  let managerToken: string;
  let customerToken: string;
  let movieId: number;
  let sessionId: number;
  let ticketId: number;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('Authentication', () => {
    const managerUser = {
      username: `manager_${Date.now()}`,
      password: 'password123',
      age: 30,
      role: 'manager',
    };

    const customerUser = {
      username: `customer_${Date.now()}`,
      password: 'password123',
      age: 25,
      role: 'customer',
    };

    it('POST /auth/register - should register a manager', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/register')
        .send(managerUser)
        .expect(201);

      const body = response.body as ApiResponse<UserResponse>;
      expect(body.data).toHaveProperty('id');
      expect(body.data.username).toBe(managerUser.username);
      expect(body.data.role).toBe('manager');
    });

    it('POST /auth/register - should register a customer', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/register')
        .send(customerUser)
        .expect(201);

      const body = response.body as ApiResponse<UserResponse>;
      expect(body.data).toHaveProperty('id');
      expect(body.data.username).toBe(customerUser.username);
      expect(body.data.role).toBe('customer');
    });

    it('POST /auth/register - should fail with duplicate username', async () => {
      await request(app.getHttpServer())
        .post('/auth/register')
        .send(managerUser)
        .expect(409);
    });

    it('POST /auth/login - should login manager', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/login')
        .send({
          username: managerUser.username,
          password: managerUser.password,
        })
        .expect(200);

      const body = response.body as ApiResponse<AuthResponse>;
      expect(body.data).toHaveProperty('access_token');
      managerToken = body.data.access_token;
    });

    it('POST /auth/login - should login customer', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/login')
        .send({
          username: customerUser.username,
          password: customerUser.password,
        })
        .expect(200);

      const body = response.body as ApiResponse<AuthResponse>;
      expect(body.data).toHaveProperty('access_token');
      customerToken = body.data.access_token;
    });

    it('POST /auth/login - should fail with wrong credentials', async () => {
      await request(app.getHttpServer())
        .post('/auth/login')
        .send({
          username: managerUser.username,
          password: 'wrongpassword',
        })
        .expect(401);
    });
  });

  describe('Movies', () => {
    const movieData = {
      name: 'Test Movie',
      ageRestriction: 13,
    };

    it('POST /movies - should create movie (manager)', async () => {
      const response = await request(app.getHttpServer())
        .post('/movies')
        .set('Authorization', `Bearer ${managerToken}`)
        .send(movieData)
        .expect(201);

      const body = response.body as ApiResponse<MovieResponse>;
      expect(body.data).toHaveProperty('id');
      expect(body.data.name).toBe(movieData.name);
      movieId = body.data.id;
    });

    it('POST /movies - should fail for customer', async () => {
      await request(app.getHttpServer())
        .post('/movies')
        .set('Authorization', `Bearer ${customerToken}`)
        .send(movieData)
        .expect(403);
    });

    it('POST /movies - should fail without auth', async () => {
      await request(app.getHttpServer())
        .post('/movies')
        .send(movieData)
        .expect(401);
    });

    it('GET /movies - should list movies (public)', async () => {
      const response = await request(app.getHttpServer())
        .get('/movies')
        .expect(200);

      const body = response.body as ApiResponse<MovieResponse[]>;
      expect(body.data).toBeInstanceOf(Array);
    });

    it('GET /movies/:id - should get movie by id', async () => {
      const response = await request(app.getHttpServer())
        .get(`/movies/${movieId}`)
        .expect(200);

      const body = response.body as ApiResponse<MovieResponse>;
      expect(body.data.id).toBe(movieId);
    });

    it('PATCH /movies/:id - should update movie (manager)', async () => {
      const response = await request(app.getHttpServer())
        .patch(`/movies/${movieId}`)
        .set('Authorization', `Bearer ${managerToken}`)
        .send({ name: 'Updated Movie' })
        .expect(200);

      const body = response.body as ApiResponse<MovieResponse>;
      expect(body.data.name).toBe('Updated Movie');
    });
  });

  describe('Sessions', () => {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 7);
    const sessionData = {
      date: futureDate.toISOString().split('T')[0],
      timeSlot: '14:00-16:00',
      roomNumber: 1,
    };

    it('POST /movies/:movieId/sessions - should create session (manager)', async () => {
      const response = await request(app.getHttpServer())
        .post(`/movies/${movieId}/sessions`)
        .set('Authorization', `Bearer ${managerToken}`)
        .send(sessionData)
        .expect(201);

      const body = response.body as ApiResponse<SessionResponse>;
      expect(body.data).toHaveProperty('id');
      expect(body.data.movieId).toBe(movieId);
      sessionId = body.data.id;
    });

    it('POST /movies/:movieId/sessions - should fail for customer', async () => {
      await request(app.getHttpServer())
        .post(`/movies/${movieId}/sessions`)
        .set('Authorization', `Bearer ${customerToken}`)
        .send({ ...sessionData, timeSlot: '16:00-18:00' })
        .expect(403);
    });

    it('GET /movies/:movieId/sessions - should list sessions (public)', async () => {
      const response = await request(app.getHttpServer())
        .get(`/movies/${movieId}/sessions`)
        .expect(200);

      const body = response.body as ApiResponse<SessionResponse[]>;
      expect(body.data).toBeInstanceOf(Array);
    });
  });

  describe('Tickets', () => {
    it('POST /tickets/purchase - should purchase ticket (customer)', async () => {
      const response = await request(app.getHttpServer())
        .post('/tickets/purchase')
        .set('Authorization', `Bearer ${customerToken}`)
        .send({ sessionId })
        .expect(201);

      const body = response.body as ApiResponse<TicketResponse>;
      expect(body.data).toHaveProperty('id');
      expect(body.data.sessionId).toBe(Number(sessionId));
      ticketId = body.data.id;
    });

    it('POST /tickets/purchase - should fail for manager', async () => {
      await request(app.getHttpServer())
        .post('/tickets/purchase')
        .set('Authorization', `Bearer ${managerToken}`)
        .send({ sessionId })
        .expect(403);
    });

    it('GET /tickets/my-tickets - should get customer tickets', async () => {
      const response = await request(app.getHttpServer())
        .get('/tickets/my-tickets')
        .set('Authorization', `Bearer ${customerToken}`)
        .expect(200);

      const body = response.body as ApiResponse<TicketResponse[]>;
      expect(body.data).toBeInstanceOf(Array);
      expect(body.data.length).toBeGreaterThan(0);
    });
  });

  describe('Watch History', () => {
    it('POST /watch/:ticketId - should watch movie (customer)', async () => {
      const response = await request(app.getHttpServer())
        .post(`/watch/${ticketId}`)
        .set('Authorization', `Bearer ${customerToken}`)
        .expect(201);

      const body = response.body as ApiResponse<WatchHistoryResponse>;
      expect(body.data).toHaveProperty('id');
      expect(body.data.ticketId).toBe(Number(ticketId));
    });

    it('POST /watch/:ticketId - should fail for already used ticket', async () => {
      await request(app.getHttpServer())
        .post(`/watch/${ticketId}`)
        .set('Authorization', `Bearer ${customerToken}`)
        .expect(403);
    });

    it('GET /watch/history - should get watch history (customer)', async () => {
      const response = await request(app.getHttpServer())
        .get('/watch/history')
        .set('Authorization', `Bearer ${customerToken}`)
        .expect(200);

      const body = response.body as ApiResponse<WatchHistoryResponse[]>;
      expect(body.data).toBeInstanceOf(Array);
      expect(body.data.length).toBeGreaterThan(0);
    });
  });

  describe('Cleanup', () => {
    it('DELETE /movies/:id - should delete movie (manager)', async () => {
      await request(app.getHttpServer())
        .delete(`/movies/${movieId}`)
        .set('Authorization', `Bearer ${managerToken}`)
        .expect(204);
    });
  });
});
