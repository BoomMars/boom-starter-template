---
name: lint
description: Run pnpm run lint only. Default wrap-up after implementing a plan. Do not run build or tests.
---

# Lint

Run `pnpm run lint` and wait for it to finish. Do **not** run `pnpm check`, `pnpm build`, or tests.

## If it passes

Tell me it passed. Do not change code.

## If there is any error

- Start implement the fix
- Learn the related files fully before changing them
- Can ask me anything if you need

Then implement the fix and re-run `pnpm run lint` until it passes, or stop and ask if a product decision is needed.
