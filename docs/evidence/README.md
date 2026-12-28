# ForgeKit evidence archive

This folder contains a small set of dated project audits, release records and controlled validation notes. Current operating guidance lives in `docs/`; current priorities live in the [roadmap](../REPOSITORY-ROADMAP.md).

## Retained project records

- [Owner-project pilot validation](2026-12-11/OWNER-PROJECT-PILOT-VALIDATION.md) — read-only repository review, not an independent adoption study.
- [UI audit](2026-12-14/UI-AUDIT-2026-12-14.md) and [implementation status](2026-12-14/UI-IMPLEMENTATION-STATUS-2026-12-14.txt).
- [Documentation reconciliation](2026-12-16/DOCUMENTATION-RECONCILIATION.md).
- [Lighthouse repeat-run review](2026-12-16/LIGHTHOUSE-REPEAT-RUN-REVIEW.md).
- [Repository audit baseline](2026-12-16/REPOSITORY-AUDIT-BASELINE-AND-FOLLOW-UP.md).
- [Repository pruning and performance audit](2026-12-23/REPOSITORY-PRUNING-AND-PERFORMANCE-AUDIT.md) — current file-size reduction, external-link policy and site performance changes.
- [Lighthouse deployment snapshot](2026-12-23/LIGHTHOUSE-DEPLOYMENT-SNAPSHOT.md) — fresh mobile and desktop navigation-audit scores and lab metrics.
- [Release-readiness baseline](2026-12-20/RELEASE-READINESS-BASELINE.md), [security and dependency review](2026-12-20/SECURITY-DEPENDENCY-REVIEW-v0.1.0.md), [release checklist](2026-12-20/RELEASE-CHECKLIST-v0.1.0.md) and [changelog draft](2026-12-20/CHANGELOG-v0.1.0-DRAFT.md).
- [Adoption and implementation baseline](2026-12-28/ADOPTION-BASELINE.md) — snapshot of the #181 starting state, canonical source map, gap decisions and acceptance matrix; later implementation outcomes are tracked in the parent issue and changelog.
- [Verified implementation baseline and maintenance freeze](2026-12-28/BASELINE-VERIFICATION.md) — exact main commit, post-merge CI and Pages deployment results, skill mirror parity, repository controls, audit scope and maintenance-mode decision.

## Design specification research and validation

- [ForgeKit site self-application review](2026-12-28/FORGEKIT-SITE-SELF-APPLICATION.md) — applies the project discovery, design and verification workflow to ForgeKit's own documentation site; records observed journeys, findings and evidence limits.

- [Awesome DESIGN.md reference research](2026-12-28/AWESOME-DESIGN-MD-ROUND-1-RESEARCH.md) — representative source review, licensing boundary and proposed adoption decisions; not an exhaustive audit of every reference.
- [Design specification cross-context check](2026-12-28/DESIGN-SPECIFICATION-ROUND-2-VALIDATION.md) — desk review across dashboard, documentation and utility contexts; not a user study or browser validation.
- [Pre-implementation lessons checklist](2026-12-28/PRE-IMPLEMENTATION-LESSONS-CHECKLIST.md) — safeguards and scope decisions used to shape the implementation.

## Deferred validation records

- [Cross-agent inspection reports](cross-agent/2026-12-11/) distinguish discovery, reading, loading and applied behavior.
- [Skill revalidation records](skill-revalidation/) and the [independent review worksheet](skill-revalidation/INDEPENDENT-REVIEW-WORKSHEET.md) are preliminary evidence, not a completed independent trial. Issue #22 remains deferred.
- The owner-project validation and independent adoption pilot are not evidence of independent external-user adoption. Issue #21 remains deferred.

## Evidence handling

- Preserve only evidence that supports a live project decision, release record, reproducible test or meaningful audit finding.
- Keep dates, scope and limitations explicit.
- Do not maintain vendor directories, source inventories or URL audits as part of the product.
- Extract reusable engineering methods into canonical guides, then remove redundant research artefacts.
- Do not rewrite historical findings as current facts or claim a test passed unless its result was inspected.
