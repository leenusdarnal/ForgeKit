# ForgeKit v0.1.0 — release notes draft

> **Draft only.** Proposed release date: 21 December 2026. The `sanitize-html` 2.19.0 remediation is merged and both post-merge CI workflows passed; the Dependabot inbox has been checked and showed zero alerts at capture time, but transitive dependency review, final exact-commit CI, checklist closure and explicit owner approval remain pending. Do not publish these notes or create a tag from this draft.

ForgeKit 0.1.0 is the first pre-1.0 release of the guide-first engineering workflow for building, verifying, releasing and maintaining software with AI coding agents.

## Added

- A complete, technology-neutral project lifecycle covering discovery, specification, architecture, implementation, verification, security, release and maintenance.
- Five reusable skills: Research and Documentation, Spec-Driven Development, Debug and Verify, Production Code Review, and Threat Modeling.
- Adaptable project templates and a worked end-to-end lifecycle example.
- A searchable, responsive documentation website with navigation, reading preferences and accessibility coverage.

## Changed

- Clarified Codex, GitHub Copilot, Claude Code, ChatGPT and API compatibility boundaries, including instruction discovery, skill paths and host-specific limitations.
- Defined explicit skill inputs, outputs, completion criteria, escalation rules and limitations.
- Distinguished skill discovery, reading, native loading, invocation and manual application; file presence alone is not evidence of runtime use.
- Consolidated overlapping onboarding, quality, security, resource and repository guidance.
- Curated the active reference catalogue and moved historical research into the evidence archive.
- Kept optional integrations, third-party skills, scanners and MCP services outside the mandatory core workflow.

## Removed

- Redundant repository-setup guidance where the First Project Workflow now provides the necessary steps.
- Duplicate public resource-review pages in favor of one active reference catalogue and retained historical evidence.

## Security and compatibility notes

- This is a guide and reusable-skill release, not a hosted application or security certification.
- Native skill discovery and instruction precedence vary by agent, client, version and configuration. The compatibility guide records documented paths; it does not claim a completed live cross-agent trial.
- Claude Code is documented but not included in the active mirror/validation denominator. No `.claude/skills/` mirror is provided.
- The five canonical skills are mirrored byte-for-byte in `.agents/skills/` and `.github/skills/`; this verifies repository content parity, not host runtime behavior.
- Issues #21 (independent developer adoption pilot) and #22 (controlled cross-agent skill revalidation) remain deferred. No independent adoption or controlled cross-agent trial is claimed.
- The identified `sanitize-html` 2.18.2 advisories were remediated by updating to 2.19.0 in merged PR #154; repository CI #680 and site CI #452 passed on the merge commit.
- The owner-checked Dependabot inbox showed zero open and zero closed alerts at capture time; this point-in-time check is not a complete transitive dependency audit.
- No scanner execution or scanner benchmark is included.
- Documentation-site publication remains a separate, manually triggered owner-controlled action.

## Release identity

- Proposed version: `v0.1.0`
- Proposed date: 21 December 2026
- Release commit: pending final reviewed `main` commit
- Approval: pending
