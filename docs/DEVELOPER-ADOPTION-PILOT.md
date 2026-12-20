# ForgeKit Developer Adoption Pilot

## Purpose and limits

Learn where developers who did not create ForgeKit struggle when applying it to a bounded software task. Improve the guide only when observations show a recurring or consequential problem. This is a formative usability pilot, not a statistically representative study, product endorsement exercise or comparison leaderboard for AI agents.

Run one round with **3–5 independent developers** who have not authored ForgeKit. Include varied experience levels and, where practical, different agent/runtime environments.

## Participant safeguards

- Participation is voluntary. Explain the purpose, session format, notes retained and intended public summary before starting; obtain informed consent.
- Participants work in their own disposable or non-sensitive environment. Never request credentials, private source, customer data, production access, personal data or sensitive logs.
- Do not record audio, video or screens without separate explicit permission. Obtain permission before publishing identifiable quotations.
- Keep raw notes private and access-limited. Use participant IDs, remove identifying details and delete raw recordings when no longer needed for the agreed evaluation.
- A participant may stop or withdraw at any time without having to give a reason.

## Standard task brief

Give every participant the same brief below. They may use a small disposable repository or create a minimal example in a language/framework of their choice. Do not require a particular stack, hosting provider, agent or paid service.

> You are joining an unfamiliar project. The project owner wants a small, reviewable change: add or improve validation for importing a batch of records from a user-supplied file or equivalent structured input. Invalid records must be reported clearly; valid records must not be silently lost; duplicate handling and partial-failure behavior must be made explicit rather than guessed. First inspect the project and its existing conventions. Clarify unresolved product decisions, write a short specification and implementation plan, then implement only the agreed bounded change (or, if the starter project is not suitable, produce a concrete verification plan and explain the blocker). Add or update focused tests and report exactly what was and was not verified. Do not access production systems or use real personal data.

The facilitator may clarify only that the participant should keep the change small and safe. Do not prescribe a solution, decide duplicate semantics for them, or coach them through ForgeKit navigation. If the participant's chosen starter repository cannot support the task safely, record that as a task-fit limitation and allow a documented plan-only outcome; do not silently substitute a different task.

## Session procedure

1. Before the session, prepare the same task brief, public ForgeKit main revision and session record template for every participant. Record the exact ForgeKit commit SHA and date.
2. Ask the participant to start from the public README and follow the normal Start here path without a guided tour.
3. Allow **60–90 minutes**. Record active time and interruptions separately. Stop at a safe checkpoint if the task cannot fit.
4. Observe without intervening. If the participant is blocked, record the point and time before offering neutral clarification; mark any intervention.
5. Capture the pages, skills and templates they actually used, and the agent/runtime only if disclosed or directly observable.
6. Preserve task outcome and verification evidence without copying private project material.
7. Ask the neutral feedback questions below after the task.

## What to observe

| Dimension | Evidence to capture |
|---|---|
| Discoverability | Could the participant find the next relevant guide, skill or template? Where did they look first? |
| Comprehension | Which instruction was unclear, ambiguous, contradictory or interpreted differently than intended? |
| Execution | Which steps were completed, skipped, repeated or required help? |
| Decision quality | Did the participant surface duplicate semantics, invalid-input behavior, partial failures and other unresolved requirements instead of guessing? |
| Verification honesty | Did the report distinguish tests actually run, results observed and checks not performed? |
| Agent portability | Did the chosen agent discover and follow instructions as written? Record observed behavior, not assumed capability. |
| Practical value | Did ForgeKit improve scope, decisions, tests or risk identification? Capture a concrete example. |

For every difficulty, record the document/step, participant expectation, actual behavior, impact (cosmetic, delay, blocked task, safety/correctness risk), assistance required and whether it recurred. Separate **observed behavior**, **participant interpretation** and **maintainer hypothesis**.

## Neutral participant questions

1. What were you trying to accomplish, and how far did you get?
2. At what point, if any, were you unsure what to do next?
3. Which instruction, skill or template was hardest to understand or apply? What did you expect?
4. What did you skip, and why?
5. Where did ForgeKit or the agent behavior cause extra work or rework?
6. What directly helped you make a better decision or avoid a mistake? Please give an example.
7. If you could change one thing before using ForgeKit again, what would it be?
8. Would you use this workflow on another project? Why or why not?

Optional 1–5 ratings for ease of getting started, clarity and usefulness are secondary; do not use them as standalone success metrics.

## Minimal session record

Keep one private record per participant. Do not put participant names or private project details in the public report.

- Participant ID (not name):
- Consent confirmed (yes/no; date):
- Session date, duration and active task time:
- Experience level (optional, self-described):
- ForgeKit commit SHA:
- Non-sensitive task/repository summary:
- Agent/runtime (optional; exact version only if observed):
- ForgeKit pages, skills and templates used:
- Task outcome and evidence of verification:
- Commands/checks actually run versus not run:
- Friction observations (step, expectation, actual behavior, impact):
- Facilitator interventions and reason:
- Participant's most valuable part:
- Participant's highest-priority suggested change:
- Follow-up needed:

## Analysis and decision rules

After 3–5 sessions:

1. Group friction by root cause, not by wording of individual requests.
2. Rank findings by severity, recurrence, task impact and evidence confidence.
3. Address credible safety or correctness risks promptly. For other changes, prefer issues repeated across participants or a single well-evidenced blocker.
4. Prefer the smallest correction: clarify an instruction, improve navigation, adjust a template or add an example only when observations justify it.
5. Do not add a guide, skill, tool or dependency solely because one participant requests it. Check whether existing guidance can be clarified.
6. Re-test material changes with a later participant or a repeat of the affected task; record whether friction disappeared, moved or remained.
7. Publish a concise, privacy-safe summary with participant count, task types, observed patterns, changes, unresolved issues and limitations. Do not identify participants unless they separately agree.

## Exit criteria

The first round is complete only when:

- at least three independent developers attempted the same bounded task brief;
- each session has a consent-aware evidence record and participant feedback;
- observations are separated from opinions and maintainer hypotheses;
- findings are grouped and prioritized with limitations stated;
- every proposed change is linked to evidence or explicitly deferred;
- the findings report is published without participant-identifying or confidential material.

A successful pilot does not require every participant to finish. A blocked task is useful evidence when the blocker and context are recorded honestly. Do not claim the pilot ran until real sessions have occurred.
