# ForgeKit v0.1.0 release checklist

- Status: release preparation; **not approved for publication**
- Proposed version: `v0.1.0`
- Proposed release date: 21 December 2026
- Reviewed preparation baseline: `cba7ff062c3b6aa267204474b5bc4287e9ebbf75ba3b7c2ffc76943f3a6b8159`
- Release commit: pending final review and merge
- Release owner / approval: pending

## Scope and product baseline

- [x] Guide-first product scope and non-goals are documented in the Product Charter.
- [x] Project lifecycle, onboarding, quality and security guidance are present.
- [x] Five canonical skill contracts reviewed for inputs, outputs, completion criteria, escalation and limitations.
- [x] All five canonical skills have matching `.agents/skills/` and `.github/skills/` mirrors; all 15 files have matching blob hashes.
- [x] Compatibility limitations are documented for Codex, Copilot, Claude Code, ChatGPT and the API.
- [x] Template set reviewed against the First Project Workflow and worked example; all 12 referenced templates exist.
- [x] Release scope and known limitations are stated in the version-specific changelog draft.

## Quality and CI evidence

- [x] Repository validation passed on the initial preparation baseline: [CI run #660](https://github.com/leenusdarnal/ForgeKit/actions/runs/50639599675).
- [x] Documentation-site unit tests, Svelte/TypeScript checks, production build, browser, keyboard and accessibility tests passed on the initial preparation baseline: [site run #434](https://github.com/leenusdarnal/ForgeKit/actions/runs/50639599626).
- [x] Both required workflows passed on the immediately preceding PR head `1c9ebb0fbf2d0ea1091f25fe61243d070f90790e6ffac86a7e78606402101334` (before the checklist-only evidence update): [repository CI #684](https://github.com/leenusdarnal/ForgeKit/actions/runs/50658257444) and [site CI #456](https://github.com/leenusdarnal/ForgeKit/actions/runs/50658257427). Site CI included unit tests, Svelte/TypeScript checks, production build, Playwright browser tests, keyboard tests and accessibility tests.
- [x] Both required workflows passed on PR #155 head `fb621e53e96a227f606bcb0d29512cef8df727205c4341c8910a10e4fe9c432e`: [repository CI #701](https://github.com/leenusdarnal/ForgeKit/actions/runs/50662114587) and [site CI #473](https://github.com/leenusdarnal/ForgeKit/actions/runs/50662114636). Site CI included unit tests, Svelte/TypeScript checks, production build, Playwright browser tests, keyboard tests and accessibility tests.
- [ ] After all release-preparation changes merge, rerun both workflows on the resulting exact `main` release candidate and record those run links.
- [ ] Inspect final diff and verify release evidence links against the final commit.

## Security and dependencies

- [x] Direct dependency versions compared with the identified public advisories; see [security and dependency review](SECURITY-DEPENDENCY-REVIEW-v0.1.0.md).
- [x] Dependency decision: retain SvelteKit 3.5.2 and Svelte 5.60.2 for this release; no matching affected-version advisory was identified in the reviewed sources. Routine updates can be evaluated separately.
- [x] Dependency remediation merged in [PR #154](https://github.com/leenusdarnal/ForgeKit/pull/154): `sanitize-html` 2.18.2 → 2.19.0, with matching lockfile update. The manual workflow and both PR workflows passed; merge commit [`b3f5546`](https://github.com/leenusdarnal/ForgeKit/commit/b3f5546c1808c1d08f4dae21c91451a961e988db3a48071242194ba7de031db9) is on `main`, and `site/package.json` plus `site/package-lock.json` both confirm 2.19.0.
- [x] Repository CI passed on the merge commit: [CI run #680](https://github.com/leenusdarnal/ForgeKit/actions/runs/50657651585).
- [x] Post-merge site CI passed on the merge commit, including browser, keyboard and accessibility coverage: [site CI #452](https://github.com/leenusdarnal/ForgeKit/actions/runs/50657651522).
- [ ] Repeat both required workflows on the final release candidate after all release-preparation changes merge.
- [x] Review current Dependabot alert inbox: owner-supplied screenshot showed zero open and zero closed alerts at capture time; this is point-in-time evidence.
- [x] Manually compare selected high-value transitive packages against published advisories; no affected-version match was identified in the selected set. See the package/version table in the security review.
- [x] Remaining lockfile entries were not individually matched against advisory databases. **Owner accepted this documented, non-exhaustive review boundary for v0.1.0 on 20 December 2026.** No scanner was run; this is not an exhaustive transitive dependency audit or a claim that all dependencies are vulnerability-free.
- [x] Scanner execution remains outside this release work; no scanner package, MCP scanner or scanner benchmark was run.
- [x] Security policy and private vulnerability-reporting route are present.

## Documentation, templates and release notes

- [x] Version-specific changelog draft prepared: [v0.1.0 notes](CHANGELOG-v0.1.0-DRAFT.md).
- [x] Generic release checklist adapted into this version-specific evidence checklist.
- [x] Database migration, customer-data backup and data-integrity items: **N/A** — ForgeKit is a guide/skills repository and does not operate a customer-data application or database.
- [x] Application deployment, production monitoring and service rollback: **N/A** — no hosted ForgeKit application exists. Documentation-site publishing is a separate owner-controlled operation.
- [ ] Move the approved dated notes into the root `CHANGELOG.md` and start a fresh Unreleased section when the release commit is frozen.
- [ ] Confirm no broken or misleading user-facing links in the final release diff.

## Release and publication controls

- [x] GitHub Pages workflow is manual-only and guarded to publish from `main`.
- [x] No automatic deployment is coupled to tags or GitHub Releases.
- [ ] Confirm exact release commit on `main`.
- [ ] Record explicit owner Go approval and approval date.
- [ ] Create annotated `v0.1.0` tag only after approval.
- [ ] Create GitHub Release only after approval, using the final dated changelog.
- [ ] Record final tag, release URL, commit SHA and exact-commit CI links.
- [ ] If site publication is separately authorized, dispatch the Pages workflow manually and verify the hosted URL. No production deployment is authorized by this checklist.

## Deferred work and release limitations

- [x] Issue #21 — independent developer adoption pilot — remains deferred; no independent adoption claim.
- [x] Issue #22 — controlled cross-agent skill revalidation — remains deferred; no controlled cross-agent trial claim.
- [x] Scanner execution and benchmarking remain outside scope.
- [x] No `.claude/skills/` mirror or live Claude compatibility trial is claimed.
- [x] Documented host paths are based on official documentation; they do not guarantee that a given client/version loads or follows the skills.

## Decision

- Go / No-go: **NO-GO — the owner has accepted the documented non-exhaustive transitive dependency review boundary; final release-candidate CI, final diff/link verification and explicit release-owner Go approval are still required.**
- Decision owner: pending
- Decision date: pending
- Version/date: proposed `v0.1.0`, 21 December 2026
- Approval: **not granted**
- Tag / GitHub Release / production Pages deployment: **not created**
