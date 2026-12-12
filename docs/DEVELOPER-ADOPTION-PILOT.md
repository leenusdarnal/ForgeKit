# ForgeKit Developer Adoption Pilot

## Purpose

Learn where developers who did not create ForgeKit struggle when applying it to a real project. Improve the guide only when observations show a recurring or consequential problem. This pilot evaluates practical use, not whether participants agree with the guide or prefer a particular AI agent.

## Pilot design

Start with **3–5 independent developers** who have not authored ForgeKit. Include a mix of experience levels and, where practical, different coding agents. A small first round is for finding usability problems, not claiming statistical significance.

Each participant should:

1. Bring a real project or a realistic, bounded task from one. Do not require a specific language, framework, hosting provider or agent.
2. Start from the public ForgeKit README and follow the normal "Start here" path without a guided tour.
3. Use ForgeKit to clarify the task, inspect the project, produce a plan and complete one small, reviewable implementation or verification task.
4. Work in their own environment. Do not share credentials, private source, production data or sensitive logs.
5. Think aloud where comfortable. The observer records what happened, not just opinions. Do not rescue the participant immediately; note the point at which help was needed, then clarify if they are blocked.
6. Complete the short feedback questions below immediately after the task.

Allow roughly 60–90 minutes for the first session. If the task cannot reasonably fit, record the reason and stop at a safe checkpoint rather than rushing or expanding scope.

## What to observe

Record concrete evidence for each dimension:

| Dimension | Evidence to capture |
|---|---|
| Discoverability | Could the participant find the next relevant guide, skill or template? Where did they look first? |
| Comprehension | Which instruction was unclear, ambiguous, contradictory or interpreted differently than intended? |
| Execution | Which steps were completed, skipped, repeated or required help? |
| Agent portability | Did the chosen agent discover and follow the instructions and skills as written? Record actual behavior, not assumed capability. |
| Practical value | Did the process expose risks, improve scope, tests or decisions, or prevent rework? Capture a concrete example. |

For every observed difficulty, record:
- the step and document involved;
- what the participant expected to happen;
- what they actually did or understood;
- the exact point of friction (quote only with permission);
- assistance required and time lost, if measurable;
- impact: cosmetic, minor delay, blocked task, or safety/correctness risk;
- whether it happened to one or multiple participants.

Also record task outcome, elapsed time, agent/runtime (if disclosed), relevant project context, commands actually run, test/verification outcome and any deviations from the intended process. Do not collect more personal or project information than needed.

## Participant feedback

Ask these questions without suggesting answers:

1. What were you trying to accomplish, and did you complete it?
2. At what point, if any, did you become unsure what to do next?
3. Which instruction, skill or template was hardest to understand or apply? What did you expect instead?
4. What did you skip, and why?
5. Where did the guide or agent behavior cause extra work, repetition or rework?
6. What part directly helped you make a better decision or avoid a mistake? Give an example.
7. If you could change one thing before using ForgeKit again, what would it be?
8. Would you use this workflow on another project? Why or why not?

Optional 1–5 ratings can be collected for ease of getting started, clarity and usefulness, but ratings are secondary to observed behavior and examples.

## Evaluation and decision rules

After each session, separate **observations**, **participant interpretations**, and **maintainer hypotheses**. Do not turn a single preference into a general requirement.

After the first 3–5 sessions:

1. Group repeated friction by root cause (for example, navigation, unclear terminology, missing decision guidance, agent-specific assumptions or an unusable template).
2. Rank each finding by severity, frequency, task impact and confidence in the evidence.
3. Fix safety/correctness risks immediately. Prioritize other changes when the same underlying problem recurs, or when one well-evidenced issue materially blocks task completion.
4. Prefer the smallest correction: clarify an existing instruction, improve navigation, adjust a template or add an example only when the observation demonstrates that it is needed.
5. Do not add a new guide, skill, tool or dependency solely because one participant requested it. Check whether existing guidance can be made clearer first.
6. Re-run the affected task or ask a later participant to verify the change. Record whether the friction disappeared, moved elsewhere or remained.
7. Publish a short findings summary with participant count, task types, observed patterns, changes made, unresolved issues and limitations. Anonymize participants unless they explicitly agree to be named.

## Minimal session record

Use one record per participant. Keep notes local/private unless the participant agrees to share them.

- Participant ID (not name):
- Date and session duration:
- Experience level (self-described, optional):
- Project/task summary (non-sensitive):
- Agent/runtime (optional; exact version only if observed):
- ForgeKit pages, skills and templates used:
- Task outcome and verification evidence:
- Friction observations (step, expectation, actual behavior, impact):
- Help/intervention required:
- Participant's one most valuable part:
- Participant's one highest-priority change:
- Follow-up needed:

## Exit criteria for this milestone

The first round is complete when:
- at least three independent developers have attempted a real or realistic bounded task;
- each session has an evidence-based record and participant feedback;
- findings are grouped and prioritized, with observations separated from opinions;
- every proposed change is linked to a finding, or explicitly deferred with a reason;
- the next iteration is limited to the highest-impact validated issues.

A successful pilot does not require every participant to finish every task. A blocked task is valuable evidence when the blocker and context are recorded honestly.

## Scope and privacy

Participation is voluntary. Explain the purpose and what notes will be retained before starting. Obtain permission before recording audio, video, screens or identifiable quotations. Do not ask participants to expose private repositories, credentials, customer data or production systems. Store notes securely, anonymize the summary and delete raw recordings when they are no longer needed for the agreed evaluation.
