# Quality gates

Quality gates are language- and tool-neutral. Select concrete commands and tools only after identifying the project's implementation stack. A gate is complete only when it has actually been run and its result recorded.

## 1. Requirements and design

- Every change maps to an approved requirement or documented maintenance need.
- Acceptance criteria are observable and testable.
- Material assumptions, dependencies, interfaces and risks are documented.
- Security, privacy, accessibility and failure behavior have been considered.

## 2. Change integrity

- Review the full diff, not only the edited lines.
- Check for accidental deletions, unrelated formatting, generated files and secrets.
- Confirm configuration, migrations, dependency manifests and lockfiles are consistent.
- Verify compatibility and migration impact where applicable.
- Keep changes focused and reversible.

## 3. Verification

Choose applicable checks from the project's own tools:
- formatting and static analysis;
- compilation, type checks or equivalent validation;
- unit tests;
- integration and contract tests;
- end-to-end or user-journey tests;
- accessibility checks;
- performance and load checks where justified;
- security and dependency analysis;
- production build/package validation;
- deployment and operational smoke tests.

Do not add meaningless tests simply to increase coverage. Tests should prove behavior, constraints or regression protection.

## 4. Security and operations

- Authentication and authorization are tested at trust boundaries.
- Inputs, outputs and external integrations are validated.
- Secrets and sensitive data are protected.
- Logging and telemetry do not expose confidential information.
- Backup, restore, retention, deletion, recovery and rollback are understood where applicable.
- Monitoring, alerting and operational ownership are defined for production systems.

## 5. Release readiness

- All required acceptance criteria pass.
- Blocking defects are resolved or explicitly accepted by the responsible owner.
- Required checks have passed in the target CI environment.
- Release notes, migration steps and rollback strategy are ready.
- Known limitations and post-release checks are recorded.

## 6. Honest completion report

Use templates/verification-report.md. State what changed, which checks ran with exact commands or procedures and results, what was not run and why, actual CI run/commit evidence when applicable, and remaining defects, risks and assumptions.

A local pass does not prove hosted CI passed. A successful build does not prove the feature works. A test that was not run must never be reported as passed.
