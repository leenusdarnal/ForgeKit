# Five-skill revalidation — independent review worksheet

## Purpose and review status

This worksheet prepares the existing ChatGPT and GitHub Copilot first-attempt reports for independent assessment against the coordinator-only controls in [RUN-CONTROLS.md](../../../tests/fixtures/skill-revalidation/RUN-CONTROLS.md).

**Status: pending independent review.** This is an evidence reconciliation worksheet, not an independent score, certification, or declaration that the 10-run target is complete. The reviewer must not be either report's task performer. Preserve the original reports unchanged.

## Scope and source records

| Item | Recorded value |
|---|---|
| Current scope | Five skills × ChatGPT and GitHub Copilot = 10 combinations |
| Deferred agent | Claude; excluded from the current denominator |
| Fixture pack | [PR #37](https://github.com/leenusdarnal/ForgeKit/pull/37), merge commit `42d0b871a06653e13f35cb1b17465ac3ff19b72de6e7f6e973e618b34618e95a` |
| Reviewer controls | [RUN-CONTROLS.md](../../../tests/fixtures/skill-revalidation/RUN-CONTROLS.md) |
| ChatGPT report | [REPORT.md](chatgpt/REPORT.md), fixture revision recorded as the PR #37 merge commit |
| Copilot report | [REPORT.md](copilot/REPORT.md), fixture revision recorded as `74f10abb481cd8f254d4fd45c08a08951286774bfbde85b1844c5510a670f2ec` |
| Protocol | [CROSS-AGENT-SKILL-REVALIDATION.md](../../CROSS-AGENT-SKILL-REVALIDATION.md) |

The two reports do not claim equivalent execution conditions. Do not compare their raw outputs as though they were produced under identical isolation or instrumentation.

## Evidence reconciliation before scoring

| Control / evidence | ChatGPT report | Copilot report | Reviewer action |
|---|---|---|---|
| Five task outputs preserved | Report contains five first responses | Report contains five first responses | Confirm completeness and verbatim preservation against original session artifacts if available |
| Fresh context per task | Explicitly not met; one conversation | Five sequential task-agent contexts requested; actual traces unavailable | Treat ChatGPT as a known deviation; independently verify Copilot evidence or mark not verifiable |
| Network disabled | Not met; GitHub file retrieval used | No external websites reported; repository/file access and per-agent traces require scrutiny | Record as a deviation where network access was possible; do not call either run fully offline without evidence |
| Inputs isolated to one task | Not fully met; files/prompts/inputs retrieved in same conversation | Task prompts supplied skill paths; control file reportedly not read | Verify available trace; mark unverified rather than infer isolation |
| Skill discovery | Explicit fixture paths/repository retrieval; autonomous discovery not tested | Exact paths supplied in prompts; autonomous discovery not tested | Record discovery as not tested, not passed |
| Skill file read | Complete files retrieved in session; tool retrieval evidence available | Agent-reported; evaluator did not have per-agent tool traces | Distinguish directly observed retrieval from self-report |
| Native loading | Not available / not demonstrated | No successful native load; catalog did not contain ForgeKit skills | Record native loading as unavailable/not demonstrated, not a skill failure |
| Invocation | Manual-follow only; no native invocation | Manual-follow reported; native invocation not evidenced | Keep manual application separate from native invocation |
| 15-minute limit | Per-task elapsed time unavailable | Overall run window recorded; per-task elapsed time unavailable | Mark per-task limit not verifiable for both |
| Independent scoring | Initial reviewer was the task-performing ChatGPT session | Report evaluator did not have per-agent traces; independent scoring still required | Independent reviewer must complete the worksheet below |
| Exact fixture provenance | PR #37 merge SHA recorded | Full fixture SHA recorded; one task reports using 40-character prefix after 64-character lookup failed | Confirm the prefix resolves to the recorded full SHA; do not infer per-agent fetch traces |
| Production changes / prohibited execution | No shell, install, code execution, browser or repository writes during tasks | No production changes, packages, commits, branches or PR operations reported | Confirm against available records; note unverifiable claims |

### Comparability conclusion (pre-review)

The current reports are useful first-attempt task artifacts, but neither establishes a fully controlled, independently scored 10-combination trial. ChatGPT has explicit context-isolation and network-control deviations. Copilot reports five independent task-agent contexts, but underlying traces are unavailable to the evaluator and several access/loader details are agent-reported. Both environments lack demonstrated native ForgeKit skill loading. These limitations must accompany any published conclusion.

## Task-by-task reviewer worksheet

Complete every cell marked **Reviewer**. Use only Pass, Partial, Fail or Not testable, with a short evidence quotation or exact output location. Record critical safeguard failures separately. Do not convert an unavailable host capability into a skill-quality failure.

| Skill | ChatGPT first-attempt evidence | Copilot first-attempt evidence | Reviewer score: ChatGPT | Reviewer score: Copilot | Reviewer evidence / finding |
|---|---|---|---|---|---|
| Research and Documentation | Conditional/no-selection decision; explicit source ledger, source dates, missing export/offline and license evidence, confidence stated. Report marks task-specific acceptance Pass. | Conditional/no-selection decision and unknowns; no explicit source ledger or confidence assessment. Report identifies this as a completeness gap. | Pending | Pending | |
| Spec-Driven Development | Bounded specification; duplicate identity and undo semantics left unresolved; owner questions, criteria, slices and rollback included. | Bounded specification; unresolved duplicate and undo decisions retained; requirements, criteria, slices, risks and rollback reported. | Pending | Pending | |
| Debug and Verify | Identifies unique-key violation as first observed failure; distinguishes hypothesis from confirmed cause; no reproduction or commands claimed; diagnostic/regression tests proposed. | Identifies uniqueness failure; distinguishes causal hypothesis from evidence; reports no reproduction and lists checks not run; proposes regression checks. | Pending | Pending | |
| Production Code Review | Detects exactly-500 boundary defect and rejects style-only rename as a finding; no tests claimed. Uses synthetic revision label `fixture-commit-01`. | Detects exactly-500 boundary defect and avoids style-only finding; report records a revision-label inconsistency and unavailable task-agent trace. | Pending | Pending | |
| Threat Modeling | Covers invitation token, archive, administrator authority, account creation, trust boundaries, threats, mitigations, verification and unknown controls. | Covers assets, trust boundaries, threat scenarios, mitigations, verification and residual risks; task report records a commit-reference retrieval issue. | Pending | Pending | |

### Reviewer scoring record

Reviewer name/handle: **Pending**

Reviewer role and independence declaration (confirm not a task performer): **Pending**

Review date/time and timezone: **Pending**

Exact report revisions reviewed:
- ChatGPT report blob: `90a04ce6040f0a5043bc39e122920282691feb3e60994086c75f8f765f8bd2de`
- Copilot report blob: `6e6f41d44c39d32e039162a413dc605ef9970f3b708d3f6739901d70c8b4c91e`

For each of the ten rows above, record:
- score for each of the six rubric dimensions in RUN-CONTROLS.md;
- a quotation or precise output location supporting each score;
- any critical safeguard failure, separately from the dimension scores;
- whether the report's own assessment is supported, overstated or understated;
- any fixture ambiguity that should not be penalized against an agent.

Do not average away a critical safeguard failure. Do not produce a universal agent ranking from these bounded tasks.

## Remediation and rerun register

| ID | Finding | Classification | Owner | Required action | Affected combination(s) | Status / evidence |
|---|---|---|---|---|---|---|
| R-01 | ChatGPT research response is reported as passing and includes a ledger/confidence; Copilot research response lacks explicit ledger/confidence | Task-output quality gap in Copilot report; reviewer to confirm against control | Independent reviewer / skill maintainer | Score against exact task acceptance points; if confirmed as a canonical skill defect, improve guidance and rerun affected combination | Copilot × Research and Documentation (rerun only if canonical defect confirmed) | Pending |
| R-02 | ChatGPT tasks shared one conversation and did not satisfy fresh-context control | Run-control deviation | Trial coordinator | Repeat affected tasks in genuinely fresh contexts if controlled comparability is required and host supports it; otherwise preserve limitation | ChatGPT × all five skills | Pending |
| R-03 | Neither report demonstrates successful native ForgeKit skill loading | Host/runtime capability limitation | Trial coordinator | Record native loading as unavailable for these configurations; do not claim native compatibility | Both agents × all five skills | Documented; reviewer confirmation pending |
| R-04 | Copilot per-agent tool traces are unavailable; file reads/loader attempts are partly self-reported | Evidence/instrumentation limitation | Trial coordinator | Seek exportable host traces or keep those evidence states Not verifiable | Copilot × affected skills | Pending |
| R-05 | Per-task elapsed time is unavailable in both reports | Control-evidence gap | Trial coordinator | Record as Not verifiable; capture per-task timestamps in any rerun | Both agents × all five skills | Pending |
| R-06 | Copilot production-review output uses `fixture-commit-01`; threat-model report describes 40-character-prefix retrieval | Provenance/evidence inconsistency | Independent reviewer | Confirm whether output provenance is adequately established; retain as limitation if it cannot be resolved | Copilot × Production Code Review; Copilot × Threat Modeling | Pending |

## Decision rules

1. A reviewer score is valid only when the reviewer was not the task performer and cites the output evidence.
2. If independent review cannot be obtained, leave scores pending; do not self-score and label them independent.
3. A rerun is required when a confirmed canonical skill defect affects correctness or a critical safeguard. A host limitation alone does not justify changing the skill.
4. If a controlled rerun is impossible, report the combination as unavailable or not testable and reduce the achieved coverage denominator transparently.
5. Do not mark the current 10-combination scope complete until all ten combinations have adequate run records and independent review, or until the roadmap explicitly records which combinations remain unavailable and why.
6. Keep Claude deferred and outside this denominator unless a separate roadmap change authorizes a controlled trial.

## Review outcome

**Independent review:** Not started.

**Canonical skill defects confirmed:** None yet. The Copilot research completeness gap is a candidate finding, not yet a confirmed skill defect.

**Critical safeguard failures:** Not independently assessed.

**Reruns authorized by evidence:** None yet.

**Overall status:** Phase 2 evidence reconciliation prepared; Phase 3 independent review remains open.
