# ForgeKit v0.1.0 release checklist

- Status: **published; post-release record reconciled**
- Version: `v0.1.0`
- Release date: 20 December 2026
- Reviewed preparation baseline: `cba7ff062c3b6aa267204474b5bc4287e9ebbf75ba3b7c2ffc76943f3a6b8159`
- Approved release-preparation commit: `a16d570f7d5c2415c7e7c60bd63e3dc2a2798e9c726f7bf13a4f7c1714cc17eb` (PR #158 merge).
- Published tag target: `05043992ac98ff1badfe9d43dfd98b08ed5811b94ac12b64baf37b3382208ea3` (PR #159 merge; includes the final documentation reconciliation).
- Release owner / approval: repository owner approved release on 20 December 2026.

## Scope and product baseline

- [x] Guide-first product scope and non-goals are documented in the Product Charter.
- [x] Project lifecycle, onboarding, quality and security guidance are present.
- [x] Five canonical skill contracts reviewed for inputs, outputs, completion criteria, escalation and limitations.
- [x] All five canonical skills have matching `.agents/skills/` and `.github/skills/` mirrors; all 15 files have matching blob hashes.
- [x] Compatibility limitations are documented for Codex, Copilot, Claude Code, ChatGPT and the API.
- [x] Template set reviewed against the First Project Workflow and worked example; all 12 referenced templates exist.
- [x] Release scope and known limitations are stated in the dated v0.1.0 changelog.

## Quality and CI evidence

- [x] Repository validation passed on the initial preparation baseline: [CI run #660](https://github.com/leenusdarnal/ForgeKit/actions/runs/50639599675).
- [x] Documentation-site unit tests, Svelte/TypeScript checks, production build, browser, keyboard and accessibility tests passed on the initial preparation baseline: [site run #434](https://github.com/leenusdarnal/ForgeKit/actions/runs/50639599626).
- [x] Both required workflows passed on PR #155 head `fb621e53e96a227f606bcb0d29512cef8df727205c4341c8910a10e4fe9c432e`: [repository CI #701](https://github.com/leenusdarnal/ForgeKit/actions/runs/50662114587) and [site CI #473](https://github.com/leenusdarnal/ForgeKit/actions/runs/50662114636). Site CI included unit tests, Svelte/TypeScript checks, production build, Playwright browser tests, keyboard tests and accessibility tests.
- [x] Both required workflows passed on the PR #156 merge commit `3f471020123a8599ea239d26ffe3e360239097a6c86964f2b12e36d3697b1b9c`: [repository CI #704](https://github.com/leenusdarnal/ForgeKit/actions/runs/50662732620) and [site CI #476](https://github.com/leenusdarnal/ForgeKit/actions/runs/50662732615). Site CI included unit tests, Svelte/TypeScript checks, production build, Playwright browser tests, keyboard tests and accessibility tests.
- [x] Final documentation diff reviewed for the approved release preparation; no application or dependency code changed in PRs #155 or #156.
- [x] Release notes moved into the root `CHANGELOG.md`; a fresh Unreleased section is present.
- [x] Both required workflows passed on the final release commit: [repository CI #711](https://github.com/leenusdarnal/ForgeKit/actions/runs/50664784797) and [site CI #483](https://github.com/leenusdarnal/ForgeKit/actions/runs/50664784774).
- [x] Automatic Pages deployment succeeded in site CI #483 after all site validation passed.

## Security and dependencies

- [x] Direct dependency versions compared with the identified public advisories; see [security and dependency review](SECURITY-DEPENDENCY-REVIEW-v0.1.0.md).
- [x] Dependency decision: retain SvelteKit 3.5.2 and Svelte 5.60.2 for this release; no matching affected-version advisory was identified in the reviewed sources. Routine updates can be evaluated separately.
- [x] Dependency remediation merged in [PR #154](https://github.com/leenusdarnal/ForgeKit/pull/154): `sanitize-html` 2.18.2 → 2.19.0, with matching lockfile update. The manual workflow and both PR workflows passed; merge commit [`b3f5546`](https://github.com/leenusdarnal/ForgeKit/commit/b3f5546c1808c1d08f4dae21c91451a961e988db3a48071242194ba7de031db9) is on `main`, and `site/package.json` plus `site/package-lock.json` both confirm 2.19.0.
- [x] Repository CI passed on the sanitizer merge commit: [CI run #680](https://github.com/leenusdarnal/ForgeKit/actions/runs/50657651585).
- [x] Post-merge site CI passed on the sanitizer merge commit, including browser, keyboard and accessibility coverage: [site CI #452](https://github.com/leenusdarnal/ForgeKit/actions/runs/50657651522).
- [x] Remaining lockfile entries were not individually matched against advisory databases. **Owner accepted this documented, non-exhaustive review boundary for v0.1.0 on 20 December 2026.** No scanner was run; this is not an exhaustive transitive dependency audit or a claim that all dependencies are vulnerability-free.
- [x] Scanner execution remains outside this release work; no scanner package, MCP scanner or scanner benchmark was run.
- [x] Security policy and private vulnerability-reporting route are present.

## Documentation and release notes

- [x] Dated v0.1.0 release notes are in the root [CHANGELOG.md](../../../CHANGELOG.md).
- [x] The dated draft remains in this evidence folder as preparation history; the root changelog is canonical.
- [x] Database migration, customer-data backup and data-integrity items: **N/A** — ForgeKit is a guide/skills repository and does not operate a customer-data application or database.
- [x] Application deployment, production monitoring and service rollback: **N/A** — no hosted ForgeKit application exists. Documentation-site deployment is automated through the validated main-branch site CI workflow.

## Release and publication controls

- [x] Site CI uploads the built Pages artifact only after the complete site-validation job succeeds.
- [x] The deployment job runs only on pushes to `main`; pull-request runs do not publish.
- [x] Deployment permissions are scoped to the deployment job and Pages deployments are serialized.
- [x] The manual `pages.yml` workflow remains available as a fallback.
- [x] Automatic Pages deployment succeeded on release commit `a16d570f7d5c2415c7e7c60bd63e3dc2a2798e9c726f7bf13a4f7c1714cc17eb`: [site CI #483](https://github.com/leenusdarnal/ForgeKit/actions/runs/50664784774).
- [x] Explicit release-owner Go approval received on 20 December 2026.
- [x] Create the `v0.1.0` tag; GitHub reports it points to `05043992ac98ff1badfe9d43dfd98b08ed5811b94ac12b64baf37b3382208ea3`.
- [x] Publish [ForgeKit v0.1.0](https://github.com/leenusdarnal/ForgeKit/releases/tag/v0.1.0) on 20 December 2026; GitHub reports `draft: false` and `prerelease: false`.
- [x] Record the published tag target, release URL and post-merge verification links below.

**Tag-target note:** the published tag points to the documentation-only PR #159 merge commit, not the originally selected PR #158 release-preparation commit. The tag was not moved; the published target is recorded accurately.

## Deferred work and release limitations

- [x] Issue #21 — independent developer adoption pilot — remains deferred; no independent adoption claim.
- [x] Issue #22 — controlled cross-agent skill revalidation — remains deferred; no controlled cross-agent trial claim.
- [x] Scanner execution and benchmarking remain outside scope.
- [x] No `.claude/skills/` mirror or live Claude compatibility trial is claimed.
- [x] Documented host paths are based on official documentation; they do not guarantee that a given client/version loads or follows the skills.

## Decision

- Go / No-go: **GO — release owner approved v0.1.0 on 20 December 2026.**
- Decision owner: repository owner.
- Decision date: 20 December 2026.
- Version/date: `v0.1.0`, 20 December 2026.
- Approval: **granted**.
- Tag / GitHub Release: published; tag target is the PR #159 documentation merge commit.
- Release URL: https://github.com/leenusdarnal/ForgeKit/releases/tag/v0.1.0
- Published tag target: `05043992ac98ff1badfe9d43dfd98b08ed5811b94ac12b64baf37b3382208ea3`.
- Post-merge CI after PR #159: ForgeKit CI #712 and Site CI #484 passed; subsequent main runs ForgeKit CI #713 and Site CI #485 passed.
- Pages deployment: automatically published successfully by site CI #483.
