# Changelog

All notable, user-visible changes to ForgeKit are recorded here. See the [release policy](docs/RELEASE-POLICY.md) for versioning and release requirements.

## Unreleased

### Maintenance

- Completed the final implementation and UI-audit closure on 29 December 2026. PRs #209–#211 delivered the Engineering Workbench adoption experience, homepage/navigation refinements and final search/UI fixes. Repository CI and documentation-site CI passed on merge commit `0f384f64b908985c4e7a0bff8a4f90698ac6abe8a6ca3c3982a3d94fd5bb56b4`; the Pages deployment job succeeded. The final baseline reconciliation and evidence are recorded in `docs/evidence/2026-12-29/FINAL-BASELINE-VERIFICATION.md`. ForgeKit remains in maintenance mode.

- Reworked the root `AGENTS.md` into the first-contact entry point for agents: orientation sequence, correct adoption-baseline routing, maintenance-only scope, approval boundaries and change-specific verification; aligned the README start-here path and corrected the stale workflow anchor (PR #215).
- Refined first-contact instructions to verify agent instruction discovery and nested instruction scope, inspect pre-existing/untracked changes safely, use the approved site design baseline accurately, and verify required CI checks on the exact PR head. Added regression tests for these first-contact contracts (PR #216).
- Clarified instruction authority, action-specific permissions, out-of-scope findings and automated enforcement. Consolidated host-agnostic instruction guidance and removed vendor-specific adapters and compatibility claims.
- Removed the named-provider preference from the Engineering Workbench adoption flow and generated prompt; made skill-environment revalidation guidance provider-neutral while preserving dated compatibility reports as historical evidence.

### Added

- Added the Engineering Workbench as a searchable, interactive project-planning and ForgeKit-adoption workspace, including project brief, requirements, architecture, implementation planning, agent tasks, adoption guidance and release checklist tools. Draft work is stored locally in the browser; the Workbench is an optional companion to the canonical Markdown guidance.
- Added a lightweight, evidence-backed known-failures guide; wired it into contributor instructions, README navigation and the documentation catalogue, with a verified lesson from PR #196.
- Strengthened the project starter across PRs #187, #190, #192 and #195: evidence-led problem framing, traceable sources and limitations, affected-user context, explicit new/existing/unclear paths, preservation of working behavior and instructions, and proportionate artifact selection.
- Added three practical component-state contracts (asynchronous retry, clipboard feedback and CSV parsing) with triggers, success/failure recovery, accessibility behavior and explicit verification criteria; documented that these are guidance examples, not tested implementations.
- Expanded the Engineering Workbench adoption assessment into a six-control, evidence-backed baseline covering agent compatibility, design, known-failure memory, safe engineering, quality gates and security/supply chain. Added ForgeKit source revision/date tracking, conditional practice selection and a six-row adoption matrix; aligned the First Project Workflow and Agent Instructions template while preserving project-local sources of truth (PR #214).
- Continued the Refactoring UI design work from PR #183 in the dedicated Design Playbook Part 2 follow-up (typography, colour perception, familiar controls, nonlinear design scales, layered shadows, image composition and reference-learning guidance).
- Added an optional project-owned DESIGN.md template and a technology-neutral specification standard covering evidence confidence, primitive/semantic/component token layers, component contracts, responsive behavior, themes, motion, asset provenance and maintenance. Added agent-workflow links and a three-context desk validation record.
- Added a pre-implementation lessons checklist and explicitly kept the Round 1 research, Round 2 validation and checklist evidence out of the published documentation catalogue.
- Added distinct concise agent-facing and explanatory human-facing design specification guides, linked them from their respective entry points, and expanded browser, responsive and accessibility coverage for the published material.
- Added optional project-level typography-role and surface/elevation relationship maps to the DESIGN.md template, with regression coverage and explicit links to the existing Design Playbook to keep decision capture separate from general design instruction.
- Expanded the design guidance into a practical playbook with experience-direction framing, anti-generic design guardrails and a repeatable visual critique loop; connected it to optional project-brief and UI kickoff guidance.

### Changed

- Refined the documentation homepage, navigation and Workbench interaction design; improved global-search discovery of the Workbench and its core tasks; added feedback for malformed requirement identifiers without discarding user drafts; and aligned homepage hover and keyboard-focus states (PRs #210–#211).
- Aligned the README's AI Agent Guide description with the canonical skill-selection contract and strengthened project-brief prompts for traceable evidence, affected users and evidence limitations.

- Centralized skill selection and evidence in the Skill Usage and Quality Contract, kept host-specific discovery in the compatibility guide, and aligned README navigation with those canonical responsibilities (PRs #193 and #195).

- Strengthened AI-agent reuse-before-building guidance and test-first regression-debugging expectations (PR #162).
- Retired external URL monitoring and resource-link audits; replaced network checks with an offline, repository-wide no-outbound-Markdown policy. Preserved stable required CI check names (PRs #168–#169).
- Retired the external source directory and URL-audit workflows; extracted reusable problem-framing, context-pack hygiene and provenance-verification methods into core guidance, then removed the redundant vendor/source research archive and large URL ledgers.
- Removed outbound GitHub navigation and made external Markdown links and remote images non-clickable; expanded CI validation to reject external links across every Markdown file, including evidence and tests.
- Cached parsed Markdown during static prerendering, normalized search documents once between keystrokes, precomputed collection search text, removed duplicated excerpt text from the lazy search index, and reduced sticky-header compositing work.

## v0.1.0 — 2026-12-20

ForgeKit 0.1.0 is the first pre-1.0 release of the guide-first engineering workflow for building, verifying, releasing and maintaining software with AI coding agents.

### Added

- A complete, technology-neutral project lifecycle covering discovery, specification, architecture, implementation, verification, security, release and maintenance.
- Five reusable skills: Research and Documentation, Spec-Driven Development, Debug and Verify, Production Code Review, and Threat Modeling.
- Adaptable project templates and a worked end-to-end lifecycle example.
- A searchable, responsive documentation website with navigation, reading preferences and accessibility coverage.

### Changed

- Clarified Codex, GitHub Copilot, Claude Code, ChatGPT and API compatibility boundaries, including instruction discovery, skill paths and host-specific limitations.
- Defined explicit skill inputs, outputs, completion criteria, escalation rules and limitations.
- Distinguished skill discovery, reading, native loading, invocation and manual application; file presence alone is not evidence of runtime use.
- Consolidated overlapping onboarding, quality, security, resource and repository guidance.
- Curated the active reference catalogue and moved historical research into the evidence archive.
- Kept optional integrations, third-party skills, scanners and MCP services outside the mandatory core workflow.

### Removed

- Redundant repository-setup guidance where the First Project Workflow now provides the necessary steps.
- Duplicate public resource-review pages in favor of one active reference catalogue and retained historical evidence.

### Security and compatibility notes

- This is a guide and reusable-skill release, not a hosted application or security certification.
- Native skill discovery and instruction precedence vary by agent, client, version and configuration. The compatibility guide records documented paths; it does not claim a completed live cross-agent trial.
- Claude Code is documented but not included in the active mirror/validation denominator. No `.claude/skills/` mirror is provided.
- The five canonical skills are mirrored byte-for-byte in `.agents/skills/` and `.github/skills/`; this verifies repository content parity, not host runtime behavior.
- Issues #21 (independent developer adoption pilot) and #22 (controlled cross-agent skill revalidation) remain deferred. No independent adoption or controlled cross-agent trial is claimed.
- The identified `sanitize-html` 2.18.2 advisories were remediated by updating to 2.19.0 in merged PR #154; repository CI #680 and site CI #452 passed on the merge commit.
- The owner-checked Dependabot inbox showed zero open and zero closed alerts at capture time; this point-in-time check is not a complete transitive dependency audit.
- No scanner execution or scanner benchmark is included.
- Documentation-site deployment is automated on pushes to `main` after the complete site-validation job succeeds. Pull-request runs validate and build the site but do not publish it; the manual Pages workflow remains available as a fallback.
