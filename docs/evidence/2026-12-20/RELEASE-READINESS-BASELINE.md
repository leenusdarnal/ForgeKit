# Release-readiness baseline review — 20 December 2026

## Purpose and status

This is a dated readiness snapshot of the current `main` baseline, not a release approval, release checklist sign-off, or claim that a version is ready to publish.

- Repository: `leenusdarnal/ForgeKit`
- Reviewed baseline commit: `1911e4da0580368b73d7574532f9fe53cb89e54c6bc55d066bafaf863ce416a9`
- Baseline commit date: 20 December 2026
- Release version: not selected
- Planned release date: not selected
- Release owner / decision: pending explicit owner decision
- GitHub releases and version tags: none found at the time of review

The first formal release must follow [RELEASE-POLICY.md](../../RELEASE-POLICY.md). This report records evidence and remaining work; it does not replace the release checklist.

## Verified baseline evidence

| Area | Result | Evidence / limitation |
|---|---|---|
| Main branch | Pass | The reviewed commit is on `main`. |
| Repository validation | Pass | [Main commit workflow run](https://github.com/leenusdarnal/ForgeKit/actions/runs/50637947555) completed successfully on the exact baseline commit. |
| Documentation-site CI | Pass | [Main commit workflow run](https://github.com/leenusdarnal/ForgeKit/actions/runs/50637947716) completed successfully on the exact baseline commit. |
| Site test coverage | Pass | Unit tests, Svelte/TypeScript checks, site build, Playwright Chromium installation, browser, keyboard and accessibility tests all completed successfully in the site workflow. |
| Changelog | Partial | An Unreleased section exists and includes the recent onboarding changes. It has not been converted into a dated version section. |
| Licensing | Present | Root MIT license is present. This is a presence check, not a new legal review of every historical contribution. |
| Security reporting | Present | `SECURITY.md` documents private vulnerability reporting and safe-use expectations. No fresh vulnerability or dependency scan is claimed here. |
| Contribution guidance | Present | `CONTRIBUTING.md` documents repository and site validation commands and review expectations. |
| Release policy | Present | Semantic versioning, annotated tags, changelog, exact-commit CI and explicit owner approval are defined in `docs/RELEASE-POLICY.md`. |
| Release checklist | Template only | `templates/release-checklist.md` is generic and uncompleted; no release-specific sign-off exists. |
| Release/tag inventory | None | GitHub Releases and tag refs queries returned empty lists during this review. |

## Scope-specific checklist interpretation

ForgeKit is a guide-first repository with a documentation site, not a hosted application or data-processing service. For a documentation/skills release:

- Database migrations, customer-data backups and data-integrity checks are not applicable to the current product scope.
- Application deployment, production monitoring and service rollback are not applicable to the repository itself.
- Publishing the documentation site is a separate, owner-controlled Pages action. The successful CI site build is not a production deployment or hosted smoke test.
- Release artifacts must still be traceable to the approved `main` commit, and the version tag and GitHub Release must be created only after approval.

These scope distinctions do not waive review of security, provenance, licensing, compatibility claims, skill contracts, templates, links or known limitations.

## Remaining gates before a formal release

1. Select the intended version under the pre-1.0 rules in the release policy. No version is assigned by this report.
2. Complete a fresh release-scope review of the guides, five canonical skills and host mirrors, templates, validator, reference catalogue, site and known limitations on the proposed release commit.
3. Review security and dependency findings for the proposed release. This report does not claim a fresh dependency audit or vulnerability scan.
4. Reconcile the Unreleased changelog into the chosen dated version section and prepare user-facing release notes, including material limitations.
5. Complete a release-specific checklist with evidence links. Mark genuinely inapplicable application/data/deployment items as N/A with a reason rather than silently leaving them unchecked.
6. Confirm the exact proposed release commit is on `main`, then verify repository validation and documentation-site CI pass on that exact commit.
7. Record the release owner’s explicit Go decision and approval date.
8. Only after those gates are met, create an annotated `vX.Y.Z` tag and GitHub Release as specified by the policy. Do not couple the release tag to Pages publication.

## Deferred work and limitations

- The independent developer adoption pilot (Issue #21) and controlled cross-agent skill revalidation (Issue #22) remain deferred. No independent adoption or controlled cross-agent trial is claimed by this review.
- Scanner/linter candidates remain evidence-only. No third-party scanner package or MCP service was installed or executed, and no scanner benchmark is claimed.
- Existing repository and site CI results demonstrate that the configured checks passed; they do not establish that every real-world agent host behaves identically or that all guidance has been independently validated.
- The reviewed baseline can change before a release. All exact-commit checks must be repeated against the eventual proposed release commit.

## Decision

**Current result: release preparation may continue; formal release is not approved by this report.**

- Go / No-go: **No-go for publishing at this time**
- Decision owner: pending
- Decision date: pending
- Release version/date: pending

This is a readiness finding, not a request to create a tag or GitHub Release.
