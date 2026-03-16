# Multi-Tenant E-Commerce Marketplace

A production-ready, multi-vendor e-commerce marketplace built with **NestJS**, **Next.js**, **PostgreSQL**, **Redis**, and **Stripe Connect**. Multiple tenants (vendors) can create storefronts, list products, manage inventory, and receive automated payouts — while customers browse and purchase from multiple vendors in a single checkout.

## Key Features

- **Multi-Tenant Architecture** — PostgreSQL Row-Level Security (RLS) enforces strict data isolation at the database level
- **Split Payments** — Stripe Connect with Separate Charges & Transfers enables multi-vendor checkout with automated commission splitting
- **SSR Storefront** — Next.js Server Components deliver a 98+ Lighthouse SEO score with fully rendered product pages
- **Role-Based Access Control** — Platform Admin, Vendor Admin, and Customer roles with JWT authentication and refresh token rotation
- **Event-Driven Architecture** — NestJS EventEmitter decouples modules (payments, orders, inventory, notifications)
- **Redis Caching** — Cache-aside pattern with tenant-scoped keys for product listings and category trees
- **S3 Media Storage** — Presigned URL uploads for product images (MinIO locally, AWS S3 in production)
- **Containerized Infrastructure** — Docker Compose for local dev with PostgreSQL, Redis, and MinIO

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | NestJS, Prisma, PostgreSQL 16, Redis 7 |
| Frontend | Next.js 14 (App Router), React, Tailwind CSS |
| Payments | Stripe Connect API |
| Storage | AWS S3 / MinIO |
| Monorepo | Turborepo, pnpm workspaces |
| Infrastructure | Docker Compose |

## Architecture

```
┌──────────────────────────────────────────────┐
│              Next.js Frontend                 │
│    SSR Storefront  │  CSR Dashboards         │
│    TanStack Query  │  Auth/Cart Context      │
└────────────────────┬─────────────────────────┘
                     │
┌────────────────────▼─────────────────────────┐
│              NestJS API                       │
│  TenantMiddleware → Guards → Controllers     │
│  Services → Repositories → PrismaTenantSvc   │
└──┬──────────┬──────────┬──────────┬──────────┘
   │          │          │          │
   ▼          ▼          ▼          ▼
PostgreSQL   Redis    S3/MinIO   Stripe
 (RLS)      (Cache)   (Media)   (Payments)
```

## Project Structure

```
multi-tenant-marketplace/
├── apps/
│   ├── api/                    # NestJS backend
│   │   ├── prisma/             # Schema, migrations, seed
│   │   └── src/
│   │       ├── common/         # Guards, middleware, decorators, filters
│   │       ├── database/       # PrismaService, PrismaTenantService
│   │       ├── modules/
│   │       │   ├── auth/       # JWT + Passport, register/login/refresh
│   │       │   ├── tenants/    # Tenant CRUD, resolution
│   │       │   ├── users/      # User CRUD, profiles
│   │       │   ├── products/   # Products + variants
│   │       │   ├── categories/ # Nested category tree
│   │       │   ├── inventory/  # Stock tracking, reservations
│   │       │   ├── cart/       # Redis-backed cart
│   │       │   ├── orders/     # Order creation, state machine
│   │       │   ├── payments/   # Stripe Connect, webhooks
│   │       │   ├── media/      # S3 uploads, presigned URLs
│   │       │   └── notifications/
│   │       └── health/
│   └── web/                    # Next.js frontend
│       └── src/
│           ├── app/
│           │   ├── (storefront)/  # SSR: products, categories, search
│           │   ├── (auth)/        # Login, register
│           │   ├── (customer)/    # Orders, profile
│           │   ├── vendor/        # Dashboard, product management
│           │   └── admin/         # Platform administration
│           ├── components/        # UI, layout, feature components
│           ├── lib/               # API client, utilities
│           ├── hooks/             # Custom React hooks
│           └── providers/         # Auth, Cart, Query providers
├── packages/
│   ├── shared-types/           # TypeScript interfaces shared across apps
│   ├── eslint-config/          # Shared ESLint configurations
│   └── tsconfig/               # Shared TypeScript configurations
├── docker-compose.yml
├── turbo.json
└── pnpm-workspace.yaml
```

## Prerequisites

- **Node.js** >= 20.0.0
- **pnpm** >= 10.x
- **Docker** & **Docker Compose**
- **Stripe CLI** (for webhook testing)

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/<your-username>/multi-tenant-marketplace.git
cd multi-tenant-marketplace
pnpm install
```

### 2. Set up environment variables

```bash
cp .env.example .env
```

Edit `.env` with your values. For local development, the defaults work with Docker Compose:

| Variable | Default | Description |
|----------|---------|-------------|
| `DATABASE_URL` | `postgresql://marketplace:marketplace@localhost:5432/marketplace` | PostgreSQL connection string |
| `REDIS_HOST` | `localhost` | Redis host |
| `JWT_ACCESS_SECRET` | — | Secret for signing access tokens |
| `JWT_REFRESH_SECRET` | — | Secret for signing refresh tokens |
| `STRIPE_SECRET_KEY` | `sk_test_...` | Stripe test mode secret key |
| `STRIPE_WEBHOOK_SECRET` | `whsec_...` | Stripe webhook signing secret |
| `S3_ENDPOINT` | `http://localhost:9000` | MinIO/S3 endpoint |

### 3. Start infrastructure

```bash
docker compose up -d
```

This starts:
- **PostgreSQL 16** on port 5432
- **Redis 7** on port 6379
- **MinIO** (S3-compatible) on ports 9000 (API) and 9001 (console)

### 4. Run database migrations

```bash
pnpm db:migrate
```

This applies all Prisma migrations including RLS policies.

### 5. (Optional) Seed the database

```bash
pnpm db:seed
```

### 6. Start development servers

```bash
pnpm dev
```

This starts:
- **API** at `http://localhost:3001` (Swagger docs at `http://localhost:3001/api/docs`)
- **Web** at `http://localhost:3000`

### 7. (Optional) Test Stripe webhooks locally

```bash
stripe listen --forward-to localhost:3001/api/v1/payments/webhook
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start all apps in development mode |
| `pnpm build` | Build all apps and packages |
| `pnpm lint` | Lint all apps and packages |
| `pnpm test` | Run tests across all apps |
| `pnpm format` | Format code with Prettier |
| `pnpm db:migrate` | Run Prisma migrations |
| `pnpm db:generate` | Regenerate Prisma client |
| `pnpm db:seed` | Seed the database |
| `pnpm db:studio` | Open Prisma Studio (database GUI) |

## Multi-Tenancy

Every request includes a tenant context via `X-Tenant-ID` header or subdomain. The system enforces isolation at three layers:

1. **Middleware** — Resolves and validates the tenant
2. **Guard** — Verifies the authenticated user belongs to the tenant
3. **Database (RLS)** — PostgreSQL automatically filters all queries by tenant

```sql
-- Example: even a SELECT * only returns the current tenant's data
SET app.current_tenant = 'tenant-uuid';
SELECT * FROM products;  -- Only returns products for tenant-uuid
```

## Payment Flow

1. Customer adds items from multiple vendors to cart
2. Checkout creates a single Stripe PaymentIntent for the total
3. Customer pays once via Stripe Elements
4. Stripe webhook confirms payment
5. System creates Transfers to each vendor (minus platform commission)
6. Order confirmed, inventory deducted, confirmation email sent

## API Documentation

Swagger/OpenAPI documentation is available at `/api/docs` when running in development mode.

### Key Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/auth/register` | Register a new user |
| POST | `/api/v1/auth/login` | Login and receive tokens |
| POST | `/api/v1/auth/refresh` | Refresh access token |
| GET | `/api/v1/products` | List products (paginated, filterable) |
| POST | `/api/v1/orders` | Create order from cart |
| GET | `/api/v1/health` | Health check |

## Testing

```bash
# Unit tests
pnpm test

# Integration tests (requires running PostgreSQL)
pnpm --filter api test:integration

# E2E tests
pnpm --filter api test:e2e
pnpm --filter web test:e2e
```

### RLS Isolation Test

A dedicated integration test verifies tenant isolation by creating two tenants and confirming data from one is invisible to the other.

## Deployment

### Docker (Production)

Multi-stage Dockerfiles are provided for both apps:

```bash
# Build production images
docker build -f apps/api/Dockerfile -t marketplace-api .
docker build -f apps/web/Dockerfile -t marketplace-web .
```

### Environment

For production, replace local services with managed equivalents:
- **PostgreSQL** → AWS RDS / Cloud SQL
- **Redis** → AWS ElastiCache / Upstash
- **MinIO** → AWS S3 + CloudFront CDN
- **Stripe** → Switch from test to live mode keys

## Design Patterns

| Pattern | Usage |
|---------|-------|
| **Repository** | Decouples services from Prisma — all DB access through repository classes |
| **Strategy** | Order state machine transitions, notification channel selection |
| **Observer** | EventEmitter for cross-module reactions (payment → order + inventory + email) |
| **Factory** | OrderFactory splits cart items by vendor into sub-orders |

## License

MIT
