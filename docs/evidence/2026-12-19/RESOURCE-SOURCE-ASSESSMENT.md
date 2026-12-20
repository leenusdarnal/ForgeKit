# Resource source assessment

**Snapshot:** 20 December 2026

## Current result

The decision register contains **600 unique source records**. The active catalogue contains **153 sources**; **447 are evidence-only or rejected**. The active catalogue and register match exactly: 153 unique URLs in each, with no missing or extra entries.

All 153 active records currently have live_link_status=reachable and an HTTP 200 or 206 result. This is the latest recorded check, not continuous monitoring.

| Measure | Count |
|---|---:|
| Assessed source records | 600 |
| Active catalogue sources | 153 |
| Evidence-only or rejected | 447 |

## Relevance ratings

| Rating | Count |
|---|---:|
| High (5/5) | 57 |
| High (4/5) | 73 |
| Medium (3/5) | 25 |
| Low–medium (2/5) | 4 |
| Low (1/5) | 441 |

Ratings measure relevance to ForgeKit, not source quality, security, popularity, maintenance or endorsement.

## Decisions

| Decision | Count |
|---|---:|
| Adopt as a reference | 37 |
| Adapt a method into ForgeKit guidance | 58 |
| Monitor as an optional candidate | 64 |
| Reject from the active catalogue | 441 |

A decision and catalogue status answer different questions. For example, a monitored source may remain evidence-only. **Adopt** means reference use only; it does not authorize installing or executing software, connecting an account or integrating a service.

## What the assessment supports

Every retained source has a relevance rating and a ForgeKit workflow mapping. The register records the source's distinct contribution, proposed engineering improvement, decision rationale, and licence, security, maintenance and compatibility checks or their unresolved status.

The catalogue draws on sources for:
- product discovery, requirements and specification;
- agent workflows, portability and skill quality;
- interface design and accessibility;
- testing, debugging and verification;
- architecture, APIs and documentation;
- threat modelling and software supply-chain security;
- release, maintenance and optional integrations.

## Adoption boundary

This is a source and documentation assessment, not a complete code audit, security certification, licence opinion or runtime compatibility test. Unknown or pending checks block executable adoption.

Before adopting any third-party package, skill, action, API, MCP server or hosted service:
1. Confirm the exact publisher, source, version and artifact provenance.
2. Review applicable licences and redistribution terms.
3. Inspect scripts, permissions, dependencies, network access, telemetry and data handling.
4. Confirm maintenance and compatibility with the target project.
5. Run a proportionate isolated pilot and record results, residual risks and rollback.
6. Obtain the project owner's approval.

No third-party tool, skill, package, service or integration is approved by this catalogue alone. The scanner candidates and benchmark fixtures remain subject to their separate provenance, security and approval gates.

## Evidence

- [Full source decision register](RESOURCE-SOURCE-ASSESSMENT.csv)
- [Original and historical pruning decisions](RESOURCE-CATALOGUE-PRUNING.csv) and [legacy decisions](LEGACY-RESOURCE-CATALOGUE-PRUNING.csv)
- [Resource link audit](RESOURCE-LINK-AUDIT.md)
- [Selected technical reviews](SELECTED-RESOURCE-TECHNICAL-REVIEW.md), with dated review batches under [19 December](../2026-12-19/) and [20 December](../2026-12-20/)
- [Starred-repository triage](../2026-12-20/ONLOOK-AND-STARRED-REPOSITORY-REVIEW.md)

Recheck links and relevance quarterly, and repeat all due-diligence checks immediately before actual adoption.
