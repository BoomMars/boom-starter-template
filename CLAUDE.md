---
description:
alwaysApply: true
---

# CLAUDE.md

Guidance for agents working in this starter template.

## Project Overview

Boom Starter is a generic Next.js 16 kickstart: Prisma 7 (Neon PostgreSQL), Better Auth, shadcn/ui, TanStack Query, and a user-scoped service layer. Fork it, rebrand the tokens, and add your domain.

## Commands

```bash
pnpm run dev          # Start dev server (Turbopack)
pnpm run build        # prisma generate + next build
pnpm run lint         # ESLint check
pnpm run lint:fix     # ESLint auto-fix
pnpm run test         # Unit tests (mocked Prisma; no TEST_DATABASE_URL required)
pnpm run test:coverage
pnpm run test:e2e     # Playwright (opt-in)

# Database
# After any .prisma change: pnpm exec prisma migrate dev (do not hand-write migration.sql)
pnpm db:migrate
pnpm exec prisma generate --schema=./prisma/schema
```

After implementing a plan, run **`pnpm run lint` only**. Do not run `pnpm check`, build, or full tests unless the user asks.

## Architecture

### Request Flow

```
API Route → withAuth(userId) → Service (extends BaseService) → Prisma → Neon DB
```

### API Route Pattern

```typescript
const userService = new UserService(getPrisma());

export async function PATCH(request: NextRequest) {
  return withAuth(request, async (userId) => {
    const body = await validateBody(request, UpdateUserProfileSchema);
    return apiSuccess(await userService.updateMe(userId, body));
  });
}
```

**Auth wrappers** (`app/utils/api/api-helper.ts`):

- `withAuth` — logged in; handler receives `userId`
- Resources are scoped to the signed-in user (`ensureOwnership` → 404 on mismatch)

### Key Files

- `app/utils/api/api-helper.ts` — `getPrisma()`, `withAuth`, `apiError`, `apiSuccess`
- `app/utils/api/validation.ts` — `validateBody`, `validateQuery`
- `app/services/BaseService.ts` — base class for all services
- `app/services/service-utils.ts` — pure helpers (test without Prisma)
- `proxy.ts` — cookie gate for `/dashboard`
- `types/shared/api.types.ts` — `ApiError`, `AuthOnlyResult`

### Type Organization

```
types/
  shared/        — api.types.ts
  [feature]/     — feature.types.ts + feature.schemas.ts (Zod)
```

Always put Zod schemas in a `.schemas.ts` file alongside `.types.ts`.

### Database

- After editing any `.prisma` file, run `pnpm exec prisma migrate dev`
- Prisma 7 with Neon adapter (`PrismaNeon({ connectionString })`) in `api-helper.ts` and `auth.ts`
- Schema lives at `prisma/schema/`
- Always import from `@/generated/prisma` (not `@prisma/client`)
- Convert Prisma `Decimal` with `this.toNumber()` before returning from services

### Design system

Semantic tokens live in `app/globals.css` (`:root` / `.dark` + `@theme inline`).
Components use `bg-background`, `text-primary`, `text-success`, sidebar, and chart tokens.
**Rebrand a product by changing those CSS variables only** — do not hard-code brand colors in components.

### S3 / Sentry (optional)

- `@aws-sdk/client-s3` is installed. Add a storage helper when you need object storage.
- Sentry inits only when `SENTRY_DSN` (or `NEXT_PUBLIC_SENTRY_DSN` on the client) is set.

## Coding Rules

- **No `any` types** — `@typescript-eslint/no-explicit-any` is enforced
- Always import Prisma from `@/generated/prisma`
- New services must extend `BaseService`
- Use `validateBody` + Zod schemas instead of manual validation
- Throw `ApiError` (not generic `Error`) from services — it carries an HTTP status code
- Never return raw Prisma `Decimal` values; convert with `this.toNumber()`

## Adding Company / multi-tenancy later

This starter is **user-scoped**. When a product needs Company + roles (tiger-manager-pro / boobooth):

1. Prisma: add `Company`, `User.companyId`, `User.role`, optional `Invitation`. Hang domain models off `companyId`.
2. `AuthResult`: `{ userId, companyId, role }` instead of userId-only.
3. `withAuth`: require an approved company and inject that result.
4. `BaseService`: add `ensureCompanyOwnership(entityCompanyId, requestCompanyId, name)` (404 on mismatch).
5. Copy the company-status / onboarding flow from tiger-manager-pro if users can exist without a company.

Do not add Company until the product actually needs it.

## Business flows

Product journeys for agents and Playwright live in `docs/business-flow/`:

- [README.md](docs/business-flow/README.md) — actors, system map, pages, API catalog
- [00-conventions.md](docs/business-flow/00-conventions.md) — cookies, wrappers, locators
- [01-auth.md](docs/business-flow/01-auth.md) / [02-dashboard-and-profile.md](docs/business-flow/02-dashboard-and-profile.md) — current starter paths
- [99-adding-a-domain.md](docs/business-flow/99-adding-a-domain.md) — how to add `03-…` after a fork

Do not invent selectors. Prefer roles, labels, and ids from source. Keep shared facts in `00-conventions.md`.

## Tests

- Unit tests are colocated: `app/services/__test__/*.test.ts`
- Prisma is mocked via `__tests__/helpers/prisma.ts` (`vitest-mock-extended`)
- Integration tests against a real DB are not wired yet. To add them, copy tiger-manager-pro’s vitest `integration` project, require `TEST_DATABASE_URL`, and replace `scripts/test/integration-stub.mjs`.
