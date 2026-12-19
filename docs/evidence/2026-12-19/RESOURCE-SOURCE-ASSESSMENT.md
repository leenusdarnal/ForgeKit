# Resource source assessment and decision register — 19 December 2026

## Executive result

The register consolidates every input row to one row per canonical URL/alias identity.

| Measure | Count |
|---|---:|
| Current source rows | 407 |
| Historical source rows | 190 |
| Total original source rows | 597 |
| **Unique canonical source records** | **594** |
| Active catalogue sources | 146 |
| Evidence-only / rejected sources | 448 |
| Duplicate source occurrences consolidated | 3 |

The earlier curation counted URL strings and reported 596. This register additionally normalises the Repomix trailing-slash variant and Promptfoo www/non-www alias, and combines the two Excalidraw occurrences. The resulting source identity count is **594 canonical records**. A retained disposition takes precedence when two alias rows conflict, while both original source-row decisions remain preserved in the manifests.

## Relevance ratings

| Rating | Count |
|---|---:|
| High (5/5) | 57 |
| High (4/5) | 67 |
| Medium (3/5) | 22 |
| Low (1/5) | 448 |

- **High (5/5):** authoritative or directly relevant reference for an existing ForgeKit engineering, security, specification or quality baseline.
- **High (4/5):** directly supports an identified ForgeKit lifecycle workflow without prescribing a technology.
- **Medium (3/5):** useful optional example or specialist tool; conditional value.
- **Low (1/5):** no distinct actionable fit; excluded from the active list.

Scores measure ForgeKit relevance, not source quality, security, popularity, maintenance or endorsement.

## Decisions

| Decision | Count |
|---|---:|
| Adopt | 40 |
| Adapt | 47 |
| Monitor | 59 |
| Reject | 448 |

- **Adopt:** linked/reference source only. Does not approve package, skill, asset, Action, API, MCP server or hosted-service integration.
- **Adapt:** translate a transferable principle into ForgeKit-authored guidance/workflow; copying code or substantial text needs separate rights review.
- **Monitor:** relevant candidate/reference, but integration remains blocked pending due diligence and an isolated pilot.
- **Reject:** remove from active catalogue; preserve URL and rationale as evidence-only.

## Workflow mapping

Every active source has a workflow mapping, source-specific contribution and engineering-improvement statement. Mapped workflows include project discovery/requirements, agent-neutral planning and implementation, design/accessibility review, test and release gates, threat modelling and supply-chain controls, API/architecture contracts, documentation research and release/maintenance.

Every rejected source has a Low relevance rating, no active workflow mapping and a preserved source-row rejection rationale. This includes nine sources removed after the live access gate: four authentication-required endpoints, four HTTP 403 access blocks and one URL that repeatedly failed direct retrieval. Independent search evidence was not accepted as a substitute for direct public accessibility.

## Duplicate and alias consolidation

Three duplicate groups are represented once in the register with all original source IDs:
- Excalidraw: two current rows for the same URL; rejected.
- Repomix: current `https://repomix.com/` and legacy `https://repomix.com`; one active canonical source.
- Promptfoo website: current `https://www.promptfoo.dev/` and legacy `https://promptfoo.dev`; one canonical source. One original row was excluded as a standalone vendor product while the legacy audit retained the same canonical vendor site as an evaluation/security reference; the combined disposition is **Monitor**, not service/dependency approval.

## Corrected source paths

- `google-labs-code/design-md` → [google-labs-code/design.md](https://github.com/google-labs-code/design.md). Public, not archived; README describes an alpha DESIGN.md format; root LICENSE Apache-2.0. Decision: **Monitor**; no CLI/runtime dependency.
- `vercel-labs/web-design-guidelines` → [vercel-labs/web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines). Public, not archived; README describes living, non-exhaustive guidance with some React/Next-specific rules; root LICENSE MIT. Decision: **Adapt** general interaction/accessibility principles only.

Original supplied URLs remain in both pruning manifests and the register's `original_source_urls` field. The earlier seven-path exact-revalidation result remains historical evidence; these two paths retained in the active catalogue are now resolved. Other unresolved URLs were not silently substituted.

## Licence, security, maintenance and compatibility gates

Each row records licence, security/privacy, maintenance and compatibility status. Nine selected agent-workflow/skill-validation candidates have dated read-only technical reviews, but runtime benchmarks and integration tests remain pending. The remaining resources have not all undergone per-artifact technical audits; the register explicitly records what is pending rather than treating link verification as approval.

**No third-party package, skill, Action, MCP server, account, runtime or hosted service is approved for executable integration by this assessment.** Before any actual adoption, complete the [resource evaluation record](../../../templates/resource-evaluation.md) and verify:

1. Exact source identity, publisher, pinned version/commit, immutable artifact hash and provenance.
2. File-level/package/transitive dependency licences; attribution, redistribution, copyleft, non-commercial and commercial-use terms.
3. Security policy, dependency vulnerabilities, scripts/hooks, permissions, sandbox boundaries, network egress, telemetry, retention/deletion, secrets exposure and failure modes.
4. Maintenance: current release, issue/security response, support and documentation currency.
5. Compatibility with target OS, runtime, framework, agent host/protocol, browser/device and accessibility needs.
6. Isolated pilot with positive/negative fixtures, false-positive/false-negative analysis, repeatability, logs and independent review.
7. Approval scope, residual risks, rollback/removal and data-cleanup plan.

Unknown or pending gates block executable adoption. Keep candidates at **Monitor** or **Reject**. Popularity, reachability, a licence badge or catalogue inclusion is not adoption approval.

## Evidence and limitations

- [Active catalogue](../../REFERENCE-SOURCES.md)
- [Current source-row manifest](RESOURCE-CATALOGUE-PRUNING.csv)
- [Legacy source-row manifest](LEGACY-RESOURCE-CATALOGUE-PRUNING.csv)
- [Complete link audit](COMPLETE-RESOURCE-LINK-AUDIT.md)
- [Selected resource technical review](SELECTED-RESOURCE-TECHNICAL-REVIEW.md)
- [Security scanner and skill-linter review](SECURITY-SCANNER-AND-SKILL-LINTER-CANDIDATE-REVIEW.md)
- [GitHub repository-path revalidation](GITHUB-REPOSITORY-PATH-REVALIDATION.md)

The live link audit initially checked 155 retained candidates. Nine URLs were subsequently removed from the active list because they did not pass direct unauthenticated access: GitHub Copilot MCP, its read-only endpoint, Cloudflare MCP, Context7 MCP, Bundlephobia, CSS-Tricks Almanac, Socket.dev, WebPageTest and Patterns.dev. The current catalogue therefore contains 146 publicly reachable URLs. See the [live link audit and access-gate reconciliation](RESOURCE-LINK-AUDIT.md) and [documentation reconciliation](RESOURCE-DOCUMENTATION-RECONCILIATION.md).

This is a dated assessment snapshot, not continuous verification. Recheck quarterly and before each actual integration.
