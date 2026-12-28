# Adoption and implementation baseline — 28 December 2026

## Purpose and scope

This is the baseline assessment for parent issue #181. It maps the current default-branch guidance to the intended outcomes, identifies only the remaining actionable gaps, and records the verification baseline before the next implementation slice.

This is a repository/documentation audit, not an independent adoption study, an agent-host trial, or proof that external users can complete the workflow.

## Repository baseline

- Repository: `leenusdarnal/ForgeKit`
- Default branch: `main`
- Baseline commit: `db3afe1f67c3894e53473628a72cebba70b0d7de1630e706acec7572be464d2e`
- Baseline PR: #188, merged.
- ForgeKit CI #849: passed.
- Site CI #622: passed, including unit tests, Svelte/TypeScript checks, production build, Playwright browser/keyboard/accessibility tests, validated Pages artifact upload, and the Pages publish job.
- No production environment other than the existing GitHub Pages documentation publication was introduced. No new dependency or paid service was added.

## Canonical source map and findings

| Outcome | Existing canonical source(s) | Current coverage | Remaining gap |
|---|---|---|---|
| First-use discovery | `README.md`, `AGENTS.md`, `docs/FIRST-PROJECT-WORKFLOW.md` | Clear task routes for new project, existing project, bug fix and UI change; short path vs full lifecycle distinction | No concise, evidence-backed map of the whole adoption path and its residual friction |
| Agent operating loop | `docs/AI-AGENT-GUIDE.md` | Inspect, plan, implement, verify, report; safety and bounded context | Existing-project adaptation and project-local instruction source could be stated more directly in the starter instruction template |
| Host-specific discovery | `docs/AI-AGENT-COMPATIBILITY.md` | Dated host paths and caveats; explicit distinction between portable text and native loading | Requires per-project verification against the selected host and session; documentation does not establish live host behavior |
| Skill selection and application | `docs/SKILL-USAGE-AND-QUALITY.md`, `skills/*/SKILL.md` | Triggers, inputs, outputs, completion, escalation and evidence states | Independent host/runtime revalidation remains intentionally deferred under issue #22 |
| Existing-project context | `docs/FIRST-PROJECT-WORKFLOW.md`, `docs/PROJECT-STARTER-GUIDE.md`, `templates/project-kickoff-prompt.md` | Inspect current repository and preserve working conventions; report facts, assumptions and unknowns | No new mandatory inventory or template is justified; ensure template directs agent to local instructions and existing decisions first |
| New-project context | `templates/project-brief.md`, `templates/agent-instructions.md`, `templates/project-kickoff-prompt.md` | Brief, local rules and inspect-before-edit kickoff | Brief effectiveness has not been independently measured |
| UI and design work | Agent/human design guides, shared standard, optional template, playbook and exercises | Shared standard and separate audience journeys; state contracts now included | Examples are guidance, not implemented product tests or independent agent runs |
| Verification | `docs/QUALITY-GATES.md`, `docs/MAKE-NO-MISTAKES.md`, CI workflows | Automated and browser/accessibility evidence for the documentation product | Does not prove all downstream adopters execute equivalent checks |
| Effectiveness | Issue #181 workstream 7 and retained evidence | Owner-project desk review and model-assisted exercises are explicitly scoped | No same-context with/without-ForgeKit comparison; issue #21 independent adoption pilot remains deferred |

## Gap decisions

1. **Do not add another onboarding guide.** README, AGENTS.md, First Project Workflow and AI Agent Guide already provide a discoverable path.
2. **Do not add another project inventory template.** The Project Starter Guide already requires a compact, evidence-backed inspection record; keep it in the kickoff response or task record.
3. **Do not expand the five-skill set.** Existing skill contracts cover the five current workflows. Discovery, reading, loading, invocation and application must remain distinct.
4. **Improve only the existing agent-instructions template and its adoption guidance where it materially helps a project retain one canonical source of project-specific rules.** Project-local instructions should point to the selected host's recognized filename and be authoritative for stack, conventions, permissions, verification and deployment boundaries.
5. **Keep host support conditional.** The compatibility table is a dated reference, not a promise of live discovery. A project setup must record the selected host/surface/version and verify actual instruction and skill discovery in that environment.
6. **Do not treat CI, repository presence or desk exercises as proof of adoption effectiveness.** A comparable with/without-guidance evaluation would require controlled conditions; independent adoption and cross-agent trials remain deferred by explicit owner decision.

## Acceptance matrix for remaining work

| Workstream | Expected agent behavior | Canonical files / scope | Verification evidence |
|---|---|---|---|
| 1 — adoption and instruction discovery | Agent reads the smallest task-specific set, identifies the actual project instruction source, and does not claim native skill loading without host evidence | README, AGENTS.md, First Project Workflow, AI Agent Guide, compatibility guide, agent-instructions template | Repository link/metadata validator; focused tests for required setup distinctions; review of links and duplicated instructions |
| 2 — starter effectiveness | Agent adapts ForgeKit to a new or existing project without replacing working project rules or creating unnecessary artifacts | Project brief, agent-instructions template, kickoff prompt and First Project Workflow | Template consistency checks; new/existing project scenario review; explicit unknowns and non-goals |
| 4 — practical examples | Agent can transfer the examples into behavior contracts and recovery/verification decisions | Existing workflow exercises | Existing Playwright content assertions; clear label that scenarios are guidance, not product tests |
| 7 — final reconciliation | Maintainer can trace accepted outcomes to merged changes and actual evidence, with deferred work and limitations visible | README, roadmap, changelog, evidence index, parent issue and canonical guides | Full repository validator, unit tests, site build/browser/accessibility checks, link/metadata checks and merge-commit CI |

## Constraints retained

- Language-, framework-, cloud- and agent-neutral core.
- No new dependencies, paid services, payment-card requirement or external integration.
- No duplicate guide, mandatory design document or universal stack.
- Preserve the v0.1.0 baseline.
- Issue #21 (independent developer adoption pilot) and issue #22 (controlled five-skill revalidation) remain deferred.
- No production deployment beyond the repository's existing automatic GitHub Pages workflow; no manual production action.

## Assessment

The next useful implementation is a small refinement to the existing project instruction template and first-use guidance—not another guide or inventory artifact. The remaining effectiveness comparison cannot honestly be completed by documentation edits or CI alone; record it as deferred unless the owner explicitly resumes a controlled evaluation.

