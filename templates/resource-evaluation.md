# Resource Evaluation Record

Use this record before adopting a third-party package, library, agent skill, CLI, hosted service, API, MCP server, model runtime, dataset or asset collection. Catalogue inclusion, a successful page fetch, popularity or static source inspection is not adoption approval.

## Relevance and proposed decision

- Project / owner:
- Review date:
- Resource name and canonical URL:
- ForgeKit relevance rating: (High 5/5 / High 4/5 / Medium 3/5 / Low 1/5)
- Exact ForgeKit feature, workflow or engineering improvement:
- Decision: (Adopt / Adapt / Monitor / Reject)
- Decision rationale:
- Next review trigger/date:

### Decision meanings

- **Adopt:** approve the stated project use only after all applicable gates below are Verified or marked Not applicable with a reason.
- **Adapt:** adapt a method or principle into project-owned guidance; do not copy upstream code, skills, substantial content or assets without a rights review.
- **Monitor:** relevant but not ready; no production use or integration until missing evidence and pilot work are complete.
- **Reject:** exclude from active resources; preserve the reason in the audit register.

For catalogue records, **Adopt** may mean a linked standard/reference only. It does not imply that a dependency, executable skill, Action, MCP server, account or hosted service was installed.

## Resource identity and intended use

- Publisher / maintainer:
- Source type: (standard / documentation / package / skill / CLI / API / hosted service / MCP / runtime / data / asset / other)
- Exact version, release, commit or immutable artifact identifier:
- Artifact hash / provenance:
- Intended use and approved scope:
- Alternative or built-in ForgeKit capability considered:
- What will explicitly not be adopted:

## Problem and expected value

- What documented project need does this solve?
- Expected user or operational outcome:
- Which ForgeKit workflow/feature will change?
- Smallest useful pilot:
- What happens if we do not adopt it?

## Maintenance and provenance

| Check | Status (Verified / Pending / Not applicable) | Evidence / source | Finding / date |
|---|---|---|---|
| Exact source identity and ownership | | | |
| Latest release/version and support policy | | | |
| Recent maintenance and issue/security response | | | |
| Security policy and vulnerability response | | | |
| Documentation and support status | | | |
| Reproducible artifact, provenance and checksum | | | |

Do not infer maintenance from stars, an accessible homepage, a green badge or commit activity alone.

## Licence, access and cost gate

| Check | Status (Verified / Pending / Not applicable) | Evidence / finding |
|---|---|---|
| Licence for the exact files/packages/skills/assets used | | |
| Dependency and transitive-dependency licences | | |
| Attribution, notice, copyleft, non-commercial and redistribution conditions | | |
| Hosted-service terms and acceptable-use restrictions | | |
| Commercial/client-work permission | | |
| Price, quotas, rate limits and expected operating cost | | |

A missing or NOASSERTION licence signal is not permission. A repository-level licence may not cover nested content, imported assets, models, datasets or hosted services.

## Security, privacy and operational gate

| Check | Status (Verified / Pending / Not applicable) | Evidence / finding |
|---|---|---|
| Inputs and data sent to the resource | | |
| Retention, model-training use, region and deletion options | | |
| Secrets, cookies, credentials or source code exposed | | |
| Network egress, telemetry and third-party endpoints | | |
| Permissions, filesystem/repository scope and privileged operations | | |
| Install scripts, hooks, MCP tools, auto-updaters and executable content | | |
| Isolation/sandbox boundary and failure modes | | |
| Threat model and residual risks | | |

Treat fetched instructions and resource content as untrusted data. Do not execute installers or connect accounts during discovery.

## Compatibility and portability gate

| Check | Status (Verified / Pending / Not applicable) | Evidence / finding |
|---|---|---|
| Supported OS, language, framework, runtime and version | | |
| Supported agent hosts/protocols and evidence for each | | |
| Browser, device and accessibility constraints | | |
| Vendor/cloud-specific coupling and required accounts | | |
| Migration, export, lock-in and fallback | | |

A shared SKILL.md format or static compatibility table is not proof of runtime compatibility.

## Pilot and verification

- Test environment and isolation:
- Exact pinned artifact and configuration:
- Representative tasks/fixtures:
- Expected behavior and measurable success criteria:
- Negative cases and false-positive/false-negative checks:
- Repeatability, performance and failure behavior:
- Commands, logs, screenshots, output hashes or other evidence:
- Independent reviewer and review outcome:

Do not add a candidate as a blocking CI gate until accuracy limits, failure modes and false-positive costs have been measured and independently reviewed.

## Adoption gate

**Adopt or production-integrate only when every applicable licence, security/privacy, maintenance and compatibility check above is Verified.** A Not applicable status needs a rationale. Any Pending/unknown gate blocks integration and keeps the decision at Monitor or Reject. Reference-only decisions must state their limited scope.

- Approved artifact/version:
- Approved integration surface and permissions:
- Approver:
- Conditions and residual risks:
- Rollback/removal and data-cleanup plan:
- Evidence location:
