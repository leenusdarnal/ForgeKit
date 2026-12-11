---
name: spec-driven-development
description: Convert software requests into requirements, architecture decisions, acceptance criteria, phased implementation plans and reviewable tasks before substantial coding. Use for new features, refactors, migrations or multi-file/infrastructure changes.
---

# Spec-Driven Development

## Principles

- Inspect the repository and prior decisions before asking the user to repeat known information.
- Preserve approved architecture unless a change is necessary.
- Prefer the smallest complete design; apply YAGNI and avoid speculative dependencies.
- Explicit user requirements override defaults. Mark assumptions as assumptions.

## Workflow

1. Identify outcome, users, constraints, non-goals and success measures.
2. Inspect current implementation, package scripts, schema, migrations, tests, CI and deployment config.
3. Resolve material ambiguity with one focused question; otherwise make a conservative assumption and state it.
4. Compare feasible approaches, trade-offs, security, operations, cost and migration impact.
5. For substantial work, write a spec covering context, goals, non-goals, user flows, data/API contracts, architecture, security, failure modes, observability, acceptance criteria, testing, rollout and rollback.
6. Break work into vertical, testable slices. Specify files/interfaces, dependencies, tests and acceptance criteria.
7. Define quality gates: formatting, lint, type checks, tests, build, security and deployment smoke tests as applicable.
8. Track execution and update the plan. Do not silently omit tasks or equate code written with delivery.

## Artifact conventions

- `docs/engineering/specs/YYYY-MM-DD-<feature>.md`
- `docs/engineering/plans/YYYY-MM-DD-<feature>.md`
- `docs/engineering/decisions/ADR-<number>-<topic>.md`

## Default stack

SvelteKit 3 + Svelte 5 + TypeScript, Tailwind, Cloudflare Workers, optional D1/R2 and Drizzle, GitHub Actions. These are defaults, not mandates. Verify compatibility before adopting or upgrading.

## Completion

A task is complete only when acceptance criteria are met, relevant checks have run, material limitations are documented, and completed/partial/blocked items are distinguished.
