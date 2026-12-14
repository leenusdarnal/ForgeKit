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
- [x] Record cross-agent repository inspection and skill-reading behavior with at least two coding agents; see the [Copilot report](CROSS-AGENT-COPILOT-REPORT.md), [ChatGPT report](CROSS-AGENT-CHATGPT-REPORT.md), [Claude report](CROSS-AGENT-CLAUDE-REPORT.md) and completed [issue #2](https://github.com/leenusdarnal/ForgeKit/issues/2). These reports distinguish reading from native skill loading; they are not executions of the later skill quality contracts.
- [x] Define a reproducible five-skill cross-agent revalidation protocol with standardized tasks, evidence states, safeguards and independent scoring; see [CROSS-AGENT-SKILL-REVALIDATION.md](CROSS-AGENT-SKILL-REVALIDATION.md). This completes protocol design only; actual agent runs remain open.
- [x] Add a technology-neutral worked example flowing from brief to specification, plan, implementation evidence and verification report. The example explicitly marks implementation/tests as not performed.

## Agent workflow validation status

- [ ] Execute the five-skill representative task suite with the planned agents, preserve per-run evidence, and independently review the results. Static repository validation and historical file-reading reports do not satisfy this item.

## Delivery and operations

- [x] Add release readiness and project handover templates.
- [x] Add a repeatable maintenance, dependency-update and project-retirement process.
- [x] Complete a read-only pilot review of the five most recently committed non-forked owner repositories; see [PILOT-VALIDATION.md](PILOT-VALIDATION.md). This is a documentation/metadata/CI-evidence review, not a full code audit or end-to-end agent trial.
- [x] Complete end-to-end validation on two implemented projects using different technology stacks with the same bounded tasks run by GitHub Copilot and ChatGPT; see the completed [two-agent implementation trial issue #18](https://github.com/leenusdarnal/ForgeKit/issues/18). The selected PDF Utils and Gazette Desk implementations were merged after independent review, and post-merge CI passed on both merge commits: [PDF Utils](https://github.com/leenusdarnal/pdf-utils/actions/runs/48931500297) and [Gazette Desk](https://github.com/leenusdarnal/sikkim-gazette-research-desk/actions/runs/48931506775). This is evidence for those two tasks, not a universal agent ranking; Claude was excluded from that implementation trial.
- [x] Complete a dated public-source review of the reference catalogue for reachability, ownership, licensing, maintenance signals, security/privacy caveats and pricing; see [REFERENCE-SOURCES.md](REFERENCE-SOURCES.md#7-dated-reference-catalogue-review-12-december-2026) and [PR #7](https://github.com/leenusdarnal/ForgeKit/pull/7). Recheck at least quarterly and before production adoption.
- [x] Confirm the active [Protect main branch ruleset](https://github.com/leenusdarnal/ForgeKit/rules/29303294) targets `refs/heads/main`, prevents deletion and non-fast-forward updates, and requires pull requests.
- [x] Verify the exact required check and enforcement: `Validate repository structure, skills and tests` from GitHub Actions (integration ID `15368`) is required by the active ruleset. The intentionally failing [test PR #9](https://github.com/leenusdarnal/ForgeKit/pull/9) was closed unmerged after its required CI failed and GitHub reported merge blocking; see [CI run #48850256630](https://github.com/leenusdarnal/ForgeKit/actions/runs/48850256630) and the completed [governance issue #2](https://github.com/leenusdarnal/ForgeKit/issues/2). The ruleset currently requires no approving review (`required_approving_review_count: 0`), and does not require the branch to be up to date (`strict_required_status_checks_policy: false`); these are explicit policy settings, not unverified assumptions.
- [x] Add a voluntary, page-specific documentation feedback intake and an evidence-based triage process; see [FEEDBACK-TRIAGE.md](FEEDBACK-TRIAGE.md). This establishes an intake and review method, but does not claim that real reader feedback has already been collected.
- [ ] Collect feedback and update the guide without turning examples into mandatory standards.

## Quality principle

Do not mark a roadmap item complete because a document exists. Mark it complete only when its stated outcome has been reviewed and verified.
