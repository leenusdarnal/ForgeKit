# First-release security and dependency review

- Review date: 20 December 2026
- Proposed release: `v0.1.0` (pending owner approval)
- Reviewed source: `main` at merge commit `b3f5546c1808c1d08f4dae21c91451a961e988db3a48071242194ba7de031db9` (20 December 2026)
- Remediation: PR [#154](https://github.com/leenusdarnal/ForgeKit/pull/154), merged at `b3f5546c1808c1d08f4dae21c91451a961e988db3a48071242194ba7de031db9`
- Scope: six direct documentation-site dependencies and relevant public advisories; research-only review, no scanner execution.

## Direct dependency review

Versions below are taken from `site/package.json` and `site/package-lock.json`.

| Package | Locked version | Advisory comparison | Finding |
|---|---:|---|---|
| `@sveltejs/kit` | 3.5.2 | The reviewed November 2026 advisories include multiple issues patched in 3.4.1; their affected ranges end at 3.4.0. | No affected-version match identified in the sources reviewed. The locked version is later than the published fixes. Upstream 3.5.3 is a routine update, not a security-required fix identified here. |
| `svelte` | 5.60.2 | The reviewed November 2026 advisories include GHSA-p965-6jxv-r66x, affecting versions through 5.59.1 and fixed in 5.59.2. | No affected-version match identified in the sources reviewed. The locked version is later than the published fix. Upstream 5.62.0 is a routine update, not a security-required fix identified here. |
| `@sveltejs/adapter-static` | 4.0.1 | GHSA-jf9x-2fg2-hx4w / CVE-2026-128121 affects versions before 4.0.1 in the 4.x line. | Locked version is the patched release. |
| `marked` | 18.4.1 | GHSA-6v9c-7cg6-27q7 affects 18.0.0 and 18.0.1; fixed in 18.0.2. | No affected-version match identified in the sources reviewed. The locked version is later than the published fix. Upstream 18.4.2 is a routine update, not a security-required fix identified here. |
| `sanitize-html` | 2.19.0 on `main` (merged PR #154) | Seven maintainer advisories published 16 December 2026 list affected ranges that include 2.18.2 and identify 2.19.0 as the patched release. | The maintainer-fixed 2.19.0 release is now on `main`. Repository CI #680 and site CI #452 both passed on merge commit `b3f5546`; site CI included browser, keyboard and accessibility tests. |
| `vite` | 8.4.2 | The reviewed stable-release advisory GHSA-p4f5-76q4-ffq7 affects earlier branches through 8.3.6; GHSA-qppr-rxr4-jjq2 is limited to 8.4.0 beta.1. | No affected-version match identified in the sources reviewed. The locked stable version is outside those ranges. |

## sanitize-html findings requiring remediation

The maintainer's 2.19.0 changelog and associated advisories identify these issues as fixed in 2.19.0. The exact preconditions differ; a package-version match does not by itself prove that every issue is exploitable through this site's current content flow.

| Advisory | Affected range includes 2.18.2 | Reported condition / impact |
|---|---|---|
| GHSA-2pw5-vc84-pwrf | `>=2.3.1, <2.19.0` | Protocol-relative iframe/script URLs can bypass configured host allowlists when those allowlist options are used. |
| GHSA-4m5f-qw5x-r9c8 | `<2.19.0` | Case-preserving parsing with uppercase URL attributes can bypass URL and host checks. |
| GHSA-6378-xpwf-68gg | `>=2.18.0, <2.19.0` | A discarded iframe fallback inside allowed SVG/style content can reintroduce markup. |
| GHSA-8mgp-5mfc-m69w | `<2.19.0` | A nested noscript inside discarded content can result in live markup being emitted under the documented nonTextTags configuration. |
| GHSA-c66r-83j7-mw2j | `<2.19.0` | Deeply nested HTML can cause excessive processing; the maintainer changelog records a nesting-depth bound in 2.19.0. |
| GHSA-cf69-6xgm-vvhf | `<2.19.0` | A long comma sequence in an allowed srcset value can cause quadratic processing; applicability depends on allowing the relevant image attributes. |
| GHSA-w6cg-jj4j-v96r | `<2.19.0` | Repeated copying while removing HTML comments from URLs can cause quadratic processing; the maintainer changelog records a linear-time fix in 2.19.0. |

The site is built as a static documentation site, which reduces the relevance of request-time server denial-of-service scenarios. The affected 2.18.2 package has now been replaced by the maintainer-fixed 2.19.0 release on `main`; both post-merge workflows passed on merge commit `b3f5546`.

## Current sanitizer configuration and exposure

The current `site/src/lib/server/markdown.ts` call site was inspected. It allows `a`, `img` and a restricted set of text/documentation tags; its attribute allowlist does not include `srcset`; it does not allow `iframe`, `script`, `svg` or `style`; it uses the default lower-case parsing behavior and sets `allowProtocolRelative: false`. The sanitizer runs while repository Markdown is rendered for the static documentation build.

Consequently, several advisory proof conditions are not enabled by the current configuration: iframe/script host allowlists, case-preserving parsing, SVG/style iframe fallback, and srcset processing. The URL-comment processing issue (GHSA-w6cg-jj4j-v96r) concerns URL attributes and is the most directly relevant vector to review; deeply nested HTML processing (GHSA-c66r-83j7-mw2j) is also a package-level availability concern. Because source content is committed to the repository and rendered at build time, this is not equivalent to exposing a public request-time HTML sanitizer endpoint. This configuration review narrows likely exposure; it does not change the affected package-version ranges or remove the requirement to update before release.

## Lockfile inventory and Dependabot configuration

The committed npm lockfile is lockfile version 3 and contains 141 package entries: 90 production and 51 development entries. Optional and peer metadata overlap those totals. This is an inventory of the resolved dependency graph, not a vulnerability assessment; no advisory matching or scanner was run against these 141 entries.

The committed `.github/dependabot.yml` configures weekly checks for GitHub Actions and npm in `/site`, a seven-day npm cooldown, a grouped development-dependency update rule, and an ignore rule for TypeScript major **version updates**. GitHub's current documentation states that `ignore.update-types` applies to version updates, not security updates. Therefore, the TypeScript major-version ignore is not evidence that TypeScript security updates are suppressed.

Repository-owner screenshots supplied during this review confirm the following GitHub settings: dependency graph ON; Dependabot alerts ON; one auto-triage rule enabled; automatic dependency submission OFF; malware alerts OFF; Dependabot security updates OFF; and grouped security updates OFF. Dependabot version updates remain configured through the committed YAML file.

A separate owner-supplied screenshot of the Dependabot alerts page shows the filter `is:open`, with **Open 0** and **Closed 0**, and the message “There are no open Dependabot alerts for this repository.” The page states that dependency files were checked about one minute earlier. This is point-in-time evidence that the repository had no open Dependabot alerts when the screenshot was captured. It does not establish that the complete dependency tree has no vulnerabilities, that no alerts existed historically, or that other security checks are clean.

## Other controls reviewed

- `site/package-lock.json` is committed and the site CI uses `npm ci`.
- Dependabot is configured for weekly GitHub Actions and npm version updates, with a seven-day npm cooldown and grouped development dependencies. The owner-supplied repository settings screenshot confirms the dependency graph and Dependabot alerts are enabled; automatic Dependabot security updates and malware alerts are disabled.
- GitHub Actions in the Pages workflow are pinned to full commit SHAs.
- The repository has a private vulnerability-reporting policy in `SECURITY.md`.
- Owner-supplied GitHub screenshots confirm Dependabot alerts are enabled and show zero open and zero closed alerts at the time of capture; this is a point-in-time inbox observation, not a complete transitive dependency audit.
- The site is a static documentation site; it is not a hosted application or customer-data service.

## Findings and required decisions

1. **Sanitizer remediation integrated:** `sanitize-html@2.19.0` is now present in `main` following PR [#154](https://github.com/leenusdarnal/ForgeKit/pull/154), merge commit `b3f5546c1808c1d08f4dae21c91451a961e988db3a48071242194ba7de031db9`. The manually dispatched workflow validated the exact versions, `npm ci --no-audit --no-fund`, and `npm ls sanitize-html --depth=0`; both PR workflows passed on the exact PR head. Repository CI #680 and site CI #452 both passed on the merge commit; the site run included browser, keyboard and accessibility tests. Repeat both workflows on the final release candidate.
2. The lockfile was generated and validated by the repository workflow; it was not hand-edited. The merged dependency fix is part of `main`, not merely the release-evidence branch.
3. The reviewed versions of SvelteKit, Svelte, adapter-static, marked and Vite had no matching affected-version advisory identified in the sources reviewed. Routine newer releases should be handled separately unless a fresh advisory review changes that conclusion.
4. This is not a complete transitive dependency audit. The owner-supplied Dependabot alerts screenshot shows zero open and zero closed alerts at capture time, but does not substitute for advisory matching across every resolved transitive package. No npm audit, OSV scan, secret scan, third-party scanner or other scanner was executed. The workflow's `npm ci` and `npm ls sanitize-html --depth=0` checks validate installation and the direct package, not the absence of vulnerabilities throughout the dependency tree.
5. Transitive package findings, current Dependabot alert state, license changes and advisories not found by this research remain unverified. Review and triage them before release approval.
6. Do not describe this review as a security certification or as proof that the complete dependency tree is vulnerability-free.

## Advisory and upstream references

- https://github.com/apostrophecms/apostrophe/security/advisories/GHSA-2pw5-vc84-pwrf
- https://github.com/apostrophecms/apostrophe/security/advisories/GHSA-4m5f-qw5x-r9c8
- https://github.com/apostrophecms/apostrophe/security/advisories/GHSA-6378-xpwf-68gg
- https://github.com/apostrophecms/apostrophe/security/advisories/GHSA-8mgp-5mfc-m69w
- https://github.com/apostrophecms/apostrophe/security/advisories/GHSA-c66r-83j7-mw2j
- https://github.com/apostrophecms/apostrophe/security/advisories/GHSA-cf69-6xgm-vvhf
- https://github.com/apostrophecms/apostrophe/security/advisories/GHSA-w6cg-jj4j-v96r
- https://github.com/apostrophecms/apostrophe/blob/main/packages/sanitize-html/CHANGELOG.md
- https://github.com/advisories/GHSA-jf9x-2fg2-hx4w
- https://github.com/sveltejs/kit/security/advisories/GHSA-59wf-wmcq-r5j8
- https://github.com/sveltejs/kit/security/advisories/GHSA-c35j-4mwc-3m4j
- https://github.com/sveltejs/kit/security/advisories/GHSA-ggm8-cv6q-2c35
- https://github.com/sveltejs/kit/security/advisories/GHSA-mqj6-p822-rq2j
- https://github.com/sveltejs/kit/security/advisories/GHSA-p442-5rpj-jqg7
- https://github.com/sveltejs/kit/security/advisories/GHSA-4f37-qxr7-j52m
- https://github.com/sveltejs/kit/security/advisories/GHSA-x35v-76jc-m8f5
- https://github.com/sveltejs/kit/security/advisories/GHSA-5r92-qw5m-rwrr
- https://github.com/advisories/GHSA-p965-6jxv-r66x
- https://github.com/advisories/GHSA-6v9c-7cg6-27q7
- https://github.com/advisories/GHSA-p4f5-76q4-ffq7
- https://github.com/vitejs/vite/security/advisories/GHSA-qppr-rxr4-jjq2
- https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference
- https://docs.github.com/en/code-security/concepts/supply-chain-security/dependabot-security-updates
