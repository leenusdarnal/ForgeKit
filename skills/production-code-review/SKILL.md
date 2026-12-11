---
name: production-code-review
description: Review software changes and system designs for security, correctness, reliability, usability, accessibility, performance, maintainability and release readiness. Use before merging, releasing or when asked for a production-readiness review.
---

# Production Code Review

Review the actual diff and surrounding context. Prioritize actionable defects over stylistic preferences.

## Review order

1. Security and privacy: authentication, authorization, input validation, injection, secret handling, data exposure, unsafe redirects, request forgery, dependency/supply-chain risk and sensitive logging.
2. Correctness: edge cases, race conditions, state consistency, error handling, retries, idempotency, transaction boundaries and compatibility.
3. Data integrity: validation, schema and migration safety, access control, retention, deletion, backup and recovery.
4. Reliability: timeouts, resource limits, partial failures, dependency outages, retry storms and graceful degradation.
5. Usability and accessibility: task completion, clear feedback, keyboard and assistive technology support, readable errors and responsive behavior where relevant.
6. Performance and cost: unnecessary work, query patterns, caching, resource consumption, scalability and operational costs.
7. Maintainability: cohesion, complexity, duplication, type safety where applicable, documentation and operational clarity.
8. Tests and release: meaningful regression coverage, CI quality, migration safety, rollback, observability and deployment procedures.

## Findings format

For each finding include:
- severity: Critical, High, Medium or Low;
- exact file/line, behavior or system boundary;
- impact and conditions required to trigger it;
- evidence or reproduction steps;
- concrete remediation.

Separate confirmed defects from questions and risks. Do not invent vulnerabilities, speculate as fact or claim tests were executed when they were not.

## Final assessment

Summarize blockers, non-blocking improvements, coverage reviewed, checks not performed, deployment/migration risks and a clear merge/release recommendation. If no findings are identified, state the limits of the review.
