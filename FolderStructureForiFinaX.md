ifinax-api/
│
├── src/
│   │
│   ├── main.ts                          # App entry point, bootstrap
│   ├── app.module.ts                    # Root module
│   ├── app.config.ts                    # Global config (port, cors, etc.)
│   │
│   ├── config/                          # Environment & configuration
│   │   ├── database.config.ts           # DB connection config
│   │   ├── jwt.config.ts                # JWT secret, expiry
│   │   ├── aws.config.ts                # S3, SQS config
│   │   └── app.config.ts                # General app config
│   │
│   ├── common/                          # Shared across ALL modules
│   │   ├── decorators/
│   │   │   ├── current-user.decorator.ts   # @CurrentUser()
│   │   │   └── company.decorator.ts        # @CurrentCompany()
│   │   ├── guards/
│   │   │   ├── jwt-auth.guard.ts           # Protects routes with JWT
│   │   │   └── roles.guard.ts              # Role-based access
│   │   ├── filters/
│   │   │   └── http-exception.filter.ts    # Global error handler
│   │   ├── interceptors/
│   │   │   ├── rls.interceptor.ts          # Sets app.current_user_id for RLS
│   │   │   └── logging.interceptor.ts      # Request/response logging
│   │   ├── pipes/
│   │   │   └── validation.pipe.ts          # Global DTO validation
│   │   ├── dto/
│   │   │   └── pagination.dto.ts           # Shared pagination DTO
│   │   └── types/
│   │       └── express.d.ts                # Extend Express Request type
│   │
│   ├── prisma/                          # Database ORM layer
│   │   ├── prisma.module.ts
│   │   └── prisma.service.ts            # PrismaClient wrapper
│   │
│   ├── auth/                            # Authentication
│   │   ├── auth.module.ts
│   │   ├── auth.controller.ts           # POST /auth/login, /register, /refresh
│   │   ├── auth.service.ts              # Login logic, token generation
│   │   ├── jwt.strategy.ts              # Passport JWT strategy
│   │   ├── dto/
│   │   │   ├── login.dto.ts
│   │   │   └── register.dto.ts
│   │   └── types/
│   │       └── jwt-payload.type.ts      # { sub, email, company_ids }
│   │
│   ├── users/                           # User profiles
│   │   ├── users.module.ts
│   │   ├── users.controller.ts          # GET/PATCH /users/me
│   │   ├── users.service.ts
│   │   └── dto/
│   │       └── update-profile.dto.ts
│   │
│   ├── companies/                       # Multi-tenant company management
│   │   ├── companies.module.ts
│   │   ├── companies.controller.ts      # CRUD /companies
│   │   ├── companies.service.ts
│   │   ├── memberships.controller.ts    # /companies/:id/members
│   │   ├── memberships.service.ts
│   │   └── dto/
│   │       ├── create-company.dto.ts
│   │       └── invite-member.dto.ts
│   │
│   ├── stock/                           # Inventory & catalog
│   │   │
│   │   ├── products/
│   │   │   ├── products.module.ts
│   │   │   ├── products.controller.ts   # CRUD /stock/products
│   │   │   ├── products.service.ts
│   │   │   └── dto/
│   │   │       ├── create-product.dto.ts
│   │   │       └── update-product.dto.ts
│   │   │
│   │   ├── categories/
│   │   │   ├── categories.module.ts
│   │   │   ├── categories.controller.ts
│   │   │   └── categories.service.ts
│   │   │
│   │   ├── orders/
│   │   │   ├── orders.module.ts
│   │   │   ├── orders.controller.ts     # POST /stock/orders, GET, PATCH status
│   │   │   ├── orders.service.ts        # place-order logic (transaction)
│   │   │   └── dto/
│   │   │       ├── create-order.dto.ts
│   │   │       └── update-order-status.dto.ts
│   │   │
│   │   └── deliveries/
│   │       ├── deliveries.module.ts
│   │       ├── deliveries.controller.ts
│   │       ├── deliveries.service.ts
│   │       └── dto/
│   │           └── update-delivery.dto.ts
│   │
│   ├── finance/                         # Payments & accounting
│   │   │
│   │   ├── accounts/
│   │   │   ├── accounts.module.ts
│   │   │   ├── accounts.controller.ts
│   │   │   └── accounts.service.ts
│   │   │
│   │   ├── payments/
│   │   │   ├── payments.module.ts
│   │   │   ├── payments.controller.ts   # POST /finance/payments
│   │   │   ├── payments.service.ts      # Record payment, update balance
│   │   │   └── dto/
│   │   │       └── create-payment.dto.ts
│   │   │
│   │   ├── withdrawals/
│   │   │   ├── withdrawals.module.ts
│   │   │   ├── withdrawals.controller.ts
│   │   │   └── withdrawals.service.ts
│   │   │
│   │   └── investor-pnl/
│   │       ├── investor-pnl.module.ts
│   │       ├── investor-pnl.controller.ts  # GET /finance/pnl/:company_id
│   │       └── investor-pnl.service.ts     # P&L calculation queries
│   │
│   ├── sync/                            # PowerSync write handler
│   │   ├── sync.module.ts
│   │   ├── sync.controller.ts           # POST /sync/upload (from Flutter offline)
│   │   └── sync.service.ts              # Routes CRUD ops to correct services
│   │
│   ├── storage/                         # AWS S3 file uploads
│   │   ├── storage.module.ts
│   │   ├── storage.controller.ts        # POST /storage/upload
│   │   └── storage.service.ts           # S3 put/get/delete
│   │
│   └── notifications/                   # Push & in-app notifications
│       ├── notifications.module.ts
│       ├── notifications.service.ts     # Send via SQS or FCM
│       └── notifications.gateway.ts     # WebSocket gateway (real-time)
│
├── prisma/
│   ├── schema.prisma                    # Your full DB schema in Prisma format
│   └── migrations/                      # Auto-generated migration files
│
├── test/
│   ├── auth.e2e-spec.ts
│   └── orders.e2e-spec.ts
│
├── .env                                 # Local environment variables
├── .env.example                         # Template (commit this, not .env)
├── docker-compose.yaml                  # Local dev: postgres + redis
├── Dockerfile                           # Production Docker image
├── nest-cli.json
├── tsconfig.json
└── package.json