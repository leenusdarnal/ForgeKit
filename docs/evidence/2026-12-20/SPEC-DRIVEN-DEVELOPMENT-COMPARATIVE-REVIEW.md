# Spec-driven development comparative source review — 20 December 2026

## Decision summary

**ForgeKit fit:** High (4/5) for both sources. **Disposition:** Adapt selected methods into ForgeKit-owned guidance; keep both upstream tools reference-only. No CLI, package, extension, community catalogue component, agent integration, account or service was installed, built, executed or connected.

The review found useful complementary patterns, not a reason to replace ForgeKit's existing spec-driven-development skill:

- **GitHub Spec Kit** adds precise requirement-quality techniques: prioritized user journeys, independent tests, Given/When/Then acceptance scenarios, measurable technology-agnostic success criteria, and explicit review gates between specification and planning.
- **OpenSpec** adds a durable change-record lifecycle: proposal, specification delta, design and tasks stored as ordinary files; reviewers examine intent and requirements before code; artifacts can evolve as implementation reveals facts; sync/archive follows accepted, shipped work.

ForgeKit already requires problem framing, goals/non-goals, risks, architecture, observable acceptance criteria, small testable slices, evidence and owner approvals. The useful improvement is an **optional change-record pattern** for substantial or multi-PR work, not a new mandatory process or executable dependency.

## Scope and source identity

| Source | Pinned snapshot | Identity / licence | Review boundary |
|---|---|---|---|
| [GitHub Spec Kit](https://github.com/github/spec-kit) | `ef49c03881f773da55019f50bc41156a6334ec43` | GitHub reports the commit signature verified; root MIT licence | README, SECURITY.md, Python package metadata, spec/plan/tasks/constitution templates, SDD workflow gates and CI workflow |
| [OpenSpec](https://github.com/Fission-AI/OpenSpec) | `b63cc4fb9a9c57b3685d2189113107eefca8ffcb` | GitHub reports the commit signature verified; root MIT licence | README, SECURITY.md, package metadata and lockfile, workflow/team guidance, proposal/tasks examples and CI workflow |

Commit signature verification is GitHub's commit metadata result; it is not an independent identity audit, package provenance attestation or proof that a published artifact was built from the reviewed source.

## GitHub Spec Kit

### Transferable methods

1. **Prioritize user journeys.** The specification template asks for P1/P2/P3 journeys and why each priority matters.
2. **Make each slice independently valuable and testable.** Each story carries an independent-test statement and acceptance scenarios in Given/When/Then form.
3. **Measure outcomes.** Success criteria are technology-agnostic and measurable rather than implementation details.
4. **Expose uncertainty.** Requirements can explicitly retain a NEEDS CLARIFICATION marker instead of silently inventing a decision.
5. **Review before downstream work.** The core SDD workflow includes approval gates after specification and plan generation; rejected gates abort the workflow.
6. **Converge against the spec.** The documented SDD loop repeats implementation and convergence until the workflow reports convergence.

Its modular processes, integrations, presets, extensions and workflows demonstrate a configurable architecture, but ForgeKit does not need to adopt that CLI/catalogue ecosystem to benefit from the methods.

### Cautions and boundaries

- Root licence is MIT. The GitHub-owned repository security policy directs coordinated disclosure to GitHub's open-source security contact.
- The README explicitly warns that community catalogue entries are not audits or endorsements and says to review source code before installing.
- The reviewed Python package requires Python >=3.11 and declares runtime dependencies including Typer, Click, PyYAML, MCP, Pydantic and Lark. It bundles templates, scripts, extensions and workflow assets.
- The sample task template says tests are optional unless explicitly requested. **Do not copy that default into ForgeKit** where the task, risk or project quality contract requires tests.
- The multi-platform CI workflow covers Linux, Windows and macOS across several Python versions and pins the reviewed GitHub Actions by commit SHA. This is evidence of the source project's own checks, not proof of release-artifact provenance or ForgeKit compatibility.
- No CLI, workflow, extension, preset, community catalogue or Python dependency was installed or executed.

## OpenSpec

### Transferable methods

1. **Actions, not rigid phases.** Exploration, proposal, specification, design, tasks, implementation, verification and synchronization are actions that may be revisited as new evidence emerges.
2. **Keep a change record beside the code.** A change folder can hold the proposal, delta specs, design and tasks. These are ordinary Markdown files versioned with the branch.
3. **Review intent before code.** Team guidance recommends reviewing the proposal, then the specification delta, then the code diff.
4. **Keep deltas explicit.** A change describes only behavior being added, modified or removed; syncing folds accepted deltas into the shared specification.
5. **Archive after the right event.** Team guidance recommends archiving after PR merge so the shared specification advances with shipped work. Archive-in-PR is described as an alternative convention.
6. **Do not confuse documentation with enforcement.** OpenSpec says team workflow conventions are not enforced by the CLI; its commands scaffold files, report status and provide artifact instructions while the agent writes the artifacts.

### Security, privacy and packaging observations

- Root licence is MIT. A SECURITY.md is present and describes a local CLI with no server, listener or privileged daemon; it reads and writes Markdown under the invoked directory with the current user's permissions.
- The project's policy says telemetry sends command name, CLI version and a locally generated random UUID, with no file paths/content, hostname or environment. It is enabled by default and can be disabled with OPENSPEC_TELEMETRY=0 or DO_NOT_TRACK=1; CI disables it automatically.
- The policy describes an npm registry update check and a user-confirmed self-update under documented conditions. Published package files are limited to dist/, bin/ and schemas/; it declares no preinstall/install/postinstall script. A prepare script exists and is run for Git/local-directory installs to build from source.
- The policy says user-supplied command arguments are passed as argument arrays rather than interpolated into a shell; the only shell calls it documents use fixed literals. These are project-authored statements, not an independent audit of every code path.
- Package metadata identifies version 2.4.1, MIT, and Node.js >=22.20.0. The latest observed GitHub release is v2.4.1 (12 Dec 2026); GitHub marks it immutable=false and lists platform binary assets. Registry provenance and package-to-source correspondence were not independently verified.
- CI uses pinned action SHAs and includes CodeQL, dependency review, secret scanning and production-dependency audit controls as described by the repository's security policy. This review did not independently validate every workflow execution or advisory.
- No package, CLI, binary, update flow or telemetry endpoint was used.

## ForgeKit gap assessment

| Capability | Current ForgeKit position | Decision |
|---|---|---|
| Problem, goals, non-goals, users and constraints | Already required by SDD skill | Keep |
| Assumptions, unresolved questions and owner approvals | Already required | Keep |
| Observable acceptance criteria and failure cases | Already required | Keep |
| Small, testable slices and verification evidence | Already required | Keep |
| Prioritized journeys and independent test per important journey | Present implicitly, not named as a required planning prompt | Adapt as a prompt/checklist |
| Measurable user/operational success criteria | Already requested where useful, but can be made explicit | Adapt |
| Proposal/specification delta/design/tasks in one reviewable change record | Not prescribed as a single optional file convention | Adapt for substantial or multi-PR work |
| Review requirements before code and archive after shipped change | Partially implicit in PR/release controls | Make explicit in optional change-record pattern |
| CLI, plugin, extension catalogue, MCP or runtime dependency | Not required | Reject executable adoption |

## ForgeKit changes made

The existing SDD skill was extended consistently in .agents/skills/, .github/skills/ and skills/ with an optional change-record pattern. It covers:

- proposal, spec delta, design, tasks and verification evidence;
- prioritized journeys, independent tests, acceptance scenarios and measurable outcomes;
- review of intent/specification before implementation for material changes;
- revising artifacts as implementation evidence changes;
- keeping artifacts with the code in the branch/PR;
- syncing/archiving only after accepted, shipped work;
- keeping small fixes lightweight and retaining the project's explicit test requirements.

The source catalogue descriptions were sharpened. The existing source-register records were upgraded from generic link/relevance assessments to pinned technical reviews. The register still has 597 unique records; no new rows or URLs were added.

## Limitations

This is a selected-source review, not a complete source-code audit, dependency/SBOM audit, package provenance verification, runtime compatibility test, security certification or evaluation of all integrations/extensions. The reviewed project security statements are attributed to their maintainers and were not independently tested. No external software was installed or executed.

## Primary sources

- [GitHub Spec Kit repository](https://github.com/github/spec-kit) — pinned at `ef49c03881f773da55019f50bc41156a6334ec43`.
- [Spec Kit README](https://github.com/github/spec-kit/blob/ef49c03881f773da55019f50bc41156a6334ec43/README.md)
- [Spec Kit SECURITY.md](https://github.com/github/spec-kit/blob/ef49c03881f773da55019f50bc41156a6334ec43/SECURITY.md)
- [Spec Kit specification template](https://github.com/github/spec-kit/blob/ef49c03881f773da55019f50bc41156a6334ec43/templates/spec-template.md)
- [Spec Kit plan template](https://github.com/github/spec-kit/blob/ef49c03881f773da55019f50bc41156a6334ec43/templates/plan-template.md)
- [Spec Kit tasks template](https://github.com/github/spec-kit/blob/ef49c03881f773da55019f50bc41156a6334ec43/templates/tasks-template.md)
- [OpenSpec repository](https://github.com/Fission-AI/OpenSpec) — pinned at `b63cc4fb9a9c57b3685d2189113107eefca8ffcb`.
- [OpenSpec SECURITY.md](https://github.com/Fission-AI/OpenSpec/blob/b63cc4fb9a9c57b3685d2189113107eefca8ffcb/SECURITY.md)
- [OpenSpec workflow guide](https://github.com/Fission-AI/OpenSpec/blob/b63cc4fb9a9c57b3685d2189113107eefca8ffcb/docs/workflows.md)
- [OpenSpec team workflow](https://github.com/Fission-AI/OpenSpec/blob/b63cc4fb9a9c57b3685d2189113107eefca8ffcb/docs/team-workflow.md)
