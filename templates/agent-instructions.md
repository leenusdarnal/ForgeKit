# Project AI Agent Instructions

These instructions are a starting point. Adapt them to the selected coding agent and keep them in the repository.

## Instruction source and discovery

- Canonical project rules live in this file (or the explicitly named project instruction source): `[project instruction path]`.
- The selected agent and surface is: `[agent, client/surface, version]`.
- Its recognized project instruction location is: `[verified native path]`.
- If an adapter file is required, keep it short and point to the canonical source; do not maintain competing copies of project rules.
- Verify in the actual agent session that these instructions were discovered and applied. Do not infer discovery from a filename or file's presence.
- Record any host-specific precedence, nested-instruction behavior or unsupported feature that materially affects this project.

If adapting an existing repository, inspect its current instructions first. Preserve working project rules and conventions; do not replace them merely to match this template. If the selected host cannot discover the canonical file, use a supported short adapter or explicitly provide the relevant instructions in task context.

## Project context

Read the project brief, README, architecture notes, decisions and relevant specifications before making substantial changes. Follow project-local instructions as the authority for the project's stack, conventions, permissions, testing and deployment boundaries.

## Required engineering references

Map these references to existing project-owned documents or concise adapted guidance. Preserve one source of truth; do not create duplicate files solely to match these example names. Each path must point to content the selected agent can actually access.

- **Design authority:** [project design system/specification path, or reason a separate specification is unnecessary]. Consult it for interface work; keep the ForgeKit Agent Design Guide available as the method reference.
- **Known-failure register:** [project known-failures path or equivalent]. Consult relevant entries before work in affected areas and record meaningful verified lessons after fixes.
- **Safe engineering rules:** [project instructions or safety guide incorporating applicable Make No Mistakes rules]. Include inspection, scope control, truthful verification, full-diff review, least privilege and stop/approval conditions.
- **Quality gates:** [project quality guide/checklist and actual commands]. Classify checks as baseline, conditional or optional diagnostics; state evidence and failure policy.
- **Security and supply chain:** [project security/data-handling policy]. Record applicable data classification, trust boundaries, permissions, secret handling, dependency/CI review and incident/recovery expectations.
- **Agent workflow, product intent and compatibility:** [project brief/README or product charter; adapted Inspect → Plan → Implement → Verify → Report workflow; selected agent, client/surface and version; verified instruction/skill paths; selected skills and their evidence states]. Use the applicable AI Agent Guide and First Project Workflow as references. Do not claim support or loading from file presence alone.

For each reference, identify whether it is adopted, an existing equivalent, or blocked. Record the path and how discovery was verified. Do not use "not applicable" to waive core safety, quality or security controls; scale their implementation to project risk. A separate adoption record is optional and should be created only when it adds useful traceability.

## Mandatory working rules

1. Follow the project's approved requirements and decisions. Do not silently change scope.
2. Inspect the existing repository and working-tree changes before editing.
3. Separate confirmed facts, assumptions, recommendations and unknowns.
4. Verify unfamiliar or version-sensitive information against current primary sources.
5. Plan substantial or risky work before implementation.
6. Make the smallest complete change and avoid unrelated refactors.
7. Add meaningful tests for new behavior and regression tests for defects.
8. Run applicable checks and inspect the full diff before completion.
9. Never hide test, build, security or CI failures to make a result appear successful.
10. Protect secrets, personal data and production systems. Use least privilege.
11. Request approval before destructive, irreversible, costly or externally visible operations unless that exact action was explicitly authorized.
12. Report what changed, what was actually verified, what was not verified and any remaining risk.
13. Consult the project’s known-failure register before work touching an area or workflow covered by a relevant lesson; update it after a meaningful, verified failure when the cause and prevention are established.
14. For interface changes, follow the project’s design authority and verify relevant rendered states, responsiveness, keyboard use and accessibility; do not impose another product’s visual style.
15. Apply the project’s documented quality gates. Run the applicable commands, record actual results and disclose blocked or skipped checks; never invent a pass.
16. Apply project-specific security and supply-chain controls to data, permissions, secrets, dependencies, CI and external integrations. Use least privilege and review third-party inputs before installation or execution.
17. Select only skills whose triggers apply and distinguish discovery, reading, native loading, invocation and manual application.

## Project-specific requirements

- Primary users and use cases:
- Chosen languages/platforms (if already decided):
- Architecture constraints:
- Security/privacy requirements:
- Testing and release expectations:
- Deployment environments and approval boundaries:
- Documentation and issue-tracking conventions:

## Tool policy

List permitted tools, permission levels, environments and actions requiring approval. Never place credentials here.

## Definition of done

A task is complete only when acceptance criteria are met, relevant verification has run, the complete diff is reviewed and limitations are reported.
