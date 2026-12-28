---
name: check-deploy
description: Run pnpm check, then /test-smoke. If either fails, follow that command's fix flow.
---

# Check deploy

This command is an explicit request to run `pnpm check` then smoke. Do that even though the after-plan rule is `/lint` only and skips `/check-dev` and `/test-smoke`.

## 1. `pnpm check`

Run `pnpm check` and wait for it to finish.

### If it passes

Tell me it passed and note anything noteworthy (warnings, skipped steps). Do not change code.

### If there is any error

- Start implement the fix
- To maximize your understanding before we implement. I want to make sure you have every files you need in project knowledge
- Go learn maximumly util you fully fully understand code files that align with our plan
- Can ask me anything if you need

Then implement the fix and re-run `pnpm check` until it passes, or stop and ask if a product decision is needed.

Do not start smoke until `pnpm check` has passed.

## 2. `/test-smoke`

Then follow `.cursor/commands/test-smoke.md`: run `pnpm test:integration:smoke` and use that command's pass / error / after-fix steps.
