# ForgeKit Public Open-Source Pilot Reviews

**Review date:** 11 December 2026  
**Star-count snapshot:** 11 December 2026 (UTC)  
**Purpose:** Check how ForgeKit's technology-neutral guidance maps to established, independently maintained software projects.  
**Method:** Read-only review of GitHub repository metadata, default-branch commit information, project README and selected project-specific instructions/configuration/CI records. No upstream files were changed. No builds, tests or coding-agent sessions were run as part of this review.

## Selection criteria

The sample uses high-star public repositories with active development, identifiable licenses, materially different primary languages and different engineering domains. Star counts are a popularity signal only; they are not a measure of software quality, security or suitability as a starter template. Counts are a dated snapshot and will change.

| Repository | Stars at snapshot | Primary language | License | Project profile |
|---|---:|---|---|---|
| [freeCodeCamp/freeCodeCamp](https://github.com/freeCodeCamp/freeCodeCamp) | 460,184 | TypeScript | BSD-3-Clause | Full-stack learning platform and curriculum |
| [kubernetes/kubernetes](https://github.com/kubernetes/kubernetes) | 128,951 | Go | Apache-2.0 | Container orchestration and distributed systems |
| [django/django](https://github.com/django/django) | 91,311 | Python | BSD-3-Clause | Mature web framework |

Metadata was read from each repository's public GitHub repository API endpoint on the review date. The branch names, commit IDs and workflow links below make the inspected snapshots traceable.

## Pilot A — freeCodeCamp

- Repository: https://github.com/freeCodeCamp/freeCodeCamp
- Default branch: `main`
- Observed head: `3e7bf019979c64f32c93a8934496a49748ff7bad`
- Head commit date: 11 December 2026
- Primary language: TypeScript
- License: BSD-3-Clause
- README: https://github.com/freeCodeCamp/freeCodeCamp/blob/main/README.md

### Evidence reviewed

- The README explains the live learning platform, curriculum, learning audience, certification paths and the process for reporting bugs and security issues.
- The repository describes itself as the open-source codebase and curriculum for a live full-stack learning platform.
- Two GitHub Actions runs were returned for the exact observed head:
  - [CI - Node.js, run #90547 — success](https://github.com/freeCodeCamp/freeCodeCamp/actions/runs/48830995050).
  - [i18n - Build Validation, run #11569 — failure](https://github.com/freeCodeCamp/freeCodeCamp/actions/runs/48830995027).

### ForgeKit observations

1. A substantial product benefits from a human-readable project overview that explains the audience, product purpose, learning paths and support channels.
2. Contribution, issue-reporting and security-reporting routes should be easy to discover before an agent proposes changes.
3. CI status must be reported per workflow and exact commit. A successful primary CI workflow does not justify describing the whole commit as fully green when another workflow on that same SHA failed.
4. ForgeKit should encourage agents to identify the relevant package, application and curriculum boundaries before editing a large repository.

**Assessment:** Useful TypeScript application/curriculum pilot for scope discovery, repository reconnaissance and accurate CI reporting. This was not a source-code audit or an end-to-end implementation trial.

## Pilot B — Kubernetes

- Repository: https://github.com/kubernetes/kubernetes
- Default branch: `master`
- Observed head: `b63bb470f728d1215ebf2aa9c11c91ca3cdcd210`
- Head commit date: 9 December 2026
- Primary language: Go
- License: Apache-2.0
- README: https://github.com/kubernetes/kubernetes/blob/master/README.md
- Agent instructions: https://github.com/kubernetes/kubernetes/blob/master/AGENTS.md

### Evidence reviewed

- The README describes Kubernetes as a system for deploying, maintaining and scaling containerized applications across multiple hosts.
- The README directs contributors to the Kubernetes community and developer documentation and identifies build entry points such as `make` and `make quick-release`.
- The repository has a root `AGENTS.md` with project-specific constraints, including generated-file handling, dependency/vendor update rules, package boundaries, required Go boilerplate, testing expectations and pull-request disclosure when AI was used.
- The agent instructions give concrete verification commands, including focused unit tests, integration tests and `make verify`.
- The queried GitHub Actions push-run endpoint returned no runs for the inspected `master` branch. This is **not** evidence that Kubernetes has no CI: it only means this particular GitHub Actions query did not provide a run to cite. The repository's own developer and community documentation must be followed when investigating its wider CI system.

### ForgeKit observations

1. Agent instructions must be repository-specific. Generic starter guidance must never override a project's generated-file rules, module boundaries, contribution policies or required update procedures.
2. A good agent workflow identifies the narrowest relevant test before considering broader verification.
3. Build, update and verification commands should be copied from the project's own maintained documentation rather than guessed from a language or framework convention.
4. Do not interpret the absence of a GitHub Actions result as a passing or failing CI state. Identify the actual CI provider and source of truth first.
5. For large infrastructure projects, define a small, safe task and its dependency surface before attempting implementation.

**Assessment:** Strong Go/infrastructure pilot for repository-specific agent instructions, safe change boundaries and verification discipline. The sampled CI evidence is incomplete and is deliberately not classified as green or red.

## Pilot C — Django

- Repository: https://github.com/django/django
- Default branch: `main`
- Observed head: `f608b2407eb85b6874ba1b80c7fd4967bfef8164`
- Head commit date: 11 December 2026
- Primary language: Python
- License: BSD-3-Clause
- README: https://github.com/django/django/blob/main/README.rst
- Contributor guide: https://github.com/django/django/blob/main/CONTRIBUTING.rst
- Test/lint configuration: https://github.com/django/django/blob/main/tox.ini

### Evidence reviewed

- The README identifies Django as a Python web framework and directs users to installation, tutorial, deployment and topic documentation.
- The contributor guide explains the project's contribution route and warns that non-trivial changes require a tracked ticket.
- The `tox.ini` file defines test and quality environments for Python tests, formatting, linting, documentation checks and security/workflow analysis. It also describes optional database-specific test dependencies.
- Three selected GitHub Actions runs completed successfully on the exact observed head:
  - [Linters, run #33281 — success](https://github.com/django/django/actions/runs/48788347901).
  - [Check migrations, run #1571 — success](https://github.com/django/django/actions/runs/48788348029).
  - [Docs, run #19204 — success](https://github.com/django/django/actions/runs/48788348020).

### ForgeKit observations

1. Mature projects often require more than a single test command. Their own test configuration should determine the relevant test, lint, documentation and compatibility matrix.
2. Contribution policies may include external issue trackers or other governance systems. Agents must follow the project's declared process rather than assuming GitHub Issues is the sole source of truth.
3. Documentation, migration checks and code tests are separate quality signals and should be reported separately.
4. A selected set of successful workflow runs is not proof that every workflow or every supported environment passed.

**Assessment:** Strong Python/framework pilot for contribution governance, multi-environment verification and explicit separation of quality gates.

## Cross-project findings for ForgeKit

Across TypeScript application code, Go infrastructure and a Python framework, the following practices consistently matter:

- **Inspect before editing:** identify repository instructions, contribution rules, source-of-truth directories, build tools and affected components first.
- **Respect local governance:** project-specific instructions and contribution processes take precedence over generic agent habits.
- **Make verification reproducible:** use exact project commands and record the commit SHA, workflow name, run URL and result.
- **Report partial CI truthfully:** distinguish a single passing check from an entirely green pipeline; treat missing evidence as unknown.
- **Keep changes bounded:** large and mature repositories require small, reviewable changes with focused tests before broader verification.
- **Do not confuse popularity with quality:** star counts help select representative public examples but do not certify security, maintainability or correctness.

These findings support ForgeKit's existing stack-neutral principles. They do not justify prescribing TypeScript, Go, Python, GitHub Actions, tox, Make or any other project-specific tool to future ForgeKit users.

## Limitations and status

- This is a read-only evidence review of selected public repository documentation, metadata and CI records—not a full source-code, security, architecture or operational audit.
- No upstream repositories were modified.
- No application was built or run, no project test suite was executed locally, and no deployment or production service was accessed.
- No coding agents were run against these repositories. Agent instruction content was inspected where explicitly identified, but cross-agent discovery and execution remain untested.
- Workflow results are cited only where the run's head SHA matched the observed repository head. Missing GitHub Actions evidence is recorded as unknown, not as success.
- The three repositories are independent examples for evaluating ForgeKit's guidance; they are not certified, endorsed or guaranteed to follow every ForgeKit recommendation.

**Roadmap implication:** Read-only public-project reviews are complete. End-to-end validation still requires executing the same bounded task with coding agents on at least two implemented projects using different technology stacks, reviewing the diffs and running each project's relevant tests.
