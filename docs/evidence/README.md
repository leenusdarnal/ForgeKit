# ForgeKit evidence archive

This directory preserves dated observations, source snapshots, audits, experiments and verification records. Evidence explains what was inspected at a point in time; it does not override the current [Product Charter](../PRODUCT-CHARTER.md), guides or [roadmap](../REPOSITORY-ROADMAP.md).

## Current source of truth

- [Reference Sources](../REFERENCE-SOURCES.md) is the active, relevance-filtered catalogue.
- [Resource source assessment register](2026-12-19/RESOURCE-SOURCE-ASSESSMENT.md) and its [row-level CSV](2026-12-19/RESOURCE-SOURCE-ASSESSMENT.csv) preserve source identities, relevance scores, decisions and adoption boundaries.
- [Repository roadmap](../REPOSITORY-ROADMAP.md) records current commitments; completed research is not duplicated there.

## Resource research and link evidence

The 19–20 December research preserved the supplied source collection, normalized duplicates, assessed relevance, checked link accessibility and reviewed selected sources more deeply. The datasets below have distinct roles and are not interchangeable:

- [Resource catalogue pruning report](2026-12-19/RESOURCE-CATALOGUE-PRUNING.md), with the [current-source manifest](2026-12-19/RESOURCE-CATALOGUE-PRUNING.csv) and [historical-source manifest](2026-12-19/LEGACY-RESOURCE-CATALOGUE-PRUNING.csv).
- [Complete resource link audit](2026-12-19/COMPLETE-RESOURCE-LINK-AUDIT.md), with the [page-extraction CSV](2026-12-19/RESOURCE-LINK-AUDIT.csv) and [deep-research CSV](2026-12-19/RESOURCE-LINK-DEEP-RESEARCH.csv).
- [Selected technical verification](2026-12-19/SELECTED-RESOURCE-TECHNICAL-REVIEW.md) and the dated technical-review batches under [19 December](2026-12-19/) and [20 December](2026-12-20/).
- [GitHub starred-repository review](2026-12-20/ONLOOK-AND-STARRED-REPOSITORY-REVIEW.md) and its [180-repository triage register](2026-12-20/GITHUB-STARRED-REPOSITORY-TRIAGE.csv).

CSV files are retained because they preserve distinct row-level evidence and decision history. Their size alone is not a reason to delete or replace them.

## Product, repository and documentation reviews

- [Repository baseline audit and follow-up](2026-12-16/REPOSITORY-AUDIT-BASELINE-AND-FOLLOW-UP.md) — original 11 December baseline and subsequent remediation/deployment notes.
- [Owner-project pilot validation](2026-12-11/OWNER-PROJECT-PILOT-VALIDATION.md) — a read-only review of five owner repositories; not an independent adoption study or full code audit.
- [OMGSkills discovery review](2026-12-16/OMGSKILLS-DISCOVERY-REVIEW.md) — optional public skill discovery only; no skill was installed, imported or executed.
- [Documentation reconciliation](2026-12-16/DOCUMENTATION-RECONCILIATION.md), [visual UI audit](2026-12-14/UI-AUDIT-2026-12-14.md) and [repository file inventory](2026-12-19/REPOSITORY-FILE-INVENTORY-AND-CLEANUP-AUDIT.md).

## Agent and skill evaluation evidence

- [Historical cross-agent inspection reports](cross-agent/2026-12-11/) distinguish reading from native loading and applied behavior.
- [Five-skill revalidation task reports](skill-revalidation/) and the [independent review worksheet](skill-revalidation/INDEPENDENT-REVIEW-WORKSHEET.md) are preliminary evidence, not a completed or independently scored trial. [Issue #22](https://github.com/leenusdarnal/ForgeKit/issues/22) remains deferred.

## Scanner and third-party tooling research

- [Scanner candidate reassessment](2026-12-20/SCANNER-CANDIDATE-REASSESSMENT.md) and [SkillSpector deep source review](2026-12-20/SKILLSPECTOR-DEEP-SOURCE-REVIEW.md) record provenance, data-egress and adoption gates. The synthetic fixture set under [tests/fixtures/scanner-benchmark](../../tests/fixtures/scanner-benchmark/) is retained unchanged.
- Other reviews of agent skills, runtimes, sandboxing, structural analysis and verification methods are dated source assessments, not approval to install or run those tools.

## Evidence-handling rules

- Preserve original reports, source snapshots and stated limitations; do not rewrite historical observations as current facts.
- Distinguish source capture, metadata checks, static review, runtime testing and independent review.
- A successful build, a catalogue listing, a pinned hash or a tool's own verification badge is not a security certification.
- Keep canonical, maintained guidance in `docs/`; keep dated observations and run records here.
- Remove or replace an evidence file only after checking its provenance, unique fields, inbound references, reproducibility and any applicable retention obligation.
