# ForgeKit evidence archive

This folder contains dated research, audits and verification records. These files explain what was inspected and what was known at the time; they are not current operating instructions. Current guidance lives in docs/, and current priorities live in the [roadmap](../REPOSITORY-ROADMAP.md).

## Current sources of truth

- [Reference catalogue](../REFERENCE-SOURCES.md) — 153 active, optional sources.
- [Source assessment](2026-12-19/RESOURCE-SOURCE-ASSESSMENT.md) and [decision register](2026-12-19/RESOURCE-SOURCE-ASSESSMENT.csv) — 600 assessed sources, including 447 evidence-only or rejected records.
- [Roadmap](../REPOSITORY-ROADMAP.md) — current commitments and deferrals.
- [Changelog](../../CHANGELOG.md) — user-visible product changes.

## Resource research

- [Catalogue pruning report](2026-12-19/RESOURCE-CATALOGUE-PRUNING.md) and its [current-source decisions](2026-12-19/RESOURCE-CATALOGUE-PRUNING.csv) and [legacy decisions](2026-12-19/LEGACY-RESOURCE-CATALOGUE-PRUNING.csv).
- [Complete link audit](2026-12-19/COMPLETE-RESOURCE-LINK-AUDIT.md), [live link audit](2026-12-19/RESOURCE-LINK-AUDIT.md) and their supporting CSV records.
- [Selected technical reviews](2026-12-19/SELECTED-RESOURCE-TECHNICAL-REVIEW.md); additional focused reviews are grouped under [19 December](2026-12-19/) and [20 December](2026-12-20/).
- [Starred-repository review](2026-12-20/ONLOOK-AND-STARRED-REPOSITORY-REVIEW.md) and [180-repository triage register](2026-12-20/GITHUB-STARRED-REPOSITORY-TRIAGE.csv).

The source register is the row-level record. The catalogue is the short, active reading list. The dated pruning and link-audit reports preserve earlier snapshots; their historical totals must not be read as today's catalogue count.

## Archived reference snapshots

The former public resource pages are retained here as dated research records, not as a second live catalogue: [agent and skills](2026-12-14/AGENT-RESOURCE-REVIEW.md), [design](2026-12-14/DESIGN-RESOURCE-REVIEW.md), [MCP](2026-12-14/MCP-RESOURCE-REVIEW.md), [security](2026-12-14/SECURITY-RESOURCE-REVIEW.md), [standards](2026-12-14/STANDARDS-RESOURCE-REVIEW.md) and [animation tooling](2026-12-19/ANIMATION-TOOLING-REVIEW.md). Use the active [reference catalogue](../REFERENCE-SOURCES.md) instead of these snapshots when choosing current sources.

## Product and repository reviews

- [Repository baseline and follow-up](2026-12-16/REPOSITORY-AUDIT-BASELINE-AND-FOLLOW-UP.md).
- [Release-readiness baseline review](2026-12-20/RELEASE-READINESS-BASELINE.md) — initial exact-main CI evidence and release gaps.
- [Security and dependency review](2026-12-20/SECURITY-DEPENDENCY-REVIEW-v0.1.0.md), [v0.1.0 changelog draft](2026-12-20/CHANGELOG-v0.1.0-DRAFT.md) and [completed v0.1.0 release checklist](2026-12-20/RELEASE-CHECKLIST-v0.1.0.md) — historical preparation and approval evidence for the published first release. The root [changelog](../../CHANGELOG.md) and [release policy](../RELEASE-POLICY.md) are canonical for current status.
- [Owner-project pilot validation](2026-12-11/OWNER-PROJECT-PILOT-VALIDATION.md) — read-only repository review, not an independent adoption study or full code audit.
- [Documentation reconciliation](2026-12-16/DOCUMENTATION-RECONCILIATION.md) — historical review of repository guidance and deployment policy.
- [UI audit](2026-12-14/UI-AUDIT-2026-12-14.md) and [Lighthouse repeat-run review](2026-12-16/LIGHTHOUSE-REPEAT-RUN-REVIEW.md).

## Skills and agent workflows

- [Cross-agent inspection reports](cross-agent/2026-12-11/) distinguish discovery, reading, loading and applied behavior.
- [Skill revalidation records](skill-revalidation/) and the [independent review worksheet](skill-revalidation/INDEPENDENT-REVIEW-WORKSHEET.md) are preliminary evidence, not a completed independent trial. [Issue #22](https://github.com/leenusdarnal/ForgeKit/issues/22) remains deferred.
- [OMGSkills discovery review](2026-12-16/OMGSKILLS-DISCOVERY-REVIEW.md) records optional discovery only; no third-party skill was installed or executed.

## Scanner and tooling research

- [Scanner candidate reassessment](2026-12-20/SCANNER-CANDIDATE-REASSESSMENT.md) and [SkillSpector review](2026-12-20/SKILLSPECTOR-DEEP-SOURCE-REVIEW.md) record provenance, data-egress and adoption limits.
- The synthetic scanner fixtures in [tests/fixtures/scanner-benchmark](../../tests/fixtures/scanner-benchmark/) are retained unchanged. No scanner benchmark or scanner execution is approved.

## Evidence handling

- Keep original dates, scope and limitations; do not rewrite historical findings as current facts.
- Prefer the current guide or register over an old audit summary.
- Preserve source rows and test fixtures when they provide unique provenance or reproducibility value.
- Remove an evidence file only after checking unique content, inbound links, reproducibility and retention needs.
