---
name: test-integration
description: Run pnpm test:integration (full suite). If it fails, scan with a sub-agent, fix, then review unit-test coverage.
---

# Test integration

This command is the explicit exception to the workspace rule that skips the full integration suite.

Run `pnpm test:integration` and wait for it to finish.

## If it passes

Tell me it passed and note anything noteworthy (warnings, skipped tests, slow files). Do not change code. Do not add tests.

## If there is any error

- Start implement
- To maximize your understanding before we implement. I want to make sure you have every files you need in project knowledge BY using sub-agent to scan
- Go learn maximumly util you fully fully understand code files that align with our plan
- Can ask me anything if you need

Use a sub-agent (explore) to scan and load the related files before editing. Then implement the fix and re-run `pnpm test:integration` until it passes, or stop and ask if a product decision is needed.

## After the fix is implemented

- Please Read @.claude/agents/testing/testing-api-tester.md
- For everything you have implement in this chat. Do you think we already have comprehensive unit test?
- If not please implement following project structure
- To maximize your understanding before we implement. I want to make sure you have every files you need in project knowledge
- Go learn maximumly util you fully fully understand code files that align with our plan
- Can ask me anything if you need
