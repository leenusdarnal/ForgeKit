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

- [x] Repository validation passed on preparation baseline: [CI run #660](https://github.com/leenusdarnal/ForgeKit/actions/runs/50639599675).
- [x] Documentation-site unit tests, Svelte/TypeScript checks, build, Playwright browser tests, keyboard tests and accessibility tests passed on the preparation baseline: [site run #434](https://github.com/leenusdarnal/ForgeKit/actions/runs/50639599626).
- [x] Both required workflows passed on preparation commit `6ccff3783f2f0ba617c3af5f72a984625e6c13ade5d953b5c80ecabfc19d42c9`: [repository CI #665](https://github.com/leenusdarnal/ForgeKit/actions/runs/50644245314) and [site CI #439](https://github.com/leenusdarnal/ForgeKit/actions/runs/50644245285).
- [x] Both required workflows passed on PR head `454f7f8b426ec323f7a3435e2e239b05de3424eec36f0b8929e74bffca73a3ea`: [repository CI #669](https://github.com/leenusdarnal/ForgeKit/actions/runs/50650422804) and [site CI #443](https://github.com/leenusdarnal/ForgeKit/actions/runs/50650422808). The site run included unit tests, Svelte/TypeScript checks, production build, Playwright browser tests, keyboard tests and accessibility tests. These results apply to this exact PR head only; rerun both workflows after any further changes and verify the final merge candidate.
- [x] Both required workflows passed on the previous PR head `943ee7dda4e670097fa7ced010ba5b9db4fd4bfe2fba4f6543fb1c7294e4c088`: [repository CI #676](https://github.com/leenusdarnal/ForgeKit/actions/runs/50654914470) and [site CI #448](https://github.com/leenusdarnal/ForgeKit/actions/runs/50654914463).
- [x] The latest verified PR head before this checklist correction was `ccfb06afbf58e4703a68fef2d3438f27731d1b83b9377ec661985d44177866e1`; repository CI #677 and site CI #449 both passed on that exact commit ([repository](https://github.com/leenusdarnal/ForgeKit/actions/runs/50655390487), [site](https://github.com/leenusdarnal/ForgeKit/actions/runs/50655390516)). This checklist correction creates a new PR head, so verify fresh checks before treating it as the final preparation candidate.
- [ ] Repeat both required workflows on the exact final release commit after all release-preparation changes merge.
- [ ] Inspect final diff and verify release evidence links against the final commit.

## Security and dependencies

- [x] Direct dependency versions compared with the identified public advisories; see [security and dependency review](SECURITY-DEPENDENCY-REVIEW-v0.1.0.md).
- [x] Dependency decision: retain SvelteKit 3.5.2 and Svelte 5.60.2 for this release; no matching affected-version advisory was identified in the reviewed sources. Routine updates can be evaluated separately.
- [x] Dependency remediation prepared in [PR #154](https://github.com/leenusdarnal/ForgeKit/pull/154): `sanitize-html` 2.18.2 → 2.19.0, with matching lockfile update. The manual workflow passed exact-version checks, `npm ci --no-audit --no-fund` and `npm ls sanitize-html --depth=0`; repository CI and site CI passed on the exact PR head ([repository CI #673](https://github.com/leenusdarnal/ForgeKit/actions/runs/50654594313), [site CI #447](https://github.com/leenusdarnal/ForgeKit/actions/runs/50654594095)).
- [ ] **Release blocker remains until integration:** PR #154 is still draft and unmerged; `main` still contains 2.18.2. Review and merge the dependency fix, then rerun both required workflows on the exact final release candidate. Do not treat the candidate PR's passing checks as evidence for a later commit.
- [ ] Review current transitive dependency and Dependabot findings. No complete transitive scan or Dependabot-alert inbox review is claimed.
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

- Go / No-go: **NO-GO — dependency fix is validated in an unmerged draft PR; current `main` remains affected, and release-owner approval is pending**
- Decision owner: pending
- Decision date: pending
- Version/date: proposed `v0.1.0`, 21 December 2026
- Approval: **not granted**
- Tag / GitHub Release / production Pages deployment: **not created**
