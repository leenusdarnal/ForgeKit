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

## Transitive advisory cross-check (manual research)

A manual cross-check was performed against published GitHub-reviewed npm advisories for selected packages in the committed lockfile. This is research against published affected-version ranges, not an automated dependency scan and not a claim that every one of the 141 package entries has been exhaustively reviewed.

| Locked package | Version | Published advisory reviewed | Range comparison |
|---|---:|---|---|
| `source-map-js` | 1.3.0 | GHSA-68fv-2mgg-jv7q / CVE-2026-93749 (High) | Affects `>=1.0.0, <1.2.2`; patched in 1.2.2. Locked 1.3.0 is outside the affected range. Lockfile parent paths: `postcss@8.5.35` and `@tailwindcss/node@4.3.5`. |
| `postcss` | 8.5.35 | GHSA-r28c-9q8g-f849 / CVE-2026-73646 (High) | Affects versions through 8.5.17; patched in 8.5.18. Locked 8.5.35 is outside the affected range. |
| `devalue` | 6.0.4 | GHSA-vw5p-8cq8-m7mv, GHSA-cfw5-2vxh-hr84, GHSA-77vg-94rm-hx3p, GHSA-hx4r-w6wj-j8fg and GHSA-j22f-vq7h-c4qm | Reviewed affected ranges end at 5.9.2 or earlier; locked 6.0.4 is outside the published ranges. |
| `nanoid` | 3.3.20 | GHSA-28wg-ghj8-5hjv, GHSA-xwg4-73v4-xw9w and GHSA-2v37-7h3g-55p8 | Recent 3.x advisories are fixed by 3.3.18 or earlier; locked 3.3.20 is outside those ranges. |
| `picomatch` | 4.0.7 | GHSA-c2c7-rcm5-vvqj and GHSA-3v7f-55p6-f55p | Both reviewed advisories affect versions below 4.0.4; locked 4.0.7 is outside those ranges. A separate advisory alleging a 4.0.7 ReDoS (GHSA-fc5q-39xc-vjpf) was withdrawn on 18 November 2026 as not a security issue. |
| `chokidar` | 4.0.3 | GHSA-vfj7-8cjw-p6xm (braces dependency) | The reported dependency chain concerns chokidar 2.x–3.6.0 and `braces`; the locked 4.0.3 is on the newer line that removed the `braces` dependency. |
| `fsevents` | 2.3.3 | GHSA-xv2f-5jw4-v95m / CVE-2023-45311 | The malware incident affected versions before 1.2.11; the locked 2.x release is outside the affected range. |
| `vite` | 8.4.2 | GHSA-p4f5-76q4-ffq7 (critical, CVE-2026-140097), GHSA-9jrq-w75r-8gcw, GHSA-vfpm-58rq-9qcg and GHSA-rq7h-c2jc-7f22 | The reviewed 2026 advisories affect earlier 8.0–8.3 release ranges and are fixed in 8.3.7 or earlier; locked 8.4.2 is outside those ranges. |
| `svelte` | 5.60.2 | GHSA-6738-r8g5-qwp3, GHSA-f7gr-6p89-r883, GHSA-phwv-c562-gvmh, GHSA-9rmh-mm8f-r9h6 and GHSA-rcqx-6q8c-2c42 | Reviewed affected ranges end at 5.55.6 or earlier; locked 5.60.2 is outside those ranges. |
| `marked` | 18.4.1 | GHSA-6v9c-7cg6-27q7 (High) | Affects 18.0.0–18.0.1; patched in 18.0.2. Locked 18.4.1 is outside the affected range. |
| `@sveltejs/kit` | 3.5.2 | GHSA-PFHG-Q3QV-9Q6R | Affects versions before 3.0.0; fixed in 3.0.0. Locked 3.5.2 is outside the affected range. |
| `sanitize-html` | 2.19.0 | GHSA-vccv-cmxp-4j9h, GHSA-g8qq-57p8-ggw5, GHSA-9mrh-v2v3-xpfm, plus the seven 16 December 2026 advisories above | The older advisories are fixed in 2.17.3–2.17.7; the seven December advisories are fixed in 2.19.0. Locked 2.19.0 is outside all reviewed affected ranges. |

The `undici-types@8.9.0` entry is a TypeScript declaration package, not the `undici` runtime package. The undici advisories found during research target the runtime package and do not establish a vulnerability in this type-only package. No `undici` runtime package entry appears in the inspected lockfile.

These checks found no affected-version match among the selected packages. They do not establish that every other transitive package is clear, and package-version comparison alone does not determine exploitability or reachability in the application.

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
- The site is a static documentation site; it is not a hosted application or customer-data service.

## Findings and required decisions

1. **Sanitizer remediation integrated:** `sanitize-html@2.19.0` is now present in `main` following PR [#154](https://github.com/leenusdarnal/ForgeKit/pull/154), merge commit `b3f5546c1808c1d08f4dae21c91451a961e988db3a48071242194ba7de031db9`. The manually dispatched workflow validated the exact versions, `npm ci --no-audit --no-fund`, and `npm ls sanitize-html --depth=0`; both PR workflows passed on the exact PR head. Repository CI #680 and site CI #452 both passed on the merge commit; the site run included browser, keyboard and accessibility tests. Repeat both workflows on the final release candidate.
2. The lockfile was generated and validated by the repository workflow; it was not hand-edited. The merged dependency fix is part of `main`, not merely the release-evidence branch.
3. The reviewed versions of SvelteKit, Svelte, adapter-static, marked and Vite had no matching affected-version advisory identified in the sources reviewed. Routine newer releases should be handled separately unless a fresh advisory review changes that conclusion.
4. This is not a complete transitive dependency audit. The owner-supplied Dependabot alerts screenshot shows zero open and zero closed alerts at capture time, but does not substitute for advisory matching across every resolved transitive package. No npm audit, OSV scan, secret scan, third-party scanner or other scanner was executed. The workflow's `npm ci` and `npm ls sanitize-html --depth=0` checks validate installation and the direct package, not the absence of vulnerabilities throughout the dependency tree.
5. Transitive package findings, license changes and advisories not found by this research remain unverified. The Dependabot inbox was checked and showed zero open and zero closed alerts at capture time; recheck it before release approval because its state can change.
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
- https://github.com/advisories/GHSA-68fv-2mgg-jv7q
- https://github.com/advisories/GHSA-r28c-9q8g-f849
- https://github.com/advisories/GHSA-vw5p-8cq8-m7mv
- https://github.com/advisories/GHSA-cfw5-2vxh-hr84
- https://github.com/advisories/GHSA-77vg-94rm-hx3p
- https://github.com/advisories/GHSA-hx4r-w6wj-j8fg
- https://github.com/advisories/GHSA-j22f-vq7h-c4qm
- https://github.com/advisories/GHSA-28wg-ghj8-5hjv
- https://github.com/advisories/GHSA-xwg4-73v4-xw9w
- https://github.com/advisories/GHSA-2v37-7h3g-55p8
- https://github.com/advisories/GHSA-c2c7-rcm5-vvqj
- https://github.com/advisories/GHSA-3v7f-55p6-f55p
- https://github.com/advisories/GHSA-fc5q-39xc-vjpf
- https://github.com/advisories/GHSA-vfj7-8cjw-p6xm
- https://github.com/advisories/GHSA-xv2f-5jw4-v95m
- https://github.com/advisories/GHSA-p4f5-76q4-ffq7
- https://github.com/advisories/GHSA-9jrq-w75r-8gcw
- https://github.com/advisories/GHSA-vfpm-58rq-9qcg
- https://github.com/advisories/GHSA-rq7h-c2jc-7f22
- https://github.com/advisories/GHSA-6738-r8g5-qwp3
- https://github.com/advisories/GHSA-f7gr-6p89-r883
- https://github.com/advisories/GHSA-phwv-c562-gvmh
- https://github.com/advisories/GHSA-9rmh-mm8f-r9h6
- https://github.com/advisories/GHSA-rcqx-6q8c-2c42
- https://github.com/advisories/GHSA-6v9c-7cg6-27q7
- https://github.com/advisories/GHSA-PFHG-Q3QV-9Q6R
- https://github.com/advisories/GHSA-vccv-cmxp-4j9h
- https://github.com/advisories/GHSA-g8qq-57p8-ggw5
- https://github.com/advisories/GHSA-9mrh-v2v3-xpfm
