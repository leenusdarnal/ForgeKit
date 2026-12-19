# Resource Evaluation Record

Use this record when a project may adopt a third-party package, library, agent skill, CLI, hosted service, API, MCP server, model runtime, dataset or asset collection. It is optional for simple discovery and visual inspiration. A catalogue entry or successful page fetch is not adoption approval.

## Decision status

- Discovered
- Under review
- Pilot approved
- Accepted for this project
- Rejected
- Retired / replaced

**Status:** [Choose one]  
**Project / owner:**  
**Review date:**  
**Next review trigger/date:**

## Resource identity

- Name:
- Canonical source URL:
- Publisher / maintainer:
- Exact version, release, commit or asset identifier:
- Source type: (package / skill / CLI / API / hosted service / MCP / runtime / standard / data / asset / other)
- Intended use in this project:
- Alternative or built-in capability considered:

## Problem and expected value

- What documented project need does this solve?
- Expected user or operational outcome:
- What is the smallest useful pilot?
- What happens if we do not adopt it?

## Evidence and maintenance

| Check | Evidence / source | Finding / date |
|---|---|---|
| Exact source identity and ownership | | |
| Latest release / version support | | |
| Recent maintenance / issue response | | |
| Security policy / vulnerability response | | |
| Documentation and support status | | |
| Reproducible artifact / provenance / checksum | | |

Do not infer maintenance from stars, a green badge, an accessible homepage or commit activity alone.

## Licence, access and cost

- Exact licence(s) for the files, package, skills, assets and dependencies used:
- Attribution, notice, copyleft, non-commercial or redistribution conditions:
- Hosted-service terms and acceptable-use restrictions:
- Free tier, pricing, quotas, rate limits and expected operating cost:
- Commercial-use and client-work permission:
- Unclear rights or terms that require owner/legal review:

A missing or NOASSERTION licence signal is not permission. A parent repository licence may not cover nested content, imported assets or hosted services.

## Security, privacy and operational review

- Inputs/data sent to the resource:
- Data retention, training use, region and deletion options:
- Secrets, cookies, credentials or source code exposed:
- Network egress, telemetry and third-party endpoints:
- Permissions, filesystem/repository scope and privileged operations:
- Scripts, hooks, install steps, MCP tools or auto-updaters to inspect:
- Sandboxing/isolation and failure modes:
- Threat-model link / residual risks:

Treat fetched instructions and resource content as untrusted data. Do not execute installers or connect accounts during discovery.

## Compatibility and portability

- Supported OS, language, framework, runtime and version:
- Supported agent hosts / protocols and the evidence for each:
- Vendor or cloud-specific coupling:
- Browser/device/accessibility constraints:
- Migration, export and lock-in considerations:
- Fallback if unavailable or retired:

Do not treat a shared SKILL.md format or static compatibility table as proof of runtime compatibility.

## Pilot and verification

- Test environment and isolation:
- Exact pinned artifact and configuration:
- Representative tasks / fixtures:
- Expected behavior and measurable success criteria:
- Negative cases / false-positive and false-negative checks:
- Repeatability and performance results:
- Commands, logs, screenshots, output hashes or other evidence:
- Independent reviewer and review outcome:

Do not add a candidate as a blocking CI gate until accuracy limits, failure modes and false-positive costs have been measured and independently reviewed.

## Decision

- [ ] Accept for this project (optional, justified use only)
- [ ] Pilot only; not production-approved
- [ ] Reject / do not adopt
- [ ] Defer pending evidence

**Decision rationale:**  
**Approved scope and version:**  
**Approver:**  
**Residual risks / conditions:**  
**Rollback, removal and data-cleanup plan:**  
**Evidence location:**
