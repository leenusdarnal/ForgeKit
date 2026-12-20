# ForgeKit Repository Audit

**Audit date:** 11 December 2026  
**Repository:** https://github.com/leenusdarnal/ForgeKit  
**Baseline:** main at commit `89965ee78452aa920f24ba6dd8e5aad5b23eeef47174b3d8c878228c7747bc1b`

## Executive summary

ForgeKit had a sound guide-first and language-agnostic direction, with a project lifecycle guide, four reusable skills, templates and a repository validator. The principal operational defect was a failing GitHub Actions checkout. The audit also identified gaps in validator test coverage, link validation, contributor/security processes, threat modelling, release handover and stack neutrality in ignore rules.

This audit records the baseline and remediation scope. Hosted CI must be checked against the remediation commit; a code change alone is not evidence of a passing workflow.

## Scope and method

Reviewed the repository tree, README, contributor instructions, project guide, architecture and stack guidance, quality gates, reference catalogue, all four baseline skills, all baseline templates, validator, ignore rules, Dependabot configuration, CI workflow, latest Actions runs and the failed job log.

The audit also checked the current upstream action documentation and release notes relevant to the CI failure. The reference catalogue contains the relevant owner-shared AI engineering and developer-tool discovery links recovered in the preceding research, the ForgeKit repository itself, MCP service endpoints referenced in its setup, and additional official documentation. The catalogue is a discovery index, not a certification of third-party security or maintenance.

## Findings

| ID | Severity | Finding | Evidence at baseline | Remediation |
|---|---|---|---|---|
| FK-AUD-01 | High | CI failed before repository validation ran. | Latest run #44 failed at the checkout step; the log reported that the 64-character event object ID could not be fetched. The prior push run #43 was cancelled. | Upgrade to a checkout release containing SHA-256 repository support, pin the action to a verified full commit SHA and retain least-privilege permissions. |
| FK-AUD-02 | Medium | Validator had no unit tests and only basic local-link checks. | No tests directory existed; link checks did not cover heading fragments or Markdown code examples. | Add standard-library unit tests, path-escape checks, reference links, heading fragments and code-block exclusion. |
| FK-AUD-03 | Medium | Contributor and vulnerability-reporting processes were undocumented. | No CONTRIBUTING.md or SECURITY.md was present. | Add contribution guidance, a responsible security-reporting route, pull-request template and issue templates. |
| FK-AUD-04 | Medium | Security threat modelling was mentioned but had no reusable workflow. | No dedicated threat-modelling skill or systematic security/supply-chain guide existed. | Add a portable threat-modelling skill and project security/supply-chain guidance. |
| FK-AUD-05 | Medium | Release handover and operational transition were under-specified. | No dedicated release checklist or project handover template existed. | Add release and handover templates and strengthen quality-gate crosslinks. |
| FK-AUD-06 | Low | Stack-specific ignore rules remained in a guide-only repository. | The ignore file included SvelteKit, Wrangler, pnpm and browser-test paths. | Replace with generic local environment, Python test, cache, build and editor exclusions. |
| FK-AUD-07 | Medium (resolved after baseline) | Main-branch merge protection and required-check enforcement were not verified at the initial audit baseline. | Initial branch metadata showed protection disabled. Follow-up verification on 12 December 2026 confirms an active repository ruleset on `main` requiring the canonical CI check; see the evidence section below. | Add and verify an active ruleset requiring the validation workflow. Completed; enforcement evidence and the limits of the temporary probe are recorded below. |
| FK-AUD-08 | Low | Cross-agent compatibility and reference-source limitations were not explicit enough. | Agent guidance correctly warned that file conventions vary, but did not provide a standalone portability workflow; external links were not automatically checked. | Add an agent compatibility guide and clarify that external references require manual, current verification. |

## Root-cause assessment: CI checkout

At baseline, the workflow used `actions/checkout@v4`. The failed run initialized a local Git repository, then attempted to fetch the event object ID. Git returned:

```text
fatal: couldn't find remote ref 89965ee78452aa920f24ba6dd8e5aad5b23eeef47174b3d8c878228c7747bc1b
```

The event object ID exposed by the run was 64 hexadecimal characters. That is consistent with SHA-256 object IDs, but length alone is not authoritative proof of the repository's configured algorithm. GitHub provides a dedicated repository hash-algorithm endpoint for confirmation. The failure is consistent with the older checkout action lacking SHA-256 repository support: GitHub announced SHA-256 repository support in public preview on 3 December 2026, and the checkout project's changelog records the SHA-256 initialization fix in v6.0.3. The workflow is upgraded to the v7 line and pinned to a verified commit.

The Python validation step was skipped because checkout failed first. Therefore the baseline run does not indicate a Python validator defect.

Evidence:
- GitHub SHA-256 repositories announcement: https://blog.github.com/changelog/2026-12-03-sha-256-git-repositories-are-now-in-public-preview/
- actions/checkout changelog: https://github.com/actions/checkout/blob/main/CHANGELOG.md
- actions/setup-python documentation: https://github.com/actions/setup-python

## Remediation included in this audit change

- Upgrade GitHub Actions checkout and Python setup actions to currently documented major versions, pinned to verified immutable commit references.
- Disable credential persistence in the read-only CI checkout.
- Run validator unit tests in CI before repository validation.
- Strengthen local Markdown-link and skill-frontmatter validation.
- Add contributor, security and pull-request guidance.
- Add a security/supply-chain guide and threat-modelling skill.
- Add release checklist and project handover templates.
- Remove framework/provider-specific ignore rules.
- Add cross-agent compatibility guidance and update repository navigation.

## Verification after remediation

- **Remediation commit:** 812044c761a16fd7b9d24206db15b4711af96255bf8abb079226a710ca204d7b
- **GitHub Actions:** [Run #45 — success](https://github.com/leenusdarnal/ForgeKit/actions/runs/48840368027)
- Checkout and Python setup completed successfully.
- Validator unit tests: **9 passed**.
- Repository validation: **32 local Markdown links, 5 skills and 30 required files validated**.
- The workflow completed with a successful conclusion on 11 December 2026.

This confirms the remediation commit passed the configured CI workflow. The final documentation commit and current branch head also passed the same checks.

## Branch-protection verification (12 December 2026)

GitHub's repository rulesets API confirms that ruleset **Protect main branch** (ID `29303294`) is active and targets `refs/heads/main`. Its configured rules:

- Require pull requests before changes to `main`.
- Require the GitHub Actions check **Validate repository structure, skills and tests** (`integration_id: 15368`).
- Block branch deletion and non-fast-forward updates.
- Configure no bypass actors; GitHub reports `current_user_can_bypass: never`.
- The pull-request rule currently requires **zero approving reviews**; code-owner approval, last-push approval and review-thread resolution are not required, and stale approvals are not configured to be dismissed. This is not an independent human-review gate.
- The required-check rule has `strict_required_status_checks_policy: false`; a PR branch is not required by this ruleset to be up to date with `main` before the required check can satisfy the rule. The check itself remains required. These are explicit policy choices; decide separately whether review approval or strict up-to-date enforcement is appropriate for the repository's maintainer model.

The legacy branch-protection endpoint returned HTTP 403 to the connector, but the repository ruleset endpoint and individual ruleset were readable. The active ruleset is therefore directly verified; the legacy endpoint limitation does not prevent confirming the current ruleset configuration.

The temporary enforcement probe PR #9 introduced an intentionally broken local Markdown link. Its exact head `d9cb83697a76826a47e1fbbf995e9d9ad2d7a54b8228297f204899fcf8fa1db0` produced the required check **Validate repository structure, skills and tests** with conclusion `failure` in [Actions run #48850256630](https://github.com/leenusdarnal/ForgeKit/actions/runs/48850256630). PR #9 was closed unmerged. No recorded merge attempt or GitHub merge-rejection response was found, so the probe proves the failing required check was emitted, but is not independent evidence of a rejected merge attempt. The active ruleset configuration is the evidence that this check is required.

## Residual risks and manual actions

1. **Future hosted CI runs:** run #45 on the substantive remediation commit passed all configured checks; run #46 on the audit-document update also passed. Require fresh successful checks for every subsequent commit. Never reuse a prior commit's green result as evidence for a new commit.
2. **Cross-agent implementation trials (completed 12 December 2026):** GitHub Copilot and ChatGPT completed the same two bounded tasks on PDF Utils and Sikkim Gazette Research Desk. The selected ChatGPT PRs were merged after independent review; the Copilot alternatives were closed without merging. Post-merge CI passed on PDF Utils merge commit `709bcd5886c88b58ce1c140e63a94f18bebd50de` ([run #48931500297](https://github.com/leenusdarnal/pdf-utils/actions/runs/48931500297)) and Gazette Desk merge commit `6b1597afe99aeca6e77d34abb50a071cd3261c1e` ([run #48931506775](https://github.com/leenusdarnal/sikkim-gazette-research-desk/actions/runs/48931506775)). The comparative evidence and limitations are recorded in completed [issue #18](https://github.com/leenusdarnal/ForgeKit/issues/18). This is a result for two specific tasks, not a universal agent ranking; Claude was not part of this implementation trial.
3. **External catalogue:** periodically verify link reachability, maintainer activity, licensing, security posture, privacy and pricing. This validator deliberately does not make network requests or claim external-link freshness.
4. **Scope of source recovery:** the catalogue covers the relevant AI engineering and developer-tool URLs available in the ForgeKit research context, not unrelated links from every other topic or conversation.

## Limits of this audit

This was a repository and workflow review, not a formal penetration test, third-party dependency audit, legal review or certification. No live deployments or production systems were tested. The audit does not certify third-party projects listed in the reference catalogue.

## Re-audit triggers

Repeat the relevant portions after a major structure change, new reusable skill, CI/action update, security-sensitive integration, change to the repository's object format, or a material change in the chosen AI-agent workflows.

## Owner-project pilot review

The current read-only pilot cohort is the five most recently committed non-forked owner repositories: [GuitarLab](../2026-12-11/OWNER-PROJECT-PILOT-VALIDATION.md#pilot-1-guitarlab), [Sikkim Gazette Research Desk](../2026-12-11/OWNER-PROJECT-PILOT-VALIDATION.md#pilot-2-sikkim-gazette-research-desk), [PDF Utils](../2026-12-11/OWNER-PROJECT-PILOT-VALIDATION.md#pilot-3-pdf-utils), [StillLex](../2026-12-11/OWNER-PROJECT-PILOT-VALIDATION.md#pilot-4-stilllex) and [WatchMovie](../2026-12-11/OWNER-PROJECT-PILOT-VALIDATION.md#pilot-5-watchmovie). Exact default-branch HEAD SHAs and matching workflow evidence are recorded in the pilot report. The forked `awesome-free-ai-apis` repository is excluded. This bounded review is not a full source-code/security audit or an executed coding-agent trial.

## Maintenance process

The [Maintenance and Project Retirement Guide](../../MAINTENANCE-AND-RETIREMENT.md) and associated templates are now part of the required repository structure. The guide covers routine dependency/security reviews, operational health, change safety, continuation decisions, archive and decommissioning evidence.

## Documentation and deployment-control follow-up (16 December 2026)

A follow-up reconciliation against the current `main` baseline found one material documentation/configuration mismatch:

- `README.md`, `CONTRIBUTING.md` and `docs/RELEASE-POLICY.md` described owner-controlled manual publication.
- The Pages workflow still had a `push` trigger, and this mismatch caused a Pages deployment run when PR #99 merged.
- The obsolete `docs/GITHUB-PAGES-DEPLOYMENT.md` also described automatic publishing and listed path filters that no longer exist in the workflow.

**Observed event:** Pages run [#33](https://github.com/leenusdarnal/ForgeKit/actions/runs/49835823890), event `push`, head `6958eadcb1b194a07e09dd4419a53b12b5e5c207559449c12a2490a1976d1c33`, completed successfully. Its successful conclusion does not change the owner-approved manual-only policy.

**Correction:** PR [#100](https://github.com/leenusdarnal/ForgeKit/pull/100) removed the `push` trigger and retained `workflow_dispatch` only. It merged at `0293d64f765746940c92fa97408dea3612c4a5802b281274c11c66a57bcadc3d`. ForgeKit CI and site CI both passed on the PR head ([ForgeKit CI](https://github.com/leenusdarnal/ForgeKit/actions/runs/49835986114), [site CI](https://github.com/leenusdarnal/ForgeKit/actions/runs/49835986199)); the merge commit's ForgeKit CI also passed ([run #49837844703](https://github.com/leenusdarnal/ForgeKit/actions/runs/49837844703)). The Pages workflow did not run on the PR #100 merge commit.

The normative deployment instructions are corrected in [GitHub Pages Deployment](../../GITHUB-PAGES-DEPLOYMENT.md). The full scope and remaining limitations are recorded in the [16 December documentation reconciliation](DOCUMENTATION-RECONCILIATION.md).

This is a follow-up finding, not a rewrite of the 11 December baseline audit. Historical run records and dated reports remain unchanged.

