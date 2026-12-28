# Boom Starter Template

Generic Next.js kickstart: Better Auth, Prisma 7 (Neon), shadcn/ui, TanStack Query, Vitest, and a user-scoped `BaseService` layer.

Fork this repo, rename the package, change the CSS tokens in `app/globals.css`, and add your domain.

## Stack

- Next.js 16 (App Router, Turbopack)
- React 19
- Prisma 7 + `@prisma/adapter-neon`
- Better Auth (email/password; Google if env is set)
- Tailwind CSS 4 + shadcn/ui (new-york)
- Vitest (unit) + Playwright (opt-in)

## Setup

```bash
pnpm install
cp .env.example .env
```

Fill in `DATABASE_URL`, `BETTER_AUTH_SECRET`, and `BETTER_AUTH_URL`. Then:

```bash
pnpm exec prisma migrate dev
pnpm run dev
```

## Scripts

| Script | Purpose |
|--------|---------|
| `pnpm dev` | Dev server |
| `pnpm lint` | ESLint (default after implementing a plan) |
| `pnpm test` | Unit tests |
| `pnpm db:migrate` | `prisma migrate dev` + generate |
| `pnpm check` | lint + build + unit tests (explicit only) |

## Security

If you cloned an older copy of this template, **rotate** any `DATABASE_URL` or `BETTER_AUTH_SECRET` that was ever committed. Use `.env` locally; only `.env.example` is tracked.

## Adding a feature

1. Prisma model in `prisma/schema/` → `pnpm exec prisma migrate dev`
2. Types + Zod in `types/<feature>/`
3. Service extending `BaseService`
4. Thin route with `withAuth` + `validateBody`
5. Colocated unit test under `app/services/__test__/`

See `CLAUDE.md` for architecture and how to add Company/multi-tenancy later.

## Business flows

E2E-oriented runbooks live in [`docs/business-flow/`](docs/business-flow/README.md): actors, pages, APIs, locators, and edges. Start there before writing Playwright. Add `03-…` files when the product grows ([template](docs/business-flow/99-adding-a-domain.md)).
