# Documentation feedback and triage

This guide defines how ForgeKit maintainers review reader feedback from the documentation website and GitHub issue forms. Its purpose is to turn useful reports into carefully scoped improvements without turning one person's preference, one team's workflow or one technology's convention into a universal requirement.

## 1. Intake and acknowledgement

Feedback is submitted voluntarily through the page-level **Give feedback** link or the repository's documentation-feedback issue form.

For each report:

1. Confirm the affected guide, skill, template or example and identify the exact passage or behavior where possible.
2. Acknowledge the report when practical. Do not promise that every suggestion will be implemented.
3. Ask for missing reproduction details only when they are necessary to assess the report.
4. Keep discussion in the issue so the rationale and decision remain reviewable.
5. Do not request credentials, private project data, personal information or confidential logs. Direct security vulnerabilities to the private process in [SECURITY.md](../SECURITY.md).

## 2. Classify the feedback

Use one primary classification and add secondary labels only when useful.

| Classification | Meaning | Typical response |
|---|---|---|
| Accuracy defect | A factual, technical or procedural claim is incorrect or materially outdated. | Verify against primary sources; correct promptly when confirmed. |
| Clarity defect | A reader cannot understand or apply the existing guidance. | Improve wording, ordering or examples without changing the underlying principle unnecessarily. |
| Missing coverage | A relevant case, failure mode, accessibility need or operational concern is absent. | Check scope and add proportionate guidance or a clearly bounded example. |
| Usability/accessibility | Navigation, reading, interaction or assistive-technology behavior creates a barrier. | Reproduce and verify the user impact; prioritize blockers. |
| Improvement proposal | A suggested new capability, structure or recommendation. | Evaluate against the product invariants and existing material. |
| Positive signal | A passage, workflow or example helped a reader complete a task. | Record what worked and preserve it; use repeated evidence to guide future emphasis. |

Do not classify disagreement with a recommendation as an accuracy defect unless evidence shows the claim is wrong.

## 3. Evaluate evidence and generality

Before changing canonical guidance, record:

- **Observed context:** what the reader was trying to do and the environment involved.
- **Evidence:** exact passage, reproduction, source, error, test result or other inspectable detail.
- **Scope:** whether the issue is universal, common across several contexts, or specific to one project, team, tool, framework or provider.
- **Impact:** who is blocked or misled, severity, frequency if known, and consequences of leaving it unchanged.
- **Confidence:** confirmed, plausible but unverified, or not reproducible.

Use the following decision rules:

1. Correct verified errors even when they appear in a provider-specific example.
2. Promote a recommendation to general guidance only when it is supported by a broadly applicable principle and meaningful evidence across contexts.
3. Keep tool-, framework-, cloud- and agent-specific advice clearly labelled as an optional example.
4. When evidence applies to one environment, improve that example or document the boundary; do not universalize it.
5. If sources conflict or evidence is incomplete, state the uncertainty and research the exact version or environment before changing a factual claim.
6. Prefer improving an existing guide over adding a new document or mandatory process.

A single report can expose a serious defect and justify immediate correction. Requiring multiple reports is not a prerequisite for fixing a verified security, safety, accessibility or correctness issue.

## 4. Prioritize proportionately

Use this practical order:

- **Urgent:** materially unsafe, misleading, security-sensitive or release-blocking guidance; handle promptly and follow the relevant incident/security process.
- **High:** a verified defect that blocks a common task, breaks a published route or causes substantial accessibility barriers.
- **Normal:** recurring confusion, missing high-value context, or a reproducible workflow issue.
- **Low:** editorial preference, minor polish or a narrow example improvement with limited impact.

Do not infer frequency from the number of comments on an issue. Record frequency as unknown unless there is actual evidence.

## 5. Decide and record

Close the loop in the issue with one of these outcomes:

- **Accepted:** state the intended change and link the PR or commit.
- **Needs evidence:** identify the missing reproduction, source or context.
- **Deferred:** explain the dependency, priority or reason to revisit.
- **Declined:** explain the conflict with ForgeKit's purpose, existing guidance, evidence or maintenance cost.
- **Example-only:** keep the suggestion in a clearly labelled optional example because it is not universally applicable.

When a change is accepted, update the canonical Markdown source first. Update the website catalogue, tests and navigation as needed. Review the complete diff and run the required repository and site checks.

## 6. Review quality and avoid regressions

Before merging a feedback-driven change, confirm:

- The issue being addressed is traceable to the change.
- The edit preserves language-, framework-, cloud- and agent-neutrality.
- Mandatory rules, recommendations, examples, assumptions and unresolved questions remain distinguishable.
- The new text does not contradict the Product Charter, Make No Mistakes Standard or related guides.
- Local links, heading anchors, content catalogue entries and relevant tests are updated.
- The issue records what changed and what remains unresolved.

Do not add analytics, tracking or user profiling merely to quantify feedback. The existing intake is voluntary and issue-based; it does not measure readership or represent a statistically valid survey.

## 7. Periodic review

Review open feedback during routine repository maintenance. Look for repeated friction, unresolved high-impact reports and positive signals. Summarize patterns with the evidence and limitations, and update the roadmap only when the work is genuinely completed.

The roadmap item **Collect feedback and update the guide** remains open until real reader feedback has been received, assessed and used to make or consciously decline an evidence-based improvement. Providing an intake form alone does not complete that outcome.
