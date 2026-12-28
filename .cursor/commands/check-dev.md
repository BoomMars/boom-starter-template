---
name: check-dev
description: Explicit only — run pnpm check (lint, build, unit tests). Never use as after-plan wrap-up; that is /lint.
---

# Check dev

**Do not run this after implementing a plan.** After a plan, feature, or fix, run `/lint` (`pnpm run lint`) instead.

Only run this command when the user explicitly types `/check-dev`.

Run `pnpm build; pnpm test` then wait for it to finish.

## If it passes

Tell me it passed and note anything noteworthy (warnings, skipped steps). Do not change code.

## If there is any error

- Start implement the fix
- To maximize your understanding before we implement. I want to make sure you have every files you need in project knowledge
- Go learn maximumly util you fully fully understand code files that align with our plan
- Can ask me anything if you need

Then implement the fix and re-run `pnpm check` until it passes, or stop and ask if a product decision is needed.
