# First Project Workflow

This is the shortest practical path for using ForgeKit on a new or existing software project. For the full lifecycle and rationale, see [Project Starter Guide](PROJECT-STARTER-GUIDE.md). ForgeKit's purpose and boundaries are defined in the [Product Charter](PRODUCT-CHARTER.md).

## Choose the smallest reading set

Start with the repository's own instructions and inspect the actual project before loading broad guidance. Use this matrix to find the smallest useful ForgeKit context; follow links only when the task needs them.

| Task | Read first | Add when relevant | Usually skip |
|---|---|---|---|
| New project | Product Charter, this workflow, Agent Instructions template and the six-control adoption baseline below | Project Brief and Kickoff Prompt as needed; Project Starter Guide for substantial work | Full lifecycle guide and extra artifacts for a trivial prototype |
| Existing project adopting ForgeKit | Project README, existing agent instructions, specifications and current repository state; apply the six-control adoption baseline below | Map existing equivalents first; add only missing controls and host-specific adapters | Rewriting working project rules or copying ForgeKit-specific incidents as if they occurred locally |
| Bug fix | Project instructions, affected implementation and tests, linked issue or reproduction | Debug and Verify skill; security guidance if a trust boundary is involved | Project setup and design guidance when the fix does not affect them |
| User-interface change | Project instructions, affected screens/components, existing tokens and design conventions | [Agent Design Guide](AGENT-DESIGN-GUIDE.md) for agent-led implementation; Design Playbook; Interface Design Guide for information architecture, interaction, motion or data visualization; [human-facing Design Specification Guide](DESIGN-SPECIFICATION-GUIDE.md) for review; existing project design specification if present | Full starter lifecycle for a small visual correction |

A project may keep operational rules in `AGENTS.md` (or the filename its agent actually recognizes) and visual decisions in `DESIGN.md` or an equivalent existing design-system document. These serve different purposes: operating instructions explain how to work in the repository; a design specification explains how the product should look and behave. Neither filename is mandatory for every project. Do not create a second source of truth when equivalent guidance already exists.

For UI work, inspect the project's existing design system before proposing new tokens or components. Read ForgeKit's design guidance as a method, not as a style to copy. A small UI fix needs only the relevant existing conventions; a substantial cross-screen design effort may justify a concise, project-owned design specification. When one is needed and no equivalent exists, start from the optional [DESIGN.md template](../templates/DESIGN.md) and follow the [Project Design Specification Standard](DESIGN-SPECIFICATION-STANDARD.md). The [Project Design Specification Guide](DESIGN-SPECIFICATION-GUIDE.md) explains how to review and approve the result. Do not create a specification for backend-only work, a one-off correction or a project whose existing design source already answers the task.

## Required adoption baseline

Every new or existing project adopting ForgeKit must establish or map these six controls. The controls may be covered by existing authoritative documents and practices; do not create duplicate files just to match ForgeKit filenames. A control is not adopted merely because a guide was read, copied or mentioned in a generated prompt. The canonical project instructions must make the relevant guidance discoverable and operational.

1. **Project instructions and agent compatibility**
   - Identify one canonical, version-controlled project instruction source and the selected agent, client/surface and version.
   - Verify the agent's documented instruction and skill discovery paths, precedence, permissions and limitations. Use the [AI Agent Compatibility](AI-AGENT-COMPATIBILITY.md) guide; add only short host-specific adapters when needed.
   - Verify in an actual agent session that the instructions were discovered and applied. Do not infer this from a filename or file's presence.

2. **Design guidance**
   - Read the [Agent Design Guide](AGENT-DESIGN-GUIDE.md) and inspect the project's actual screens, design system, tokens, shared components, responsive behavior and accessibility conventions.
   - Preserve the existing project-owned design authority. Create or adapt one concise DESIGN.md (or equivalent) only when shared decisions are missing and the product needs them; link the source from canonical agent instructions.
   - Apply the guide to interface work. Backend-only projects keep the guide available without inventing UI rules. Do not copy ForgeKit's site-specific visual style or create a competing design source.

3. **Known-failure memory**
   - Read [Known Failures and Engineering Lessons](KNOWN-FAILURES.md). Identify or establish a lightweight project-owned register or equivalent existing source and link it from canonical agent instructions.
   - Require agents to consult relevant entries before changing affected code, tools or workflows.
   - Carry over only lessons that genuinely apply. ForgeKit-specific incidents are not project incidents. After a meaningful verified failure, record its trigger, observed failure, established cause, prevention and verification. Keep the register distinct from raw logs and the issue tracker.

4. **Safe engineering practice**
   - Read the [Make No Mistakes Standard](MAKE-NO-MISTAKES.md) and adapt its applicable rules into the canonical project instructions: inspect before acting; distinguish facts from assumptions; plan risky work; make the smallest complete change; test actual behavior and failure paths; never hide failures; protect data and access; review the full diff; report limitations honestly; and stop when unsafe or unauthorized.
   - Link the source or an existing equivalent. Do not duplicate the whole guide when a concise project-specific rule set is enough.

5. **Project quality gates**
   - Read [Quality Gates](QUALITY-GATES.md) and map the project's real checks into **baseline**, **conditional** and **optional diagnostic** categories.
   - Record actual commands, required evidence and CI/owner policy in the existing project documentation or canonical instructions. Select checks relevant to the stack and risk: formatting/static analysis, type/build, unit/integration/e2e tests, accessibility for UI, security/dependency review, migrations, release and operational smoke tests where applicable.
   - Do not invent commands or thresholds, make diagnostics universal merge blockers, or require unreliable checks without a clear remediation owner. A check is complete only when it actually runs and its result is recorded.

6. **Security and supply-chain controls**
   - Read [Security and Supply-Chain Guidance](SECURITY-AND-SUPPLY-CHAIN.md) and map assets, data sensitivity, trust boundaries, actors, privileged actions, permissions, secrets, dependencies, CI, retention/deletion, backup/recovery and incident response needs.
   - Apply least privilege and validate untrusted inputs. Review dependencies, CI actions and integrations proportionately; do not expose production secrets to untrusted code.
   - Before adopting a third-party dependency, hosted service, external skill, plugin, API or MCP integration, use the [Resource Evaluation Record](../templates/resource-evaluation.md) proportionately to review provenance, immutable revision, licence, permissions, data flow, maintenance, cost, compatibility and rollback. Do not install or execute a tool merely because it is recommended.

### Conditional guidance and skills

The six controls above are the minimum adoption baseline. Other ForgeKit guidance is selected by project needs and task triggers, not copied wholesale:

- Use [Architecture](ARCHITECTURE.md) and [Stack Selection](STACK-SELECTION.md) for material architecture or technology decisions.
- Use the [Skill Usage and Quality Contract](SKILL-USAGE-AND-QUALITY.md) to select only applicable skills and record whether each was discovered, read, natively loaded, invoked or manually applied. Do not claim native support or successful application without evidence.
- Use specification, research, debugging, production review and threat-modeling skills when their documented triggers apply. Preserve each selected skill's safeguards and completion criteria.
- Use migration, release, handover, maintenance and retirement guidance when the project reaches those lifecycle activities.
- Add performance, observability, accessibility, reliability or compliance work when the product's actual requirements and risks justify it.

### Adoption verification

Before reporting adoption complete, provide a concise matrix for the six controls with:
- status: **Adopted**, **Existing equivalent**, or **Blocked**;
- the project-owned file/path or authoritative equivalent;
- the canonical instruction entry or adapter that links to it;
- evidence that the selected agent can discover and access it;
- any unresolved gap, owner decision or deferred action.

Do not use "Not applicable" to waive core safety, quality or security controls; scale their implementation to project risk. A design-specification file may be unnecessary where no interface exists or an existing design source already governs it, but design guidance must remain discoverable. A separate adoption record is optional for a small project and should be created only when it adds useful traceability.

Skills have separate evidence states: discovered, read, loaded, invoked and applied. A file's presence does not prove any later state. Quality gates must map to real commands and their actual results; a green build does not prove every conditional gate was run. Do not claim cross-agent compatibility, independent validation or release readiness unless the relevant work was performed and evidenced.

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
