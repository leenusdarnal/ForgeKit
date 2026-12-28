# Project AI Agent Instructions

These instructions are a starting point. Adapt them to the selected coding agent and keep them in the repository.

## Instruction source and discovery

- Canonical project rules live in this file (or the explicitly named project instruction source): `[project instruction path]`.
- The selected agent and surface is: `[agent, client/surface, version]`.
- Its recognized project instruction location is: `[verified native path]`.
- If an adapter file is required, keep it short and point to the canonical source; do not maintain competing copies of project rules.
- Verify in the actual agent session that these instructions were discovered and applied. Do not infer discovery from a filename or file's presence.
- Record any host-specific precedence, nested-instruction behavior or unsupported feature that materially affects this project.

If adapting an existing repository, inspect its current instructions first. Preserve working project rules and conventions; do not replace them merely to match this template. If the selected host cannot discover the canonical file, use a supported short adapter or explicitly provide the relevant instructions in task context.

## Project context

Read the project brief, README, architecture notes, decisions and relevant specifications before making substantial changes. Follow project-local instructions as the authority for the project's stack, conventions, permissions, testing and deployment boundaries.

## Mandatory working rules

1. Follow the project's approved requirements and decisions. Do not silently change scope.
2. Inspect the existing repository and working-tree changes before editing.
3. Separate confirmed facts, assumptions, recommendations and unknowns.
4. Verify unfamiliar or version-sensitive information against current primary sources.
5. Plan substantial or risky work before implementation.
6. Make the smallest complete change and avoid unrelated refactors.
7. Add meaningful tests for new behavior and regression tests for defects.
8. Run applicable checks and inspect the full diff before completion.
9. Never hide test, build, security or CI failures to make a result appear successful.
10. Protect secrets, personal data and production systems. Use least privilege.
11. Request approval before destructive, irreversible, costly or externally visible operations unless that exact action was explicitly authorized.
12. Report what changed, what was actually verified, what was not verified and any remaining risk.

## Project-specific requirements

- Primary users and use cases:
- Chosen languages/platforms (if already decided):
- Architecture constraints:
- Security/privacy requirements:
- Testing and release expectations:
- Deployment environments and approval boundaries:
- Documentation and issue-tracking conventions:

## Tool policy

List permitted tools, permission levels, environments and actions requiring approval. Never place credentials here.

## Definition of done

A task is complete only when acceptance criteria are met, relevant verification has run, the complete diff is reviewed and limitations are reported.
