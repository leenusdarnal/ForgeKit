# ForgeKit roadmap

This roadmap describes product direction and current commitments. It is not a commit diary or a catalogue of every research task. Completed implementation details and dated verification remain in the [evidence archive](evidence/README.md) and [changelog](../CHANGELOG.md).

## Product direction

ForgeKit is a **guide-first, language-, framework-, cloud- and agent-neutral engineering toolkit**. Its core helps people and AI coding agents understand, plan, implement, verify, release and maintain software. Evaluation, integrations and external skill discovery are optional extensions; none may become a prerequisite for using the core.

The [Product Charter](PRODUCT-CHARTER.md) is authoritative when a roadmap idea conflicts with the product's boundaries.

## Current product baseline

The following capabilities are established and maintained:

- A concise [First Project Workflow](FIRST-PROJECT-WORKFLOW.md) and a full [Project Starter Guide](PROJECT-STARTER-GUIDE.md).
- Five canonical agent skills with host-specific discovery mirrors and a shared quality contract.
- Adaptable templates and a worked end-to-end lifecycle example.
- Technology selection, architecture, security, quality, interface design, release and maintenance guidance.
- A standard-library repository validator, unit tests and GitHub Actions checks.
- A searchable, responsive documentation site with keyboard navigation, reader preferences and browser/accessibility coverage.
- A curated [reference catalogue](REFERENCE-SOURCES.md), with dated source decisions and audit evidence retained separately.

These are maintained capabilities, not a commitment to add more documents or integrations in each area.

## Current priorities

### 1. Keep the core easy to adopt

- [x] Provide one short onboarding path and one detailed lifecycle guide; remove the overlapping repository-setup guide and consolidate navigation.
- [ ] Prefer improving the existing workflow, guide or template over creating another parallel document.
- [ ] Use actual, voluntary reader feedback to correct meaningful friction; do not infer adoption or satisfaction without evidence.

### 2. Protect reliability and maintainability

- [ ] Keep repository validation, skill metadata/mirror parity, site checks and accessibility tests passing on every relevant change.
- [x] Protect the exact repository-validation and documentation-site check names with regression-tested repository validation.
- [x] Keep external-link monitoring informational and focus it on maintained guidance; treat authentication and method restrictions as inconclusive rather than confirmed dead links.
- [ ] Add `Build and test documentation site` to the active `Protect main branch` ruleset alongside `Validate repository structure, skills and tests`. The current ruleset still requires only the repository-validation check.
- [ ] Reassess the active reference catalogue at least quarterly and before adopting a source in a real project.
- [ ] Keep dependency and workflow updates focused, reviewed and compatible with supported runtimes.

### 3. Maintain the released baseline

- [x] Publish the first versioned release, `v0.1.0`, on 20 December 2026.
- [x] Publish the documentation site automatically after successful main-branch site validation.
- [ ] Keep release notes, tags, checklists and roadmap status consistent when preparing future releases.

The v0.1.0 release record is in the [changelog](../CHANGELOG.md) and [release checklist](evidence/2026-12-20/RELEASE-CHECKLIST-v0.1.0.md).

## Deferred work — do not start automatically

The following work remains intentionally deferred. Keep its existing protocol, fixtures and evidence so it can be resumed without claiming it is in progress.

- **Independent developer adoption pilot — deferred.** [Issue #21](https://github.com/leenusdarnal/ForgeKit/issues/21) and the [pilot protocol](DEVELOPER-ADOPTION-PILOT.md) require 3–5 independent participants. Do not recruit participants or conduct sessions until the owner asks to resume it.
- **Controlled five-skill revalidation — deferred.** [Issue #22](https://github.com/leenusdarnal/ForgeKit/issues/22) and the [revalidation protocol](CROSS-AGENT-SKILL-REVALIDATION.md) require the defined two-agent protocol and independent review. Do not run or score the trial until the owner asks to resume it. Claude remains outside the current scope.
- **Reader-feedback collection — deferred.** The intake and triage process exist; no independent reader feedback or adoption sessions are claimed.
- **Scanner/linter evaluation — evidence-only.** Razin, SkillClash and SkillSpector remain unapproved research candidates. Do not install or execute them, change benchmark fixtures, add scanner dependencies or gates, or run a benchmark without the required provenance/security review and the owner's explicit approval.
- **Third-party skill/runtime integrations — not scheduled.** External directories and tools remain optional references. No third-party skill, CLI, MCP server, sandbox runtime or script is approved for installation or execution.
- **Performance budgets — deferred.** Existing Lighthouse observations are insufficient to justify score-based budgets or CI thresholds.

## How new work is accepted

A proposed feature, guide, template, integration or workflow must:

1. Solve a concrete problem in the project lifecycle or materially improve safety, clarity, maintainability or verification.
2. Apply across projects rather than encode one owner's stack, one provider or one agent's behavior as a universal rule.
3. Have a named user outcome, observable acceptance criteria and a proportionate verification method.
4. Reuse or improve existing guidance where that avoids duplication.
5. Justify its ongoing maintenance, dependency, privacy, security and operational costs.
6. Keep optional evaluation and integrations separate from the guide-first core.

Reject or defer proposals whose only benefit is adding another resource list, research summary, tool wrapper or speculative integration without a validated use case.

## Roadmap maintenance rules

- Keep this file focused on current product commitments, meaningful deferrals and release gates.
- Track detailed work in GitHub issues or pull requests; do not duplicate their checklists here.
- Move completed task detail to the changelog or dated evidence archive, then remove it from the active roadmap.
- Preserve historical evidence and its original dates/limitations; do not rewrite a past observation to match today's state.
- Do not mark work complete because a document or branch exists. Require the stated outcome and evidence.
- Revisit priorities when the product charter, real user evidence, security posture or maintenance burden materially changes.

## Evidence and status

- [Evidence archive](evidence/README.md) — dated audits, source reviews, experiments and verification reports.
- [Reference catalogue](REFERENCE-SOURCES.md) — current curated sources; the archive preserves row-level decisions and historical snapshots.
- [Changelog](../CHANGELOG.md) — user-visible product changes.
- [Release policy](RELEASE-POLICY.md) — versioning and release-readiness requirements.

The two deferred GitHub issues remain open by design. Their status is not a blocker to routine maintenance or a claim that the trials have been completed.
