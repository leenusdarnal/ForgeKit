---
name: production-code-review
description: Review code and architecture for security, correctness, maintainability, accessibility, performance, resilience and release readiness. Use before merging/releasing or when asked for a production-readiness assessment.
---

# Production Code Review

Review actual diffs and surrounding code. Prioritize actionable defects over stylistic preferences.

## Review order

1. Security and privacy: authentication/authorization, input validation, injection, secrets, data exposure, unsafe redirects, SSRF, dependency/supply-chain risks and logging of sensitive data.
2. Correctness: edge cases, race conditions, state consistency, failure handling, retries, idempotency, transactions and backwards compatibility.
3. Platform fit: SvelteKit server/client boundaries, Cloudflare Workers runtime limitations, D1/R2 behavior, migrations and binding types.
4. Accessibility and UX: keyboard interaction, semantics, focus, labels, contrast, responsive behavior and useful error states.
5. Performance and cost: bundle size, query patterns, caching, asset delivery, unnecessary work and platform resource consumption.
6. Maintainability: cohesion, complexity, duplicated logic, type safety, documentation and operational clarity.
7. Tests and release: meaningful regression coverage, CI gates, migration safety, rollback, observability and deployment configuration.

## Findings format

For each issue include severity (Critical/High/Medium/Low), exact file/line or code path, impact, reproduction or exploit conditions, and a concrete remediation. Separate confirmed defects from questions/risks. Do not invent vulnerabilities or claim execution of tests that were not run.

## Final assessment

Summarize blockers, non-blocking improvements, tests reviewed, missing coverage, deployment/migration risks and a clear release recommendation. If no findings are identified, state the limits of the review and which checks were not performed.
