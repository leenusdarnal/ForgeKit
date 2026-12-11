---
name: debug-and-verify
description: Diagnose failing tests, CI, runtime errors, regressions and unexpected behavior through evidence-based root-cause analysis, implement the smallest safe fix and verify it. Use whenever a build, test, deployment or feature fails.
---

# Debug and Verify

## Non-negotiable rule

Do not guess, suppress symptoms or declare success without evidence. Preserve the original failure details.

## Workflow

1. Capture exact command, job, step, exit code, logs, commit SHA, environment and recent changes.
2. Reproduce the narrowest failure locally or in the matching environment. If impossible, state why.
3. Classify formatting, dependency, type, lint, unit/integration/e2e, build, deployment, permission, runtime or infrastructure failures.
4. Find the first meaningful error; trace imports, config, generated files, environment and diffs.
5. State a falsifiable root-cause hypothesis and the smallest test that confirms it.
6. Add/identify a regression test before fixing when practical.
7. Fix the cause minimally. Do not disable checks, broaden permissions or suppress errors to obtain green CI.
8. Verify in a ladder: targeted test, related suite, formatting, lint, type check, production build, security checks, smoke/e2e tests, CI rerun.
9. Inspect collateral changes, lockfiles, generated files and adjacent behavior.
10. Report cause, changed files, commands/results, CI run/commit, skipped checks and remaining risks.

## CI-specific guidance

- Distinguish production dependency risk from development-tool advisories; evaluate actual exposure rather than blindly ignoring or indiscriminately blocking every advisory.
- Do not use `|| true`, blanket ignores, disabled tests or loosened thresholds to conceal failures.
- Ensure formatter checks use the repository's configured formatter and include all supported file types.
- Pin and validate actions consistently; keep permissions least-privilege.
- A local pass is not evidence that hosted CI passed. Inspect the actual run.
