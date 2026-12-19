# ForgeKit evidence archive

This directory stores dated audit outputs, implementation records and cross-agent evaluation evidence separately from normative guides and current operating instructions.

## Visual and implementation evidence

- [Visual UI audit — 14 December 2026](2026-12-14/UI-AUDIT-2026-12-14.md)
- [UI implementation and verification status — 14 December 2026](2026-12-14/UI-IMPLEMENTATION-STATUS-2026-12-14.txt)

## Cross-agent inspection records

These are historical repository-inspection reports, not proof of native skill loading or completion of the later five-skill task suite.

- [ChatGPT inspection report — 11 December 2026](cross-agent/2026-12-11/CROSS-AGENT-CHATGPT-REPORT.md)
- [Claude inspection report — 11 December 2026](cross-agent/2026-12-11/CROSS-AGENT-CLAUDE-REPORT.md)
- [GitHub Copilot inspection report — 11 December 2026](cross-agent/2026-12-11/CROSS-AGENT-COPILOT-REPORT.md)

## Canonical resource catalogue

- [ForgeKit Resource Catalogue](../REFERENCE-SOURCES.md) is the single maintained resource list for current and legacy references, with each source classified, its audit status recorded and ForgeKit fit/caveats summarised.
- [Complete reference catalogue archive — 16 December 2026](2026-12-16/REFERENCE-SOURCES-ARCHIVE-2026-12-16.md) is preserved as historical source evidence. The current catalogue carries forward 190 archive-only canonical URLs. Their page rechecks were completed in 20 batches and are recorded in [the legacy reference link revalidation CSV](2026-12-19/LEGACY-REFERENCE-LINK-REVALIDATION.csv). Two formatting variants were normalised and deduplicated.

## Complete AI and product engineering resource audit — 19 December 2026

- [Legacy reference URL revalidation — 19 December 2026](2026-12-19/LEGACY-REFERENCE-LINK-REVALIDATION.csv) — 190 unique archive-only URLs checked in batches of 10; includes resolved destination, page title, evidence excerpt and non-page-result handling.

- [Original owner-supplied resource collection](2026-12-19/COMPLETE-AI-PRODUCT-ENGINEERING-RESOURCES.md) — preserved as historical source evidence only; it is no longer published as a second resource-catalogue page. The maintained list is [ForgeKit Resource Catalogue](../REFERENCE-SOURCES.md).
- [Complete resource link audit](2026-12-19/COMPLETE-RESOURCE-LINK-AUDIT.md) — 406 distinct URL extraction and cross-source research review.
- [Resource link page-extraction CSV](2026-12-19/RESOURCE-LINK-AUDIT.csv) — 407 source rows, including duplicate occurrence traceability.
- [Resource link deep-research CSV](2026-12-19/RESOURCE-LINK-DEEP-RESEARCH.csv) — 340 source rows covering all 339 distinct non-GitHub URLs, classified by lifecycle, rights, hosted-service and description risks.

## Additional reference review

- [Security scanner and skill-linter candidate review — 19 December 2026](2026-12-19/SECURITY-SCANNER-AND-SKILL-LINTER-CANDIDATE-REVIEW.md). Read-only assessment of Razin, SkillClash, NVIDIA SkillSpector, agents-md-kit and a security-skill collection; synthetic-fixture testing remains pending, with no adoption or execution.
- [GitHub repository path revalidation — 19 December 2026](2026-12-19/GITHUB-REPOSITORY-PATH-REVALIDATION.md). Rechecks the original 50 GitHub paths: 43 exact public repository pages confirmed, seven exact paths unresolved; records related nested/vendor paths separately and updates the SkillClash implementation review.
- [Manual revalidation of unclear resource URLs — 19 December 2026](2026-12-19/UNCLEAR-URL-MANUAL-REVALIDATION.md). Rechecks nine unclear page fetches and one not-found destination, distinguishing retired products, moved destinations, live resources, stale listings and the remaining Forge Icons uncertainty.
- [AI learning and agent-skill resource review — 19 December 2026](2026-12-19/AI-LEARNING-AND-AGENT-SKILLS-AUDIT.md). Classifies five learning/discovery resources and preserves the complete 50-entry owner-supplied repository list with canonical URLs; repository-by-repository technical verification remains incomplete. No skills or dependencies were adopted.

- [Animation repository review — 19 December 2026](2026-12-19/ANIMATION-REPOSITORY-REVIEW.md). This read-only assessment covers 14 owner-shared animation repositories; it does not approve dependencies or third-party skill imports.

## Five-skill revalidation evidence

- [Independent review worksheet](skill-revalidation/INDEPENDENT-REVIEW-WORKSHEET.md)
- [ChatGPT task report](skill-revalidation/chatgpt/REPORT.md)
- [GitHub Copilot task report](skill-revalidation/copilot/REPORT.md)

The [revalidation protocol](../CROSS-AGENT-SKILL-REVALIDATION.md) defines the controls and evidence states. The worksheet remains pending independent review. Claude's five-skill run remains deferred and is not included in the current denominator.

## Evidence handling

- Preserve original reports and their stated limitations; do not silently edit historical observations.
- Distinguish source files, generated captures, independent reviews and maintainer conclusions.
- Do not treat a read-only inspection, a successful build or a single agent response as a security certification or universal compatibility proof.
- Keep normative, maintained guidance in the main `docs/` directory; keep dated observations and run records here.

## Documentation reconciliation

- [Documentation reconciliation — 16 December 2026](2026-12-16/DOCUMENTATION-RECONCILIATION.md). Records the current documentation inventory, cross-document consistency checks, manual-only Pages correction, skill mirror parity and outstanding limitations.

