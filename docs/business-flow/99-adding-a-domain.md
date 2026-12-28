# Adding a domain journey

When this template becomes a product, add numbered files the same way BooBooth `docs/business-flow` does: one journey per file, E2E-oriented, no invented selectors.

## Checklist

1. **Code first.** Prisma model, `*Service` extending `BaseService`, route with `withAuth` + Zod, UI page, unit tests.
2. **New file** `docs/business-flow/03-<slug>.md` (then 04, 05, …). Keep `00` / `01` / `02` as the shared auth shell.
3. **Index it** in [README.md](README.md): journey table, pages table, API catalog, system map.
4. **Conventions.** Put cookies, enums, timers, and error codes in [00-conventions.md](00-conventions.md) once. Journey files link there instead of repeating them.
5. **Suggested spec** path (`e2e/<slug>.spec.ts`) even if the spec does not exist yet.

## File template

Copy this into `03-<slug>.md`:

```markdown
# <Journey name>

Actor: signed-in user. Goal: <one sentence>.

Suggested spec: `e2e/<slug>.spec.ts`

## Preconditions

- Session from [01-auth.md](01-auth.md).
- <fixtures / seed / flags>

## Pages and APIs

| Step | Route / API | Auth |
|------|-------------|------|
| List | `GET /dashboard/<resource>` `GET /api/<resource>` | `withAuth` |
| Create | `POST /api/<resource>` | `withAuth` |

## Happy path

1. Open `/dashboard/<resource>`. Heading **…**.
2. …

## Locators

| Control | Locator |
|---------|---------|
| Page | `getByRole('heading', { name: '…' })` |
| Save | `getByRole('button', { name: 'Save' })` |

## Edges

| Case | Expected |
|------|----------|
| Other user's id | 404 `{entity} not found` |
| Invalid body | 400 first Zod message |

## Server states

- <status enum / side effects>

## Suggested assertions

- …
```

## Rules that stay true unless you change tenancy

- Every row belongs to one `userId`. Ownership mismatch is **404**.
- Success JSON is the DTO (`apiSuccess`). Errors are `{ error, code? }`.
- `proxy.ts` only gates `/dashboard`. Add prefixes there if you add `/admin` or `/onboarding`.
- English locators until the product localizes.

## If you add Company

Follow `CLAUDE.md` (Company, `withAuth({ userId, companyId, role })`, `ensureCompanyOwnership`). Then:

- Add an onboarding journey (BooBooth `01-auth-onboarding.md` is the model).
- Extend the Actors table (Owner vs Staff).
- Move catalog APIs behind roles if you need them.
