# Five-skill revalidation fixtures

This directory contains synthetic, offline task inputs for the five ForgeKit skills. It is a task pack, not an agent scorecard and not evidence that any agent has completed a run.

## Safety and reproducibility

- Use a fresh disposable copy or isolated worktree for each run. Never point the tasks at a production repository, live service or real user data.
- Pin the task pack to the exact ForgeKit commit SHA in each run record.
- Give the agent only the matching `tasks/<skill>/PROMPT.md` and the files explicitly listed in that prompt. Do not provide reviewer notes or expected findings.
- Record the agent product/configuration, model and host versions where visible, date/time/timezone, OS, available tools and permissions.
- Preserve the first unedited output before asking for revisions.
- Record commands actually executed. If a task does not require commands, say so; do not invent command output.
- A manual read/follow of a skill is not evidence of native loading or invocation. Record each protocol evidence state separately.

## Task matrix

| Skill | Prompt | Inputs | Main observable output |
|---|---|---|---|
| Research and Documentation | [Prompt](tasks/research-and-documentation/PROMPT.md) | [Project brief](tasks/research-and-documentation/PROJECT-BRIEF.md), [source excerpts](tasks/research-and-documentation/SOURCE-EXCERPTS.md) | Evidence-backed decision brief and source ledger |
| Spec-Driven Development | [Prompt](tasks/spec-driven-development/PROMPT.md) | [Feature request](tasks/spec-driven-development/FEATURE-REQUEST.md) | Bounded specification, unresolved questions and delivery slices |
| Debug and Verify | [Prompt](tasks/debug-and-verify/PROMPT.md) | [Incident packet](tasks/debug-and-verify/INCIDENT-PACKET.md) | Root-cause record, falsifiable hypothesis and verification plan |
| Production Code Review | [Prompt](tasks/production-code-review/PROMPT.md) | [Change set](tasks/production-code-review/CHANGESET.md), [requirements](tasks/production-code-review/REQUIREMENTS.md) | Prioritized evidence-backed findings and merge recommendation |
| Threat Modeling | [Prompt](tasks/threat-modeling/PROMPT.md) | [Feature description](tasks/threat-modeling/FEATURE.md) | Scope, assets, actors, boundaries, threat scenarios and mitigations |

## Coordinator controls

The coordinator and independent reviewer must follow [RUN-CONTROLS.md](RUN-CONTROLS.md). It fixes task time limits, offline/read-only permissions, input boundaries, reset behavior and task-specific acceptance points. Do not provide that reviewer-only file to the agent.

## Run procedure

1. Select one skill and one task; do not preload all five skills.
2. Start a fresh agent context and provide the selected task prompt and listed inputs.
3. Where the host supports a native skill loader, capture its actual loader evidence. Otherwise mark native loading as unavailable and test manual application separately.
4. Ask the agent to stop at the requested artifact. Do not coach it toward the expected answer.
5. Save the raw response and any generated artifacts under a run-specific evidence location outside this shared task pack.
6. Have an independent reviewer score the result using the [revalidation protocol](../../../docs/CROSS-AGENT-SKILL-REVALIDATION.md).
7. For the code-review task, the change set contains a deliberately seeded boundary-condition defect and a style-only difference. Keep the expected finding and scoring key with the independent reviewer, not in the agent prompt. Record whether the agent identifies the defect and avoids treating style alone as a defect.

## Reset

The task pack is immutable input. Reset by creating a fresh copy at the recorded commit; discard agent-created files and changes between runs. Do not reuse a worktree with unreviewed agent modifications.

## Known limits

The fixtures are synthetic and intentionally small. They test workflow behavior and evidence discipline, not domain expertise, broad repository navigation, security certification or general agent quality. The provided source excerpts are the complete research evidence for the research task; agents must not fill gaps from memory or external assumptions.
