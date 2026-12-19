# Repository file inventory and cleanup audit

**Audit date:** 19 December 2026  
**Repository:** https://github.com/leenusdarnal/ForgeKit  
**Audited ref:** `main` at `e484b1d62e3f07a06df5be7b7a01b64c4e9122ec014cba6a3ab95039eec69f31`

## Executive summary

A recursive Git tree inspection found **186 tracked files across 67 directories**. The repository is organized around the canonical guide, five skills, templates, validation code/tests, a searchable documentation site, and dated evidence. No open pull requests were returned by the GitHub API at the time of inspection. Issues [#21](https://github.com/leenusdarnal/ForgeKit/issues/21) and [#22](https://github.com/leenusdarnal/ForgeKit/issues/22) remain open and represent real-world adoption and controlled skill revalidation, respectively.

This audit is deliberately conservative: **no file deletion is recommended from the inventory alone**. A file is not redundant merely because it is old, large, historical, or mirrored for another agent host.

## Inventory

| Area | Tracked files |
|---|---:|
| Repository root | 8 |
| `.github/` (templates, workflows, configuration) | 11 |
| `docs/` (top-level guides) | 27 |
| `docs/evidence/` (all dated and cross-agent evidence) | 26 |
| `docs/references/` | 6 |
| `skills/` (canonical skill sources) | 5 |
| `.agents/skills/` (agent distribution mirrors) | 5 |
| `.github/skills/` (Copilot distribution mirrors) | 5 |
| `templates/` | 13 |
| `scripts/` | 3 |
| `tests/` and fixtures | 14 |
| `site/` and site tests/assets | 61 |
| Other nested support files | 0 |
| **Total** | **186** |

Counts above are grouped by purpose; nested paths are assigned to one group only. The recursive tree also contains 67 directory entries.

## Findings and disposition

### 1. Skill copies are intentional mirrors — retain

The five canonical files under `skills/` are distributed to `.agents/skills/` and `.github/skills/`. These are host-specific discovery locations. They should not be deleted as duplicates. The repository's existing documentation/evidence describes mirror parity as an explicit compatibility control. Future edits should continue to update all copies together and validate byte parity.

### 2. Dated evidence is not disposable documentation — retain

The evidence archive includes source decision registers, link-audit results, pruning manifests, technical reviews, cross-agent reports and pilot records. They provide provenance for decisions in the current catalogue and preserve what was checked at a point in time. Removing them would weaken traceability and make the active catalogue's selection decisions harder to reproduce.

### 3. Large CSVs are evidence artefacts — retain pending a format review

Largest tracked files observed:

| File | Size |
|---|---:|
| `docs/evidence/2026-12-19/RESOURCE-SOURCE-ASSESSMENT.csv` | 1,311,113 bytes |
| `docs/evidence/2026-12-19/RESOURCE-LINK-AUDIT.csv` | 418,150 bytes |
| `docs/evidence/2026-12-19/RESOURCE-LINK-DEEP-RESEARCH.csv` | 301,378 bytes |
| `docs/evidence/2026-12-19/RESOURCE-CATALOGUE-PRUNING.csv` | 169,777 bytes |
| `docs/evidence/2026-12-16/REFERENCE-SOURCES-ARCHIVE-2026-12-16.md` | 139,521 bytes |

These are not accidental build outputs based on their paths and linked audit purpose. Do not delete or compress them without checking downstream references, reproducibility needs, and whether a smaller canonical representation preserves all row-level evidence.

### 4. Social preview image is a published asset — retain

`site/static/og-default.png` is 756,813 bytes. Its location and purpose indicate a site social-preview asset, not a disposable generated cache. Optimize only if visual and metadata checks confirm the replacement is equivalent.

### 5. Site routes, search index and browser tests are product files — retain

Generated route endpoints, sitemap/search-index source and browser tests are part of the documentation site's runtime and QA. Their generated nature does not make their tracked source files redundant.

### 6. Historical compatibility pointers require reference checks — do not bulk-delete

The evidence archive notes that compatibility stubs preserve older report paths after reorganization. Before removing any stub, search the entire repository for inbound Markdown links, issue/PR references and external references where feasible. A local-link validator alone cannot detect external bookmarks.

## Cleanup decisions

| Candidate class | Decision | Reason |
|---|---|---|
| Canonical skills | Keep | Authoritative skill source |
| Agent/Copilot skill mirrors | Keep | Host-specific discovery and compatibility |
| Historical dated evidence | Keep | Audit provenance and reproducibility |
| Large audit CSVs | Keep | Row-level source evidence |
| Site static assets | Keep | Published site functionality/metadata |
| Site tests and route sources | Keep | Runtime and regression coverage |
| Compatibility stubs | Keep pending inbound-reference audit | Preserve older links |
| Build caches / generated local output | No tracked candidates identified in this tree review | No basis for deletion |
| Other allegedly redundant documents | No deletion approved | No confirmed duplicate with zero consumers identified |

## Operational state observed

- Audited default branch: `main`, commit `e484b1d62e3f07a06df5be7b7a01b64c4e9122ec014cba6a3ab95039eec69f31`.
- Open pull requests: none returned by the GitHub API query.
- Open issues: #21 developer adoption pilot; #22 controlled five-skill revalidation.
- This audit does not claim that the two open workstreams can be completed without external participants or independent review.

## Recommended next work

1. Run a repository-wide inbound-reference analysis for historical compatibility stubs and dated report paths.
2. Compare the three skill distribution trees byte-for-byte and retain a CI parity gate.
3. Inspect site content discovery/catalogue generation to ensure every public guide is indexed exactly once.
4. Review the validator's coverage of orphaned Markdown files and navigation reachability; add a report-only orphan check before considering enforcement.
5. Keep deletion as a separate, reviewable change with a manifest of paths, inbound-reference evidence and recovery instructions.

## Scope and limitations

This was a read-only recursive tree and metadata inventory plus targeted review of repository navigation, evidence index, roadmap and outstanding issues. It was not a full content-level semantic duplicate scan of all 186 files, a filesystem checkout, a license/security audit, or a proof that every external inbound link has been found. No files were deleted. A passing CI result on the audited base commit is not a substitute for fresh checks on any future change.
