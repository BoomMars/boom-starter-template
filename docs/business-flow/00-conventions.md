# Conventions for E2E

Shared facts. Journey files assume this document.

Suggested future helper: `e2e/auth.setup.ts` (storage state).

## Accounts

The starter does **not** ship a seed script. Playwright creates a user through `/register` (name, email, password min 8) or signs in an existing one on `/login`.

Email/password is always enabled. Google OAuth appears only when both `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` are set. Do not complete the Google consent screen in default E2E.

## Cookies

| Name | Who | Path / notes |
|------|-----|----------------|
| `better-auth.session_token` | User | Also `__Secure-better-auth.session_token` on HTTPS. `proxy.ts` only checks presence. |

Session: 7 days (`expiresIn`). Cookie refresh window: 1 day (`updateAge`).

## Auth wrappers

| Wrapper | Requirement | Typical 4xx |
|---------|-------------|-------------|
| `withAuth` | Logged-in user | 401 `Unauthorized` |

Resources are **user-scoped**. `ensureOwnership` / `assertOwnership` return **404** (not 403) on id mismatch so callers cannot enumerate other users' rows.

There is no `withAuthOnly` vs company gate. Adding Company later is documented in `CLAUDE.md`.

## Response shape

- Success: JSON body = DTO (no `{ data }` wrapper).
- Error: `{ error: string, code?: string }`.
- Validation failures from `validateBody` / `validateQuery`: 400 with the first Zod message.

### Error messages (assert when present)

| HTTP | When |
|------|------|
| 401 | Missing session on `withAuth` |
| 400 | Invalid JSON, Zod failure (`Name is required`, `Image must be a valid URL`, `Provide at least one field to update`) |
| 404 | `User not found` or ownership mismatch (`{entity} not found`) |
| 500 | Unexpected errors wrapped by `executeWithErrorHandling` / `withAuth` |

## Prisma models (auth only)

From `prisma/schema/auth.prisma`.

| Model | Notes |
|-------|--------|
| `User` | Better Auth identity. Hang domain relations here as the product grows. |
| `Session` | Better Auth session |
| `Account` | Email/password or OAuth account |
| `Verification` | Better Auth verification tokens |

No domain enums yet.

## Timers

| Timer | Default | Where |
|-------|---------|-------|
| Session cookie | 7 days | Better Auth |
| Session update | 1 day | Better Auth `updateAge` |

## Locator rules

English UI copy.

| Prefer | Example |
|--------|---------|
| `getByRole('button', { name: '…' })` | **Sign in**, **Create account**, **Sign out** |
| `getByRole('link', { name: '…' })` | Sidebar **Dashboard**, **Settings**; home **Sign in** |
| `getByRole('heading', { name: '…' })` | **Dashboard**, **Settings**, **Sign in**, **Create account** |
| `getByLabel('…')` | **Email**, **Password**, **Name** |
| `#id` | `#email`, `#password`, `#name` |
| `getByRole('alert')` | Not used on auth forms; field errors are `text-destructive` paragraphs |

Form field errors render as `<p className="text-xs text-destructive">`. Toasts (sonner) show Better Auth failures.

## Callback URLs

Client and proxy only accept relative paths that start with `/` and do not start with `//`. Anything else falls back to `/dashboard`.
