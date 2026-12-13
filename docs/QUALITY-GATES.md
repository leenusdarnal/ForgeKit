# Quality gates

Quality gates are language- and tool-neutral. Select concrete commands and tools only after identifying the project's implementation stack. A gate is complete only when it has actually been run and its result recorded.

## 1. Requirements and design

- Every change maps to an approved requirement or documented maintenance need.
- Verification reports identify which acceptance criteria were checked and link to actual evidence; unresolved criteria and accepted exceptions remain visible.
- Acceptance criteria are observable and testable.
- For work spanning multiple artifacts, maintain proportionate traceability from project outcomes to requirements, acceptance criteria, delivery slices, verification checks and evidence. Stable local IDs are sufficient; do not create paperwork for trivial changes.
- Material assumptions, dependencies, interfaces and risks are documented.
- Security, privacy, accessibility and failure behavior have been considered.
- Threat modelling has been performed for sensitive, privileged or internet-exposed functionality.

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

## 4. Interface and visual quality\n\nFor changes that affect a user interface, apply the [Design System and Interface Quality Guide](DESIGN-SYSTEM-GUIDE.md) and verify the relevant criteria:\n\n- The interface is organized around a stated user task and has a clear visual hierarchy.\n- Existing design tokens and components are reused; new tokens and variants have a documented purpose.\n- Spacing, typography, colour, surfaces and responsive behavior are consistent and usable with realistic content.\n- Empty, loading, error, success, disabled and permission states are covered where applicable.\n- Keyboard operation, visible focus, text resizing/zoom, contrast, assistive-technology labels and reduced-motion behavior are checked.\n- Browser-based visual review is recorded separately from code inspection and automated tests.\n- Any deferred visual or accessibility issue is reported rather than hidden.\n\nDo not require screenshot automation for every trivial change. Capture screenshots or use visual regression checks when the scope and available project tooling justify them.\n\n## 5. Security and operations

- Authentication and authorization are tested at trust boundaries.
- Inputs, outputs and external integrations are validated.
- Secrets and sensitive data are protected.
- Dependency, action, build and artifact risks are reviewed using the project's security process.
- Logging and telemetry do not expose confidential information.
- Backup, restore, retention, deletion, recovery and rollback are understood where applicable.
- Monitoring, alerting and operational ownership are defined for production systems.

## 6. Release readiness

- All required acceptance criteria pass.
- Blocking defects are resolved or explicitly accepted by the responsible owner.
- Required checks have passed in the target CI environment.
- Release notes, migration steps and rollback strategy are ready.
- Known limitations and post-release checks are recorded.
- A handover owner and operational documentation are identified where applicable.

## 7. Repository documentation gate

For a guide, toolkit or reusable-agent repository:

- required documents and skills exist;
- skill metadata is valid and directory names match skill names;
- local Markdown links and heading fragments resolve;
- code examples are not mistaken for live links;
- unit tests cover validator behavior and failure cases;
- provider-specific examples are explicitly optional;
- reference sources are categorized and not presented as endorsements;
- contributor and vulnerability-reporting instructions are available.

ForgeKit validates these repository-specific checks with the following commands:

~~~sh
python -m unittest discover -s tests -v
python scripts/validate_repository.py
~~~

The local validator does not check external link reachability, licensing, live service availability or third-party security. Review those separately and record the date and evidence.

## 8. Maintenance and retirement gate

For maintained projects, follow docs/MAINTENANCE-AND-RETIREMENT.md and record the review using templates/maintenance-review.md. Before archiving or decommissioning a project, use templates/project-retirement.md and verify data disposition, access revocation, endpoint shutdown and billing changes with evidence.

## 9. Honest completion report

Use templates/verification-report.md. State what changed, which checks ran with exact commands or procedures and results, what was not run and why, actual CI run/commit evidence when applicable, and remaining defects, risks and assumptions.

A local pass does not prove hosted CI passed. A successful build does not prove the feature works. A test that was not run must never be reported as passed.
