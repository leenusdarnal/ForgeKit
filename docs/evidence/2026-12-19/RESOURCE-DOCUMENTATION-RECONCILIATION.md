# Resource documentation reconciliation and cleanup

> **Historical snapshot (19 December 2026).** This report records the 146-source state at the time of PR #111. Later source reviews expanded the active catalogue to 153 URLs. Use the [current source assessment](RESOURCE-SOURCE-ASSESSMENT.md) and [reference catalogue](../../REFERENCE-SOURCES.md) for today's totals.

**Date:** 19 December 2026  
**Repository:** [ForgeKit](https://github.com/leenusdarnal/ForgeKit)  
**Working branch:** `docs/complete-source-assessment-register-2026-12-19`  
**Related pull request:** [#111](https://github.com/leenusdarnal/ForgeKit/pull/111)

## Final catalogue rule

An active resource URL must be directly accessible to an unauthenticated HTTP GET check and return a successful 2xx status. Search-result presence, an authentication challenge, bot protection or an unresolved network error is not sufficient. This is deliberately stricter than treating a URL as valid merely because the destination appears to exist.

## Reconciled source totals

| Measure | Final count |
|---|---:|
| Original current-source rows | 407 |
| Historical source rows | 190 |
| Total source rows | 597 |
| Canonical URL/alias records after deduplication | 594 |
| **Active, directly reachable 2xx URLs** | **146** |
| Evidence-only / rejected canonical records | 448 |
| URLs excluded from active catalogue against original 596-URL inventory | 450 |
| Duplicate/alias groups consolidated | 3 |

The active catalogue now has 146 URLs. All 146 rows in the source register have `live_link_status=reachable` and a recorded 2xx HTTP status. The final automated rerun confirmed 146/146 successful responses with zero exceptions: [Resource link audit run](https://github.com/leenusdarnal/ForgeKit/actions/runs/50515538359). The source register and pruning manifests retain all original URL spellings and source IDs for auditability.

## Nine URLs removed from the active catalogue

| Source | Audit result | Reason for removal |
|---|---:|---|
| GitHub Copilot MCP endpoint | 401 | Requires authentication |
| GitHub Copilot read-only MCP endpoint | 401 | Requires authentication |
| Cloudflare MCP endpoint | 401 | Requires authentication |
| Context7 MCP OAuth endpoint | 401 | Requires authentication |
| Bundlephobia | 403 | Direct unauthenticated access blocked |
| CSS-Tricks Almanac | 403 | Direct unauthenticated access blocked |
| Socket.dev | 403 | Direct unauthenticated access blocked |
| WebPageTest | 403 | Direct unauthenticated access blocked |
| Patterns.dev | Network error | Direct retrieval could not be independently completed |

The blocked sites may still exist, but they are no longer active ForgeKit references because the link checker cannot access them. Their audit records remain in the evidence register; they are not recommended links.

## Files reconciled

- `docs/REFERENCE-SOURCES.md`: removed the nine inaccessible URLs and corrected the active count to 146.
- `docs/evidence/2026-12-19/RESOURCE-SOURCE-ASSESSMENT.csv`: changed the nine rows to evidence-only / Reject, removed active workflow mappings, recorded access-based rationale, and retained original source identities and audit results.
- `docs/evidence/2026-12-19/RESOURCE-SOURCE-ASSESSMENT.md`: corrected active/evidence-only, relevance-rating and decision totals.
- `docs/evidence/2026-12-19/RESOURCE-CATALOGUE-PRUNING.csv` and `LEGACY-RESOURCE-CATALOGUE-PRUNING.csv`: changed the five current and four legacy rows to removed, with explicit reasons.
- `docs/evidence/2026-12-19/RESOURCE-CATALOGUE-PRUNING.md`: corrected current/historical category totals and added the strict public-accessibility gate.
- `docs/evidence/2026-12-19/RESOURCE-LINK-AUDIT.md`: retained the historical 155-URL audit result but documented the subsequent removal of nine candidates and current 146-link state.
- `docs/evidence/README.md`, `docs/REPOSITORY-ROADMAP.md` and `CHANGELOG.md`: aligned the documentation index, project status and change history.
- `scripts/audit-resource-links.mjs`: now expects exactly 146 active sources, so stale or inaccessible links cannot silently remain in the active catalogue.
- `tests/test_resource_source_assessment.py`: asserts active-catalogue parity, exact counts and a 2xx reachability status for every active source.
- `site/src/lib/server/content.test.ts`: keeps internal reconciliation evidence out of the public documentation site.

## Historical evidence retained intentionally

The original owner-supplied collections, extraction records, deep-research results, legacy revalidation data, rejected-source manifests and dated audit reports remain in `docs/evidence/`. They are not active recommendations. They are preserved because they explain why a source was rejected, prevent accidental reintroduction, and maintain the audit trail.

The 16 December documentation reconciliation remains unchanged as a historical snapshot. This new report records the 19 December resource-specific reconciliation rather than rewriting earlier observations.

## Remaining limits

This cleanup verifies direct public URL accessibility and reconciles the resource documentation. It does not certify every retained source's licence, security, maintenance, privacy or runtime compatibility. Those remain pre-adoption gates. The resource catalogue is a curated reference list, not an endorsement or integration approval.

## Verification required before merge

- Run repository validation and Python unit tests.
- Run the resource-link audit against the exact active register; expect 146/146 successful 2xx responses.
- Run site unit tests, Svelte/TypeScript checks, production build and browser/keyboard/accessibility tests.
- Confirm the active catalogue URL set exactly matches the active register and all active rows have 2xx audit results.
- Merge PR #111 only after all required checks pass and the final diff is reviewed.
