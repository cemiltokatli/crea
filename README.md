# Movie Management System

A RESTful API for managing movies, sessions, tickets, and watch history.

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [API Endpoints](#api-endpoints)
- [Testing](#testing)
- [Design Decisions](#design-decisions)
- [Challenges & Solutions](#challenges--solutions)

## Overview

This Movie Management System provides a complete backend solution for:

- **User Management**: Registration and authentication with role-based access (managers and customers)
- **Movie Management**: CRUD operations for movies with age restrictions
- **Session Management**: Schedule movie sessions with date, time slots, and room assignments
- **Ticket System**: Customers can purchase tickets for movie sessions
- **Watch History**: Track which movies customers have watched

## Architecture

The project follows **Domain-Driven Design (DDD)** principles with a layered architecture as shown below:

```
src/
├── domain/                 # Domain Layer - Business Logic
│   ├── movie/
│   │   ├── entities/       # Aggregate roots
│   │   ├── value-objects/  # Immutable value objects
│   │   └── repositories/   # Repository interfaces
│   ├── session/
│   ├── ticket/
│   ├── user/
│   └── watch-history/
│
├── application/            # Application Layer - Use Cases
│   ├── auth/
│   │   ├── commands/       # Command handlers (CQRS)
│   │   ├── queries/        # Query handlers
│   │   └── dtos/           # Data transfer objects
│   ├── movie/
│   ├── session/
│   ├── ticket/
│   └── watch-history/
│
├── infrastructure/         # Infrastructure Layer
│   ├── persistence/
│   │   └── typeorm/
│   │       ├── entities/   # Database schemas
│   │       ├── mappers/    # Domain <-> Persistence mappers
│   │       └── repositories/ # Repository implementations
│   ├── security/
│   │   ├── guards/         # JWT & Role guards
│   │   ├── decorators/     # Custom decorators
│   │   └── jwt/            # JWT strategy & service
│   └── common/
│       ├── interceptors/   # Response transformation
│       └── middleware/     # Logging middleware
│
└── presentation/           # Presentation Layer
    └── http/
        └── controllers/    # REST API controllers
```

### Key Patterns Used

- **CQRS (Command Query Responsibility Segregation)**: Separates read and write operations
- **Repository Pattern**: Abstracts data access behind interfaces
- **Value Objects**: Encapsulates validation logic (e.g., `MovieName`, `TimeSlot`, `AgeRestriction`)
- **Aggregate Roots**: `Movie`, `Session`, `Ticket`, `WatchHistory` are aggregate roots
- **Dependency Injection**: All dependencies are injected via NestJS DI container

## Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: NestJS
- **Database**: MySQL with TypeORM
- **Authentication**: JWT with Passport
- **Validation**: class-validator & class-transformer
- **Documentation**: Swagger/OpenAPI
- **Testing**: Jest

## Getting Started

### Prerequisites

- Node.js 18.x or later
- MySQL 8.x
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/cemiltokatli/crea
cd crea
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your database credentials:
```env
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your_password
DB_DATABASE=movie_management
JWT_SECRET=your-super-secret-key
JWT_EXPIRATION=1d
NODE_ENV=development
```

4. Run database migrations:
```bash
npm run migration:run
```

5. Start the application:
```bash
# Development
npm run start:dev

# Production
npm run build
npm run start:prod
```

6. Access the API:
- API: http://localhost:3000
- Swagger Docs: http://localhost:3000/api/docs

## API Endpoints

### Authentication
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/auth/register` | Register new user | Public |
| POST | `/auth/login` | Login and get JWT | Public |

### Movies
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/movies` | Create movie | Manager |
| GET | `/movies` | List movies (with filters) | Public |
| GET | `/movies/:id` | Get movie by ID | Public |
| PATCH | `/movies/:id` | Update movie | Manager |
| DELETE | `/movies/:id` | Delete movie | Manager |

**Query Parameters for GET /movies:**
- `name` - Filter by name (partial match)
- `ageRestriction` - Filter by max age restriction
- `sortBy` - Sort field (name, ageRestriction, createdAt, updatedAt)
- `sortOrder` - ASC or DESC

### Sessions
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/movies/:movieId/sessions` | Create session | Manager |
| GET | `/movies/:movieId/sessions` | List sessions | Public |
| PATCH | `/sessions/:id` | Update session | Manager |
| DELETE | `/sessions/:id` | Delete session | Manager |

**Valid Time Slots:**
- 10:00-12:00, 12:00-14:00, 14:00-16:00, 16:00-18:00, 18:00-20:00, 20:00-22:00, 22:00-00:00

### Tickets
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/tickets/purchase` | Purchase ticket | Customer |
| GET | `/tickets/my-tickets` | Get user's tickets | Customer |

### Watch History
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/watch/:ticketId` | Watch movie with ticket | Customer |
| GET | `/watch/history` | Get watch history | Customer |

## Testing

### Unit Tests
```bash
npm run test
```

### E2E Tests
```bash
npm run test:e2e
```

### Test Structure
- **Unit Tests**: Located alongside source files (`*.spec.ts`)
  - Domain entities and value objects
  - Command/Query handlers
- **E2E Tests**: Located in `test/` directory
  - Full API integration tests

## Design Decisions

### 1. Domain-Driven Design
Chose DDD to:
- Keep business logic in the domain layer, independent of frameworks
- Use value objects for validation (e.g., `TimeSlot` validates against fixed slots)
- Clear boundaries between bounded contexts (Movie, Session, Ticket, WatchHistory)

### 2. CQRS Pattern
Implemented CQRS using `@nestjs/cqrs` to:
- Separate read and write concerns
- Make handlers easily testable
- Support future scalability (e.g., event sourcing)

### 3. Repository Pattern with Interfaces
- Repository interfaces defined in domain layer
- Implementations in infrastructure layer
- Enables easy testing with mocks and database swapping

### 4. Value Objects for Validation
- `TimeSlot`: Enforces valid time slot enum
- `AgeRestriction`: Validates 0-18 range
- `SessionDate`: Prevents past dates
- `MovieName`: Validates length constraints

### 5. Role-Based Access Control
- JWT authentication with Passport
- Custom `RolesGuard` for role-based authorization
- `@Roles()` decorator for declarative access control

### 6. Authentication Approach

This project uses stateless JWT authentication. When a user logs in, the server generates a signed token containing the user's ID, username, and role. This token is then sent back to the client and must be included in subsequent requests. The server validates incoming tokens by verifying the signature and checking the expiration—no database lookup is required for authentication.

While this approach works well for a demonstration project like this one, we should need additional security measures for a production-ready application. For instance, implementing refresh tokens would allow for shorter-lived access tokens. Storing tokens or session identifiers in a database or Redis would enable features like "logout from all devices".

