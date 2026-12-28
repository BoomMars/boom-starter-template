# Auth

Actor: visitor or returning user. Goal: a Better Auth session and `/dashboard`.

Suggested spec: `e2e/auth.spec.ts`

## Preconditions

- Email/password is always on (`emailAndPassword.enabled: true`). No email verification.
- Google is optional: both `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` must be set.
- `proxy.ts` requires a Better Auth session cookie on `/dashboard`. Missing cookie → `/login?callbackUrl=…` in dev/preview, `/?callbackUrl=…` in production.
- Signed-in visitors hitting `/` redirect to `/dashboard`.

## Pages and APIs

| Step | Route / API | Auth |
|------|-------------|------|
| Marketing | `GET /` | public; session → `/dashboard` |
| Sign in | `GET /login` | public |
| Register | `GET /register` | public |
| Sign in / sign up | Better Auth via `/api/auth/[...all]` | `authClient.signIn.email` / `signUp.email` |
| Sign out | `authClient.signOut()` from sidebar | session |

Register body: `{ name, email, password }` (password min 8). Login body: `{ email, password }` (min 8).

## Happy paths

### A. Register

1. Open `/` or `/register`.
2. Heading **Create account**. Fill `#name`, `#email`, `#password`. Submit **Create account**.
3. Success toast **Welcome. Your account is ready.** Navigate to `callbackUrl` or `/dashboard`.
4. Expect heading **Dashboard**.

### B. Sign in

1. `/login`. Heading **Sign in**.
2. Fill `#email`, `#password`. Submit **Sign in**.
3. Success → `callbackUrl` or `/dashboard`. Failure → sonner error (Better Auth message or **Sign in failed**).

### C. Sign out

1. Signed in on `/dashboard`.
2. Open the account menu in the sidebar footer (user name / email).
3. Click **Sign out**.
4. Lands on `/login`. Next visit to `/dashboard` is redirected (cookie gone).

### D. Cookie gate

1. Signed out, open `/dashboard`.
2. Dev/preview: URL `/login?callbackUrl=/dashboard`. Production: `/?callbackUrl=/dashboard`.
3. After sign-in, return to `/dashboard`.

## Locators

| Control | Locator |
|---------|---------|
| Home heading | `getByRole('heading', { name: 'A ready-to-fork Next.js app' })` |
| Home sign in | `getByRole('link', { name: 'Sign in' })` |
| Home register | `getByRole('link', { name: 'Create account' })` |
| Sign-in title | `getByRole('heading', { name: 'Sign in' })` |
| Register title | `getByRole('heading', { name: 'Create account' })` |
| Name | `#name` / `getByLabel('Name')` |
| Email | `#email` / `getByLabel('Email')` |
| Password | `#password` / `getByLabel('Password')` |
| Submit sign-in | `getByRole('button', { name: 'Sign in' })` (submitting: **Signing in…**) |
| Submit register | `getByRole('button', { name: 'Create account' })` (submitting: **Creating account…**) |
| Switch to register | `getByRole('link', { name: 'Create one' })` |
| Switch to sign-in | `getByRole('link', { name: 'Sign in' })` on `/register` |
| Brand home | `getByRole('link', { name: 'Boom Starter' })` on auth layout |
| Sign out | `getByRole('menuitem', { name: 'Sign out' })` |

## Edges

| Case | Expected |
|------|----------|
| Hit `/dashboard` with no cookie (dev) | Redirect `/login?callbackUrl=/dashboard` |
| Hit `/dashboard` with no cookie (production) | Redirect `/?callbackUrl=/dashboard` |
| Unsafe `callbackUrl` (`//evil` or absolute URL) | Ignored; land on `/dashboard` |
| Duplicate email on register | Better Auth error toast |
| Password shorter than 8 | Client Zod: **Password must be at least 8 characters** |
| Invalid email | Client Zod: **Enter a valid email** |
| Empty name on register | Client Zod: **Name is required** |
| Google env unset | No Google button (email/password only) |
| Google OAuth in default E2E | Do not complete the Google consent screen |

## Server states

- `User` row created on sign-up (`emailVerified` false — verification is off).
- Session: Better Auth, 7-day expiry.
- `proxy.ts` does not validate the session against the DB; dashboard layout still renders if a stale cookie is present. API `withAuth` is the real check.

## Suggested assertions

- Register: URL `/dashboard`, heading **Dashboard**, sidebar shows the user's name and email.
- Sign-in then sign-out: URL `/login`; `/dashboard` redirects again.
- `GET /api/user/me` with session → `{ id, name, email, image, emailVerified, createdAt, updatedAt }`.
- `GET /api/user/me` without session → 401 `{ error: "Unauthorized" }`.
