# Nest API Sample made by MSAYEDQ msayedq.dev 

<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

<p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter with a **full Todo API sample** including authentication, SQLite, Prisma ORM, and NestJS best practices.

---

## Todo App — Full Architecture & API

A production-ready Todo API with JWT authentication, SQLite + Prisma ORM, and NestJS features: **Guards**, **Pipes**, **Filters**, **Interceptors**, **Decorators**, **Validation**.

### Tech Stack


| Layer      | Technology                         |
| ------------ | ------------------------------------ |
| Database   | SQLite                             |
| ORM        | Prisma                             |
| Auth       | JWT (Passport)                     |
| Validation | class-validator, class-transformer |
| Config     | @nestjs/config                     |

### Folder Structure

```
src/
├── main.ts                           # Bootstrap, ValidationPipe, global filter/interceptor
├── app.module.ts                     # Root module
│
├── common/                           # Shared across ALL modules
│   ├── decorators/
│   │   ├── current-user.decorator.ts # @CurrentUser() — extract user from JWT
│   │   └── public.decorator.ts       # @Public() — skip JWT guard
│   ├── guards/
│   │   └── jwt-auth.guard.ts        # Protects routes with JWT
│   ├── filters/
│   │   └── http-exception.filter.ts  # Global error handler
│   ├── interceptors/
│   │   └── logging.interceptor.ts    # Request/response logging
│   ├── dto/
│   │   └── pagination.dto.ts        # Shared pagination (page, limit)
│   └── pipes/                        # ValidationPipe in main.ts
│
├── prisma/                           # Database layer
│   ├── prisma.module.ts
│   ├── prisma.service.ts             # PrismaClient wrapper
│   └── (schema in prisma/schema.prisma)
│
├── auth/                             # Authentication
│   ├── auth.module.ts
│   ├── auth.controller.ts            # POST /auth/register, /auth/login
│   ├── auth.service.ts               # Register, login, validateUser
│   ├── jwt.strategy.ts               # Passport JWT strategy
│   └── dto/
│       ├── register.dto.ts
│       └── login.dto.ts
│
└── todos/                            # Todo feature module
    ├── todos.module.ts
    ├── todos.controller.ts           # CRUD /todos (JWT protected)
    ├── todos.service.ts              # Business logic
    └── dto/
        ├── create-todo.dto.ts
        ├── update-todo.dto.ts
        └── todo-query.dto.ts         # Filter, pagination
```

### Setup

```bash
# 1. Install dependencies
npm install

# 2. Install dependencies (already in package.json)
npm install
# If peer dependency conflicts: npm install --legacy-peer-deps

# 3. Copy env, generate Prisma client, run migration
cp .env.example .env
npm run prisma:generate
npm run prisma:migrate

# 4. Run
npm run start:dev
```

### Environment (.env)

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_EXPIRES_IN="7d"
```

---

### Authentication API


| Method | Endpoint         | Auth   | Description        |
| -------- | ------------------ | -------- | -------------------- |
| `POST` | `/auth/register` | Public | Register new user  |
| `POST` | `/auth/login`    | Public | Login, returns JWT |

**Register** — `POST /auth/register`

```json
// Request
{
  "email": "user@example.com",
  "password": "secret123",
  "name": "John Doe"
}

// Response 201
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2025-03-01T12:00:00.000Z"
  },
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Login** — `POST /auth/login`

```json
// Request
{
  "email": "user@example.com",
  "password": "secret123"
}

// Response 200
{
  "user": { "id": "uuid", "email": "user@example.com", "name": "John Doe", "createdAt": "..." },
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Protected routes** — Include header: `Authorization: Bearer <access_token>`

---

### Todos API (JWT Required)


| Method   | Endpoint     | Description                  |
| ---------- | -------------- | ------------------------------ |
| `GET`    | `/todos`     | List todos (`?completed=true |
| `GET`    | `/todos/:id` | Get one todo                 |
| `POST`   | `/todos`     | Create todo                  |
| `PATCH`  | `/todos/:id` | Update todo (partial)        |
| `DELETE` | `/todos/:id` | Delete todo                  |

**Create Todo** — `POST /todos` (with `Authorization: Bearer <token>`)

```json
// Request
{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "completed": false
}

// Response 201
{
  "id": "uuid",
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "completed": false,
  "userId": "user-uuid",
  "createdAt": "2025-03-01T12:00:00.000Z",
  "updatedAt": "2025-03-01T12:00:00.000Z"
}
```

**List Todos** — `GET /todos?completed=false&page=1&limit=10`

```json
// Response 200
{
  "data": [
    {
      "id": "uuid",
      "title": "Buy groceries",
      "description": "Milk, eggs, bread",
      "completed": false,
      "userId": "user-uuid",
      "createdAt": "...",
      "updatedAt": "..."
    }
  ],
  "meta": {
    "total": 42,
    "page": 1,
    "limit": 10,
    "totalPages": 5
  }
}
```

**Update Todo** — `PATCH /todos/:id`

```json
// Request (partial)
{
  "completed": true,
  "title": "Updated title"
}
```

---

### Prisma Schema (SQLite)

```prisma
model User {
  id        String   @id @default(uuid())
  email     String   @unique
  password  String
  name      String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  todos     Todo[]
}

model Todo {
  id          String   @id @default(uuid())
  title       String
  description String?
  completed   Boolean  @default(false)
  userId      String
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

---

### NestJS Features Used


| Feature          | Usage                                                      |
| ------------------ | ------------------------------------------------------------ |
| **Guards**       | `JwtAuthGuard` — protects routes; `@Public()` skips guard |
| **Pipes**        | `ValidationPipe` — DTO validation (whitelist, transform)  |
| **Filters**      | `AllExceptionsFilter` — global error handling             |
| **Interceptors** | `LoggingInterceptor` — request/response logging           |
| **Decorators**   | `@CurrentUser()`, `@Public()`                              |
| **Modules**      | `PrismaModule` (global), `AuthModule`, `TodosModule`       |
| **Config**       | `ConfigModule` — env vars (JWT_SECRET, DATABASE_URL)      |

---

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).


# request structure:


Request
↓
Middleware
↓
Guards
↓
Interceptors (before)
↓
Controller
↓
Interceptors (after)
↓
Response


[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest
