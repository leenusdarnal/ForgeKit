# Skill Usage and Quality Contract

ForgeKit's five skills are reusable workflows, not promises that every AI agent supports a native skill runtime. Their content must remain useful when copied into a task, read as a file or loaded through an agent-specific skill mechanism.

## How to select a skill

Choose skills based on the task and risk, not because every task must invoke all five.

| Skill | Use when | Typical output |
|---|---|---|
| Research and Documentation | A decision depends on external, current or version-sensitive facts | Evidence-backed decision brief and source ledger |
| Spec-Driven Development | A project, substantial feature, refactor or migration needs definition | Requirements, acceptance criteria and delivery plan |
| Debug and Verify | A test, CI job, runtime or expected behavior fails | Root-cause record, minimal fix and verification evidence |
| Production Code Review | A change is approaching merge/release or needs independent review | Prioritized findings and merge/release recommendation |
| Threat Modeling | Sensitive data, privileged actions, external exposure or trust boundaries are involved | Threat register, mitigations and residual-risk record |

More than one skill may apply. For example, a security-sensitive feature may need specification, threat modeling and later production review. Keep the scope proportionate.

## Skill contract

Every ForgeKit skill must state five things explicitly:

1. **Inputs:** the context and evidence needed to apply the workflow responsibly.
2. **Outputs:** the artifact or decision record the workflow should produce.
3. **Completion criteria:** what must be true before the work can be called complete.
4. **Stop and escalate:** conditions that require clarification, approval or specialist attention.
5. **Not a substitute for:** boundaries that prevent the skill from being mistaken for another discipline or a formal assurance activity.

These sections complement the skill-specific workflow and safeguards. They do not replace them.

## Applying a skill across agents

For each selected skill, distinguish these states:

- **Discovered:** the agent found the skill or its path.
- **Loaded/read:** the agent accessed the skill instructions in its task context.
- **Invoked:** the agent explicitly started the skill using a supported runtime or followed the instructions directly.
- **Applied:** the work product shows the workflow was used and its relevant safeguards were followed.

Do not claim a later state based only on an earlier one. If the agent has no native skill runtime, it can still apply the workflow by reading the relevant `SKILL.md` and following it explicitly. Report that accurately; do not pretend native invocation occurred.

## Evidence and reporting

A skill-use record should identify:

- skill name and why it applies;
- how its instructions were discovered and accessed;
- whether it was natively invoked or applied manually from the file;
- the concrete output, decision or changed artifact it influenced;
- checks or evidence produced;
- limitations, skipped steps and unresolved risks.

Do not require a separate report for every trivial task. For routine work, a concise note in the task summary is enough. For consequential work, preserve the record in the relevant project artifact or verification report.

## Quality review for skill changes

When changing a skill, review:

- whether its trigger is clear and not overly broad;
- whether the workflow is actionable and ordered;
- whether inputs and outputs are realistic and proportionate;
- whether safety boundaries and escalation rules are explicit;
- whether completion can be checked from evidence;
- whether it overlaps with another skill without explaining the boundary;
- whether examples assume an unselected language, framework, cloud, shell or agent;
- whether internal links and referenced templates exist.

Keep skills concise enough to use during real work. Add detail only when it changes a decision, improves safety or makes the output more verifiable.

## What validation can and cannot prove

ForgeKit's repository validator checks the presence of required skill sections and valid skill metadata. It does not prove that an AI agent discovered, loaded, invoked or correctly applied a skill. Those behaviors require observation in the actual agent and environment; cross-agent validation remains a separate roadmap item.
