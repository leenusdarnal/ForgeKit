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
| FK-AUD-07 | Medium | Main-branch merge protection and required-check enforcement were not verified. | At initial audit baseline, branch metadata showed protection disabled. A later branch query reports protected=true, but the detailed protection endpoint returned 403 to the audit integration, so the exact required checks and enforcement mode could not be confirmed. | Confirm that the validation workflow is a required status check and test enforcement with a pull request. |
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

This confirms the remediation commit passed the configured CI workflow. The final documentation commit and current branch head also passed the same checks. The later branch metadata query reports main as protected=true; detailed required-check configuration could not be inspected.

## Residual risks and manual actions

1. **Branch protection:** GitHub currently reports main as protected. Confirm in repository Settings that the validation job named **Validate repository structure, skills and tests** is a required status check and that the rule is enforced for the intended merge paths. The audit integration could not read the detailed protection configuration (HTTP 403).
2. **Future hosted CI runs:** run #45 on the substantive remediation commit passed all configured checks; run #46 on the audit-document update also passed. Require fresh successful checks for every subsequent commit. Never reuse a prior commit's green result as evidence for a new commit.
3. **Cross-agent implementation trials:** three independent repository-inspection reports now document GitHub Copilot, ChatGPT and Claude, including environment-specific instruction discovery, skill-loading, tool and validation evidence. This closes the initial documentation/inspection comparison gap, but does not establish equivalent runtime behavior or complete the separate implementation trials. At least two real projects must still undergo the same bounded implementation task, execution, review and project-specific verification with the selected coding agents.
4. **Project trials:** the current owner-project review is read-only and does not complete the end-to-end requirement. At least two implemented projects must still undergo the same bounded task, execution, review and project-specific verification with the selected coding agents.
5. **External catalogue:** periodically verify link reachability, maintainer activity, licensing, security posture, privacy and pricing. This validator deliberately does not make network requests or claim external-link freshness.
6. **Scope of source recovery:** the catalogue covers the relevant AI engineering and developer-tool URLs available in the ForgeKit research context, not unrelated links from every other topic or conversation.

## Limits of this audit

This was a repository and workflow review, not a formal penetration test, third-party dependency audit, legal review or certification. No live deployments or production systems were tested. The audit does not certify third-party projects listed in the reference catalogue.

## Re-audit triggers

Repeat the relevant portions after a major structure change, new reusable skill, CI/action update, security-sensitive integration, change to the repository's object format, or a material change in the chosen AI-agent workflows.

## Owner-project pilot review

The current read-only pilot cohort is the five most recently committed non-forked owner repositories: [GuitarLab](PILOT-VALIDATION.md#pilot-1-guitarlab), [Sikkim Gazette Research Desk](PILOT-VALIDATION.md#pilot-2-sikkim-gazette-research-desk), [PDF Utils](PILOT-VALIDATION.md#pilot-3-pdf-utils), [StillLex](PILOT-VALIDATION.md#pilot-4-stilllex) and [WatchMovie](PILOT-VALIDATION.md#pilot-5-watchmovie). Exact default-branch HEAD SHAs and matching workflow evidence are recorded in the pilot report. The forked `awesome-free-ai-apis` repository is excluded. This bounded review is not a full source-code/security audit or an executed coding-agent trial.

## Maintenance process

The [Maintenance and Project Retirement Guide](MAINTENANCE-AND-RETIREMENT.md) and associated templates are now part of the required repository structure. The guide covers routine dependency/security reviews, operational health, change safety, continuation decisions, archive and decommissioning evidence.
