# Quality gates

Quality gates are language- and tool-neutral. Select concrete commands and tools only after identifying the project's implementation stack. A gate is complete only when it has actually been run and its result recorded.

## How to classify checks

Do not treat every useful check as a mandatory merge blocker. Classify checks before adding them to a workflow:

- **Baseline:** applicable to every change, such as requirement traceability, full-diff review, and truthful reporting.
- **Conditional:** required when the change touches a relevant area, such as accessibility checks for UI changes, migration checks for data changes, or threat modelling for sensitive functionality.
- **Optional diagnostics:** techniques such as property-based, contract or mutation testing. Use them when they address a stated risk; they are not universal gates.
- **Informational monitoring:** scheduled or manually triggered signals that depend on external services or noisy measurements. Keep them non-blocking unless repeated evidence justifies a stable threshold and the owner explicitly adopts it. See [Quality Observability](QUALITY-OBSERVABILITY.md).

A check becomes a required CI gate only when its scope, reliability, failure policy and remediation owner are clear. Do not silently convert an informational workflow into a merge requirement.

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

## 4. Interface and visual quality

For changes that affect a user interface, apply the [ForgeKit Design Playbook](DESIGN-SYSTEM-GUIDE.md) and verify the relevant criteria:

- The interface is organized around a stated user task and has a clear visual hierarchy.
- For substantial interface changes, record the intended experience direction and the existing design authority; keep this proportional to the change.
- Review the rendered interface against the task using realistic content, representative states and meaningful narrow/wide widths; record observed findings and unverified coverage.
- Existing design tokens and components are reused; new tokens and variants have a documented purpose.
- Spacing, typography, colour, surfaces and responsive behavior are consistent and usable with realistic content.
- Empty, loading, error, success, disabled and permission states are covered where applicable.
- Keyboard operation, visible focus, text resizing/zoom, contrast, assistive-technology labels and reduced-motion behavior are checked.
- Browser-based visual review is recorded separately from code inspection and automated tests.
- Any deferred visual or accessibility issue is reported rather than hidden.

Do not require screenshot automation for every trivial change. Capture screenshots or use visual regression checks when the scope and available project tooling justify them.

## 5. Security and operations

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


## Optional deeper verification techniques

Use these methods when the risk, input space or integration topology justifies them. They complement ordinary examples, unit/integration tests and acceptance checks; none is a universal release gate.

### Property-based testing

- State the invariant or relationship the system must preserve, then generate valid, invalid, boundary and adversarial inputs from explicit strategies.
- Use shrinking/minimization to reduce a failure to a small, understandable counterexample.
- Use stateful action-sequence testing only when behavior depends on transitions across operations.
- Reproduce a discovered defect as an explicit, stable regression example. Treat generated-example databases as caches: they may be invalidated by test or library changes and are not a permanent correctness guarantee.
- Keep tests deterministic and isolate external state, timing, randomness and shared fixtures so a failing case can be replayed.

### Consumer/provider contract testing

- Use contract tests when the consumer/provider relationship is known and both sides can coordinate. Generate interaction contracts from the consumer's actual client tests; verify them against a locally running provider in CI and publish verification results.
- Keep provider state setup explicit and isolate downstream dependencies where appropriate. Verify the provider version relevant to the deployment decision.
- Treat contracts as a set of concrete interaction examples, not a complete schema of every possible state. They do not test provider business logic, performance/load or all user journeys; retain functional and appropriate end-to-end tests.
- Avoid imposing consumer-driven contracts on public APIs with many unknown consumers or where no collaboration/verification loop exists.

### Mutation testing

- Use targeted mutation testing on high-risk logic to ask whether tests fail when plausible behavior changes are introduced.
- Review killed, survived, no-coverage, timeout, invalid, ignored and equivalent mutants separately. A surviving mutant may expose a missing assertion; an equivalent mutant may be impossible to kill without changing semantics.
- Treat mutation scores as diagnostics, not proof of quality or universal thresholds. Denominators and mutant operators vary by tool/language; report the underlying counts and exclusions.
- Incremental mutation caches are an optimization, not a substitute for full runs after relevant dependency, environment, configuration or test-runner changes. Verify the incremental tool's limitations before relying on it in CI.

Choose the smallest method that addresses a stated risk. Record what was tested, the generated or contract corpus, tool/version and configuration, failures found, exclusions, and what remains unverified.
