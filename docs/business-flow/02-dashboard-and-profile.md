# Dashboard and profile

Actor: signed-in user. Goal: land on the shell and read the example profile API.

Suggested spec: `e2e/dashboard.spec.ts`

## Preconditions

- Better Auth session cookie. Use the auth fixture from [01-auth.md](01-auth.md).
- `UserService.getMe` requires the user row to still exist.

## Pages and APIs

| Step | Route / API | Auth |
|------|-------------|------|
| Home | `GET /dashboard` | cookie gate |
| Settings | `GET /dashboard/settings` | cookie gate; client `fetch('/api/user/me')` |
| Profile | `GET /api/user/me` | `withAuth` |
| Update profile | `PATCH /api/user/me` | `withAuth`; `{ name?, image? }` at least one |

`UpdateUserProfileSchema`: `name` trim, min 1, max 100; `image` URL or null. Settings UI is **read-only** today — PATCH is the example API for the next feature.

## Happy path

1. Open `/dashboard`. Heading **Dashboard**. Cards **What is already wired** and **Next step**.
2. Sidebar **App**: **Dashboard** (active), **Settings**.
3. Sidebar footer shows `session.user.name` and `session.user.email`.
4. Open **Settings**. Heading **Settings**. Card **Profile** loads name and email from `GET /api/user/me`.
5. Breadcrumb: Dashboard → Settings.

## Locators

| Control | Locator |
|---------|---------|
| Dashboard heading | `getByRole('heading', { name: 'Dashboard' })` |
| Settings heading | `getByRole('heading', { name: 'Settings' })` |
| Sidebar dashboard | `getByRole('link', { name: 'Dashboard' })` |
| Sidebar settings | `getByRole('link', { name: 'Settings' })` |
| Profile card | `getByRole('heading', { name: 'Profile' })` |
| Wired card | `getByRole('heading', { name: 'What is already wired' })` |
| Next-step card | `getByRole('heading', { name: 'Next step' })` |
| Account menu | Sidebar footer button with the user name |

## Edges

| Case | Expected |
|------|----------|
| Settings with expired session | `GET /api/user/me` 401 → page text **Could not load profile** |
| `PATCH` empty body | 400 **Provide at least one field to update** |
| `PATCH` `{ name: "  Ada  " }` | Stored name **Ada** (trim) |
| `PATCH` `{ image: "not-a-url" }` | 400 **Image must be a valid URL** |
| `GET /api/user/me` after user row deleted | 404 **User not found** |
| Sidebar **Settings** while on `/dashboard/settings` | `isActive` on that item |

## Server states

- Profile DTO: `{ id, name, email, image, emailVerified, createdAt, updatedAt }` (ISO dates).
- `UserService.updateMe` calls `getMe` first (404 if missing), then `prisma.user.update`.
- Settings does not call PATCH. Cover PATCH in an API or unit test (`app/services/__test__/UserService.test.ts`).

## Suggested assertions

- Dashboard URL `/dashboard`, heading **Dashboard**, two cards visible.
- Settings URL `/dashboard/settings`, profile name/email match the registered user.
- Unit: `UserService` get / 404 / trimmed update (already in `__test__/UserService.test.ts`).
