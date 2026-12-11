---
name: debug-and-verify
description: Diagnose failing tests, CI, runtime errors, regressions and unexpected behavior through evidence-based root-cause analysis, minimal fixes and explicit verification. Use whenever something fails or behaves unexpectedly.
---

# Debug and Verify

## Non-negotiable rule

Do not guess, suppress symptoms or declare success without evidence. Preserve the original failure details.

## Workflow

1. Capture the exact failure: command/action, logs, error, exit code, commit, environment and recent changes.
2. Inspect relevant code, configuration, dependencies, data, runtime and surrounding history.
3. Reproduce the smallest reliable failure. If reproduction is impossible, state what evidence is available and what is missing.
4. Find the first meaningful error and distinguish root cause from downstream symptoms.
5. Form a falsifiable hypothesis. Identify the smallest experiment or test that can confirm or reject it.
6. Add or identify a regression test before changing behavior when practical.
7. Make the smallest safe fix that addresses the cause. Avoid unrelated refactoring during incident repair.
8. Run targeted verification, then related tests, static checks, build/package checks and end-to-end or deployment checks as applicable.
9. Inspect the full diff for side effects, unsafe workarounds and accidental changes.
10. Recheck the original failure in the actual target environment where possible.
11. Report cause, fix, evidence, skipped checks, residual risks and required follow-up.

## CI and automation

- Never disable a test, workflow, policy or security gate merely to turn a failure green.
- Do not hide failures with unconditional success commands, blanket ignores or silent fallbacks.
- Distinguish environment failures, permissions, flaky tests, product defects and dependency issues.
- Evaluate security advisories in context; do not automatically ignore genuine exposure or blindly block on irrelevant findings without analysis.
- A local pass is not proof of a hosted CI pass. Inspect the actual workflow run and commit.
- Do not report queued, cancelled, skipped or unavailable checks as passed.

## When evidence is incomplete

Stop before risky changes. State the evidence, uncertainty and safest next diagnostic step. Do not invent a root cause.
