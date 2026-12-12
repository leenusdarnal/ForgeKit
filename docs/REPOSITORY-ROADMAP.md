# ForgeKit roadmap

ForgeKit is a language-agnostic guide and agent-workflow resource, not an executable application scaffold. Completion is based on document quality, consistency and verifiable usefulness.

## Guide foundation

- [x] Publish a product charter preserving the guide-first core and defining agent-work evaluation as an optional supporting capability; see [PRODUCT-CHARTER.md](PRODUCT-CHARTER.md).
- [x] Define ForgeKit as language-agnostic and guide-first.
- [x] Provide shared agent instructions and the mandatory Make No Mistakes standard.
- [x] Provide a full project lifecycle guide, technology-selection guidance and architecture principles.
- [x] Provide reusable project brief, agent instruction, kickoff, specification, plan, decision and verification templates.
- [x] Add a first-project workflow with template selection, task-based skill guidance and honest skill-loading evidence.
- [x] Align project brief, feature specification, delivery plan, decision record, defect report, verification report and release checklist around stable cross-document references.
- [x] Update the worked lifecycle example to demonstrate an outcome → requirement → acceptance criterion → delivery slice → test → evidence traceability chain.
- [x] Provide reusable research, spec-driven development, debugging and production-review skills.
- [x] Add a threat-modelling skill and security/supply-chain guide.
- [x] Standardize skill inputs, outputs, completion criteria, escalation boundaries and explicit non-substitution limits; enforce the contract in repository validation and unit tests.
- [x] Add the reference catalogue for owner-shared discovery links, MCP endpoints and official documentation.
- [x] Add repository validation, unit tests, contributor guidance and vulnerability-reporting guidance.

## Agent workflow

- [x] Document safe, user-approved tool and repository operations.
- [x] Document how to adapt canonical instructions and portable skills across agents.
- [ ] Validate skill discovery and use with at least two coding agents; tracked in [issue #2](https://github.com/leenusdarnal/ForgeKit/issues/2).
- [x] Add a technology-neutral worked example flowing from brief to specification, plan, implementation evidence and verification report. The example explicitly marks implementation/tests as not performed.

## Delivery and operations

- [x] Add release readiness and project handover templates.
- [x] Add a repeatable maintenance, dependency-update and project-retirement process.
- [x] Complete a read-only pilot review of the five most recently committed non-forked owner repositories; see [PILOT-VALIDATION.md](PILOT-VALIDATION.md). This is a documentation/metadata/CI-evidence review, not a full code audit or end-to-end agent trial.
- [ ] Complete end-to-end validation on at least two implemented projects using different technology stacks. Read-only repository reviews do not satisfy this item; the same bounded task must be executed, reviewed and tested with the selected coding agents.
- [x] Complete a dated public-source review of the reference catalogue for reachability, ownership, licensing, maintenance signals, security/privacy caveats and pricing; see [REFERENCE-SOURCES.md](REFERENCE-SOURCES.md#7-dated-reference-catalogue-review-12-december-2026) and [PR #7](https://github.com/leenusdarnal/ForgeKit/pull/7). Recheck at least quarterly and before production adoption.
- [x] Confirm GitHub reports main as a protected branch.
- [ ] Verify the exact required status-check selection and enforcement; tracked in [issue #2](https://github.com/leenusdarnal/ForgeKit/issues/2).
- [ ] Collect feedback and update the guide without turning examples into mandatory standards.

## Quality principle

Do not mark a roadmap item complete because a document exists. Mark it complete only when its stated outcome has been reviewed and verified.
