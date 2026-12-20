# First Project Workflow

This is the shortest practical path for using ForgeKit on a new or existing software project. For the full lifecycle and rationale, see [Project Starter Guide](PROJECT-STARTER-GUIDE.md). ForgeKit's purpose and boundaries are defined in the [Product Charter](PRODUCT-CHARTER.md).

## The first 60–90 minutes

The time is a planning aid, not a service-level promise. Actual effort depends on project size and uncertainty.

### 1. Prepare the project context

- For a new repository, choose its owner, visibility, licence, default branch and initial access controls; record consequential choices in the project brief or README.
- Create or inspect the repository.
- Read its README, instructions, source tree, dependency manifests, tests, scripts, CI and recent changes.
- Copy and complete [Project Brief](../templates/project-brief.md).
- Record confirmed facts separately from assumptions and open questions. For a third-party dependency, hosted service, agent skill, API or MCP integration that may actually be adopted, use the optional [Resource Evaluation Record](../templates/resource-evaluation.md) to check its exact source, licence, maintenance, permissions, data flow and cost.

**Output:** an agreed problem, users, outcomes, scope, non-goals and constraints.

### 2. Set the agent's operating rules

- Adapt [Agent Instructions](../templates/agent-instructions.md) into the instruction location recognized by the chosen agent.
- Keep one canonical set of project rules under version control.
- Check [AI Agent Compatibility](AI-AGENT-COMPATIBILITY.md) for instruction discovery, skill support and permission differences.
- Give the agent only the tools and access needed for the task.

**Output:** project instructions that the selected agent can actually discover, plus an understood permission boundary.

### 3. Choose the relevant skills

Use the skills as workflows, not as a checklist that must all run on every task.

| Need | Skill | When to use |
|---|---|---|
| Current facts, APIs, versions or technology choices | [Research and Documentation](../skills/research-and-documentation/SKILL.md) | External or version-sensitive facts matter |
| New project, substantial feature, refactor or migration | [Spec-Driven Development](../skills/spec-driven-development/SKILL.md) | Requirements and acceptance criteria need definition |
| Failed tests, CI, runtime errors or regressions | [Debug and Verify](../skills/debug-and-verify/SKILL.md) | Something fails or behaves unexpectedly |
| Pre-merge, pre-release or production readiness | [Production Code Review](../skills/production-code-review/SKILL.md) | Review actual changes and release risks |
| Sensitive data, privileged actions or internet-facing features | [Threat Modeling](../skills/threat-modeling/SKILL.md) | Identify assets, trust boundaries and credible threats |

Each skill defines the inputs it needs, outputs it should produce, completion criteria and escalation boundaries. See the [Skill Usage and Quality Contract](SKILL-USAGE-AND-QUALITY.md). Before claiming a skill was used, the agent must state whether it discovered the skill, read/loaded its instructions, invoked/applied its workflow and what evidence shows the workflow influenced the work. If the agent cannot prove automatic discovery or invocation, it must say so and use the skill instructions explicitly in task context. Do not confuse a file being present with a skill being loaded or applied.

**Output:** a short list of relevant skills and the reason each applies.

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
| Verification Report | Work is ready for review or completion | Actual checks, results, evidence, limitations |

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
