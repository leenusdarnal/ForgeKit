# First Project Workflow

This is the shortest practical path for using ForgeKit on a new or existing software project. For the full lifecycle and rationale, see [Project Starter Guide](PROJECT-STARTER-GUIDE.md). ForgeKit's purpose and boundaries are defined in the [Product Charter](PRODUCT-CHARTER.md).

## Choose the smallest reading set

Start with the repository's own instructions and inspect the actual project before loading broad guidance. Use this matrix to find the smallest useful ForgeKit context; follow links only when the task needs them.

| Task | Read first | Add when relevant | Usually skip |
|---|---|---|---|
| New project | Product Charter, this workflow, Project Brief and Agent Instructions templates | Project Starter Guide for substantial work; Kickoff Prompt after the brief and instructions exist | Full lifecycle guide for a trivial prototype |
| Existing project adopting ForgeKit | Project README, existing agent instructions, relevant specifications and current repository state; [Agent Design Guide](AGENT-DESIGN-GUIDE.md) and [Known Failures](KNOWN-FAILURES.md) are required adoption references | Preserve or establish a project-owned design source and known-failures register; compatibility guide when adapting instructions or skills | Rewriting working project rules just to match ForgeKit templates; copying ForgeKit-specific incidents as if they occurred locally |
| Bug fix | Project instructions, affected implementation and tests, linked issue or reproduction | Debug and Verify skill; security guidance if a trust boundary is involved | Project setup and design guidance when the fix does not affect them |
| User-interface change | Project instructions, affected screens/components, existing tokens and design conventions | [Agent Design Guide](AGENT-DESIGN-GUIDE.md) for agent-led implementation; Design Playbook; Interface Design Guide for information architecture, interaction, motion or data visualization; [human-facing Design Specification Guide](DESIGN-SPECIFICATION-GUIDE.md) for review; existing project design specification if present | Full starter lifecycle for a small visual correction |

A project may keep operational rules in `AGENTS.md` (or the filename its agent actually recognizes) and visual decisions in `DESIGN.md` or an equivalent existing design-system document. These serve different purposes: operating instructions explain how to work in the repository; a design specification explains how the product should look and behave. Neither filename is mandatory for every project. Do not create a second source of truth when equivalent guidance already exists.

For UI work, inspect the project's existing design system before proposing new tokens or components. Read ForgeKit's design guidance as a method, not as a style to copy. A small UI fix needs only the relevant existing conventions; a substantial cross-screen design effort may justify a concise, project-owned design specification. When one is needed and no equivalent exists, start from the optional [DESIGN.md template](../templates/DESIGN.md) and follow the [Project Design Specification Standard](DESIGN-SPECIFICATION-STANDARD.md). The [Project Design Specification Guide](DESIGN-SPECIFICATION-GUIDE.md) explains how to review and approve the result. Do not create a specification for backend-only work, a one-off correction or a project whose existing design source already answers the task.

## Required adoption baseline

Every ForgeKit adoption includes both design guidance and known-failure memory, alongside the project’s operating instructions and relevant skills:

- **Design:** Read the [Agent Design Guide](AGENT-DESIGN-GUIDE.md). Identify and preserve the project's existing design system or specification. If shared decisions are missing and the project needs them, create or adapt one concise project-owned `DESIGN.md` (or equivalent) and link it from the canonical agent instructions. Do not copy ForgeKit's site-specific visual style or create duplicate sources of truth. Backend-only projects retain the guide as a reference without inventing UI rules.
- **Known failures:** Read [Known Failures and Engineering Lessons](KNOWN-FAILURES.md). Identify or establish a lightweight project-owned known-failures register (or equivalent existing source), link it from the canonical agent instructions, and require agents to consult relevant lessons before affected work. Carry over only lessons that actually apply; ForgeKit-specific incidents are not automatically project incidents. Add or update entries only for meaningful, verified failures, recording the trigger, observed failure, established cause, prevention and verification.

Treat both as adoption deliverables: report the existing or resulting project-owned source, where agents discover it, and any gaps intentionally left open. Do not duplicate documents when an equivalent authoritative source already exists.

## The first 60–90 minutes

The time is a planning aid, not a service-level promise. Actual effort depends on project size and uncertainty.

### 1. Prepare the project context

- For a new repository, choose its owner, visibility, licence, default branch and initial access controls; record consequential choices in the project brief or README.
- Create or inspect the repository.
- Read its README, instructions, source tree, dependency manifests, tests, scripts, CI and recent changes.
- For a new project, copy and complete the [Project Brief](../templates/project-brief.md). For an existing project, use its current documentation and instructions as the baseline; update or create a brief only when scope, ownership or important context is missing or disputed. Record that delta without duplicating the repository inspection.
- Record confirmed facts separately from assumptions and open questions. For a third-party dependency, hosted service, agent skill, API or MCP integration that may actually be adopted, use the optional [Resource Evaluation Record](../templates/resource-evaluation.md) to check its exact source, licence, maintenance, permissions, data flow and cost.
- Before accepting a proposed solution, describe the current task or workaround, who experiences it, how often it occurs, the consequence or severity, what evidence supports it, and the baseline or observable outcome that would demonstrate improvement. Label assumptions and hypotheses; do not turn a suggested feature into a requirement before the problem is understood.

**Output:** an agreed problem, users, outcomes, scope, non-goals and constraints, grounded in either a new brief or the existing project's authoritative sources.

### 2. Set the agent's operating rules

- Inspect the repository's current agent instructions and precedence before changing anything.
- For a new project, adapt [Agent Instructions](../templates/agent-instructions.md) into the instruction location recognized by the chosen agent.
- For an existing project, preserve its working instructions; update the canonical source only to resolve a demonstrated gap. Keep one canonical set of project rules under version control and use short host-specific adapters only when required.
- Check [AI Agent Compatibility](AI-AGENT-COMPATIBILITY.md) for instruction discovery, skill support and permission differences.
- Give the agent only the tools and access needed for the task.

**Output:** one identified canonical project instruction source, verified discovery path for the selected agent, and an understood permission boundary—without replacing functioning local rules.

### 3. Choose the relevant skills

Select only the workflows needed for this task. ForgeKit's five skills cover research, specification, debugging, production review and threat modeling; their triggers, inputs, outputs and limits are defined in the [Skill Usage and Quality Contract](SKILL-USAGE-AND-QUALITY.md).

For native skill discovery, copy only the selected skill directories from ForgeKit's `skills/` into the project skill path documented for the chosen host in [AI Agent Compatibility](AI-AGENT-COMPATIBILITY.md). Do not assume the canonical `skills/` directory is automatically discovered by every agent.

Do not treat the skills as a checklist. Explain why each selected skill applies. Distinguish discovery, reading, native loading, invocation and actual application; do not claim a skill was used merely because its file exists. If native loading is unavailable, keep the relevant `SKILL.md` available in the repository and explicitly provide it or ask the agent to read and apply it. Report that as manual application, not native loading or invocation.

**Output:** the relevant skill names, why they apply and how their instructions will be used.

### 4. Run the kickoff

Copy [Project Kickoff Prompt](../templates/project-kickoff-prompt.md) into the selected agent after providing the brief and repository instructions.

The agent should first inspect and report; it should not immediately modify files.

**Expected first response:**
- repository and project summary;
- confirmed facts, assumptions and unknowns;
- risks and required owner decisions;
- research findings where needed;
- proposed architecture and trade-offs;
- phased plan with acceptance criteria and verification.

Use [Project Plan](../templates/project-plan.md), [Feature Specification](../templates/feature-spec.md) and [Decision Record](../templates/decision-record.md) as needed. Keep a simple traceability chain from brief outcomes to requirements, acceptance criteria, delivery slices and verification evidence. Use stable local IDs when work spans multiple artifacts (for example OUT-01 → REQ-01 → AC-01 → SLICE-01 → TEST-01). The [worked lifecycle example](../examples/end-to-end-project-lifecycle.md) demonstrates this relationship. Do not create paperwork for a trivial change.

### 5. Approve a bounded first slice

Choose one small, meaningful outcome. Confirm its acceptance criteria, dependencies, verification and rollback. Approve material architecture or scope choices before implementation.

**Output:** a bounded task with observable success conditions.

### 6. Implement, verify and report

Have the agent work in small slices, add regression tests, run applicable checks and inspect the complete diff. Apply the [Quality Gates](QUALITY-GATES.md) and [Make No Mistakes Standard](MAKE-NO-MISTAKES.md).

Complete the [Verification Report](../templates/verification-report.md) with exact commands, results and evidence. Clearly identify checks not run and why.

Before release, use the [Release Checklist](../templates/release-checklist.md). For operational ownership changes, use the [Project Handover](../templates/project-handover.md).

## Template selection guide

| Artifact | Use it when | Minimum useful output |
|---|---|---|
| Project Brief | Starting a project or resetting unclear scope | Problem, users, outcomes, non-goals, constraints |
| Resource Evaluation Record | Considering a third-party dependency, hosted tool, skill, API or MCP server | Exact source/version, project fit, licence, data handling, permissions, cost, pilot evidence and rollback |
| Agent Instructions | Setting up an agent in a repository | Rules, tools, approvals, definition of done |
| Project Kickoff Prompt | Starting work with the agent | Inspection, questions, proposal and plan |
| Feature Specification | A feature has meaningful behavior or risk | Requirements, edge cases, acceptance criteria |
| Project Plan | Work spans multiple slices or dependencies | Sequence, owners, risks, evidence |
| Decision Record | A consequential choice needs traceability | Options, rationale, consequences, revisit trigger |
| Bug Report | Recording a reproducible defect for investigation | Expected and actual behavior, reproduction, environment and evidence |
| Verification Report | Work is ready for review or completion | Actual checks, results, evidence, limitations |
| Release Checklist | Preparing an authorized release | Release scope, required checks, migration, rollback and approval |
| Project Handover | Transferring project or operational ownership | Current state, responsibilities, access, risks and outstanding work |
| Maintenance Review | Performing a scheduled or risk-triggered maintenance review | Dependency, security, backup, operational and ownership findings |
| Project Retirement | Archiving or decommissioning a project | Data disposition, access revocation, service shutdown and retained evidence |

Do not fill every template by default. Use the smallest set that makes the work understandable, safe and verifiable.

## Stop and ask the owner before

- a material change to approved scope or architecture;
- deletion, overwrite or migration of valuable data;
- destructive, irreversible, costly or externally visible operations;
- changes to production access, permissions or infrastructure;
- accepting a material security, privacy or data-integrity risk.

Routine reversible work already covered by an approved plan does not need repeated approval.

## Definition of a good kickoff

The first session is successful when the agent has correctly understood the project, surfaced material uncertainty, proposed a proportionate approach and identified how the first slice will be verified. A large generated code change is not the goal of the kickoff.
