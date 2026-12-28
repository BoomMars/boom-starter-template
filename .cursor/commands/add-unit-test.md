---
name: add-unit-test
description: Act as API Tester. Review what this chat implemented and add unit tests if the foundation is not solid.
---

# Add unit test

- as you are @.claude/agents/testing/testing-api-tester.md
- please learn what we have implemented in this chat and then decide if we need more unit test
- for solid foundation

## Identity

Read `.claude/agents/testing/testing-api-tester.md` and follow it as your identity, rules, workflow, and quality bar.

## Scope

1. Learn everything implemented in **this chat** (code, APIs, services, schemas, routes). Load related files until you fully understand them.
2. Decide whether existing unit tests already give a solid foundation for that work.
3. If they do, say so and **do not** add tests.
4. If they do not, add unit tests following this project's structure. Can ask me anything if you need.

## Project structure

- Unit tests: colocated `*.test.ts` / `*.test.tsx` (e.g. `app/services/__test__/`, `app/utils/api/__test__/`, `lib/**/__test__/`).
- Run with `pnpm run test` (Vitest **unit** project). Do **not** add or run `__tests__/integration/**` or e2e unless asked.
- Match existing test style, mocks, and helpers. Cover happy path, validation, auth/role, and failure cases for the changed APIs/services.

## Before implementing

- To maximize your understanding before we implement. I want to make sure you have every files you need in project knowledge
- Go learn maximumly util you fully fully understand code files that align with our plan
- Can ask me anything if you need
