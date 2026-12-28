# Boom Starter business flows

E2E-oriented journeys for Playwright. This folder is the product runbook: pages, APIs, states, English UI copy, and edges.

The starter has **no product domain yet**. Numbered files below describe the kickstart as it works today. When you fork, add `03-…` journeys the same way — see [99-adding-a-domain.md](99-adding-a-domain.md). Shared facts live here and in [00-conventions.md](00-conventions.md); do not copy them into every journey.

**Language:** English prose. Locators use **English UI copy** (the template is English).

**Do not invent selectors.** There are no `data-testid` or `data-tour` attributes. Use roles, labels, and stable ids from source.

**No team roles.** Every record belongs to the signed-in user. There is no Company, invitation, or RBAC. Playwright logs in as a normal user.

## Actors

| Actor | How they authenticate | Where they work | E2E |
|-------|----------------------|-----------------|-----|
| Visitor | None | `/` marketing home | Smoke |
| User | Better Auth session cookie (email/password; Google if env is set) | `/login`, `/register` → `/dashboard/*` | In scope |

## System map

```mermaid
flowchart LR
  home["/"] --> login["/login"]
  home --> register["/register"]
  login --> dash["/dashboard"]
  register --> dash
  dash --> settings["/dashboard/settings"]
```

```mermaid
stateDiagram-v2
  [*] --> signedOut
  signedOut --> signedIn: register or sign in
  signedIn --> dashboard: session cookie
  dashboard --> settings: sidebar
  signedIn --> signedOut: sign out
```

Session: Better Auth, 7-day expiry, refreshes every 24 hours while the user is active.

## Journey index

| File | Journey | Suggested spec |
|------|---------|----------------|
| [00-conventions.md](00-conventions.md) | Cookies, auth wrappers, locators | (shared fixture) |
| [01-auth.md](01-auth.md) | Register, sign in, sign out, cookie gate | `e2e/auth.spec.ts` |
| [02-dashboard-and-profile.md](02-dashboard-and-profile.md) | Dashboard shell, settings, `/api/user/me` | `e2e/dashboard.spec.ts` |
| [99-adding-a-domain.md](99-adding-a-domain.md) | How to add the next numbered journey after a fork | — |

## Pages

| Route | File | Actor |
|-------|------|-------|
| `/` | `app/page.tsx` | Visitor — smoke; signed-in users redirect to `/dashboard` |
| `/login` | `app/(auth)/login/page.tsx` | User |
| `/register` | `app/(auth)/register/page.tsx` | User |
| `/dashboard` | `app/dashboard/page.tsx` | User |
| `/dashboard/settings` | `app/dashboard/settings/page.tsx` | User |

`proxy.ts` gates `/dashboard/*`: no Better Auth session cookie → `/login?callbackUrl=…` in dev/preview, `/?callbackUrl=…` in production.

## API catalog

Success body is the DTO itself (`apiSuccess`). Errors: `{ error: string, code?: string }`.

Auth wrapper: `withAuth` (logged in; handler receives `userId`).

| Method | Path | Auth |
|--------|------|------|
| ALL | `/api/auth/[...all]` | Better Auth handler |
| GET | `/api/user/me` | `withAuth` |
| PATCH | `/api/user/me` | `withAuth`; body `{ name?, image? }` (at least one) |

## How to turn this into Playwright

1. Point `DATABASE_URL` at a non-production database. Run `pnpm exec prisma migrate dev`.
2. Auth fixture: `/register` (or `/login` after first user). Save `storageState` for dashboard specs.
3. Prefer `getByRole('button'|'link'|'heading', { name })` and `getByLabel`. English is the default.
4. `callbackUrl` must be a same-origin relative path (`/`…, not `//`).
5. Marketing `/` is a shallow smoke (heading + CTAs), not a product flow.
6. There is no seed-dev login yet. Add one in your product if E2E needs a fixed account.
