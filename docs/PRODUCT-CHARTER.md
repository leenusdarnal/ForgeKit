# ForgeKit Product Charter

## Purpose

ForgeKit is a reusable, language-agnostic, framework-agnostic, cloud-agnostic and AI-agent-agnostic engineering guide for starting, building, verifying, releasing and maintaining software projects with AI coding agents.

Its primary purpose is to help people and AI agents work with sound engineering discipline across different repositories and technology choices. ForgeKit is guide-first: it provides principles, workflows, skills, checklists and adaptable templates rather than prescribing an application scaffold or a mandatory technology stack.

## Product hierarchy

ForgeKit has one core and may have supporting extensions.

### Core: project engineering guidance

The core product is the reusable project lifecycle guidance:

1. Understand the problem, users, outcomes and constraints.
2. Inspect the repository and existing environment.
3. Select technologies based on evidence and project requirements.
4. Define behavior, data boundaries and architecture.
5. Configure the chosen AI agent and its permissions.
6. Plan small, verifiable delivery slices.
7. Implement incrementally.
8. Test, review and verify the result.
9. Release and operate responsibly.
10. Maintain, hand over or retire the project safely.

The core must remain useful even when a user does not use any evaluation feature, benchmark, external service, MCP integration or particular coding agent.

### Supporting extension: agent-work evaluation

Evaluation is a supporting capability that can assess how well an AI agent follows the engineering practices ForgeKit recommends. It may examine correctness, regression coverage, security, maintainability, scope discipline, verification evidence and delivery quality.

Evaluation must derive its criteria from the core engineering principles and must not redefine ForgeKit's purpose as ranking coding agents. Comparative results are contextual to the tasks, repositories, environments, permissions and evidence used. They must not be presented as universal agent rankings.

Evaluation must remain optional. It must not add mandatory setup, runtime dependencies, paid services or external accounts to the project-starting workflow.

## Non-goals

ForgeKit is not intended to become:

- a programming language, framework or application boilerplate;
- a mandatory stack, hosting provider or cloud platform;
- a coding agent or autonomous replacement for project ownership;
- a vendor-specific agent benchmark or leaderboard as its primary product;
- a requirement to connect paid tools, MCP servers or external accounts;
- a promise that software can be made perfectly bug-free.

## Invariants

All additions and changes should preserve these invariants:

- **Technology neutrality:** recommendations are selected from requirements and verified trade-offs, not hard-coded preferences.
- **Agent neutrality:** workflows are adaptable to different agents and their actual capabilities.
- **Human ownership:** people retain responsibility for requirements, consequential decisions and release approval.
- **Evidence over assertion:** important claims and completion reports must be supported by inspectable evidence.
- **Proportionate engineering:** prefer the smallest maintainable approach that satisfies the need.
- **Safe autonomy:** destructive, irreversible, costly or externally visible actions require appropriate authorization.
- **Honest limitations:** distinguish verified, implemented-but-unverified, blocked and deferred work.
- **Optional extensions:** evaluation and integrations must not be prerequisites for using the core guide.

## Decision test for proposed features

Before adding a feature, documentation set, integration or workflow, ask:

1. Does it make project delivery safer, clearer, more maintainable or more verifiable?
2. Does it preserve language, framework, cloud and agent neutrality?
3. Is it actionable and reusable across different projects?
4. Is its value clear without requiring a specific vendor, paid service or account?
5. Does it add complexity that is justified by the user outcome?
6. If it belongs to evaluation or another extension, is that boundary explicit and is the core still independently useful?

A proposal that weakens these invariants should be revised or rejected.

## Positioning statement

**ForgeKit helps people and AI coding agents build software properly, regardless of the technology or agent they choose.** Its guides establish the engineering process; optional evaluation capabilities help determine whether that process was followed.
