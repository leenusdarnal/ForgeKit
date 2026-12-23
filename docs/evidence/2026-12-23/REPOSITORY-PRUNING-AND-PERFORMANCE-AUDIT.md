# ForgeKit repository pruning and performance audit

**Audit date:** 23 December 2026  
**Target:** ForgeKit repository and static documentation site  
**Baseline:** main at `ae997628dfb8dd75e2c16157bcda7cccb67db990dc94406e2ef75c548707bb5c`

## Executive summary

This audit focused on reducing maintenance overhead, eliminating public-facing outbound links, removing redundant external research, and improving the static documentation site's build path without adding dependencies or changing the guide-first product boundary.

The branch removes 53 obsolete tracked files and adds one concise current audit record, reducing the tracked tree from 222 files / 4,967,205 bytes to 170 files / 1,678,003 bytes (a net reduction of 3,289,202 bytes, approximately 66.2%). It retains the five canonical skills, core guides, templates, examples, documentation-site routes and regression tests. 

## Cleanup decisions

- Removed obsolete third-party source inventories, link audits, vendor-by-vendor reviews, tool candidate comparisons and large CSV ledgers after extracting reusable methods into canonical guides.
- Removed completed internal site-design plans and obsolete tests coupled only to deleted source ledgers.
- Retained project-specific audits, release records, controlled validation reports and the historical Lighthouse observations where they still provide project evidence.
- Removed outbound URLs from retained evidence while preserving source names, decisions, dates, limitations and result summaries.
- Rewrote the evidence index to list only retained project records.
- Kept issues #21 and #22 deferred. No independent adoption pilot or controlled cross-agent revalidation was started.

## External-link policy

- Removed GitHub source, repository and feedback links from the public site navigation and article pages.
- Markdown links to external websites are rendered as ordinary text; remote Markdown images are not requested.
- The repository validator checks every tracked Markdown file, including evidence, site documentation, tests and fixtures, and rejects external destinations and bare external URLs outside code examples.
- Browser coverage checks every generated public route for outbound anchors, remote images and external network requests.
- No vendor catalogue, external URL checker or link-monitoring workflow is maintained.

Operational URL strings remain only where required by the product or build contract: canonical origin and social metadata for GitHub Pages, sitemap namespace, pinned GitHub Actions references and locked package-registry resolution. These are not user-facing outbound navigation links and must not be deleted without replacing the hosting or build mechanism.

## Documentation-site performance changes

- Added a production build-process cache for parsed Markdown collections. Article and section prerender loaders now reuse the same parsed article objects rather than rereading and reparsing the full library for every route. Development mode deliberately bypasses this cache so edited Markdown remains fresh.
- Preserved the fast null result for unknown article routes.
- Removed the duplicated 220-character excerpt from the search JSON; excerpts are generated from the already-present body text when a search result is produced.
- Cache normalized search documents between keystrokes and precompute collection-card search text when a collection page loads, avoiding repeated full-document lowercasing on every query.
- Keep the search index lazy-loaded only when the reader opens search.
- Removed remote image loading from Markdown content.
- Removed the sticky header's large backdrop blur to reduce scroll-time compositing work.
- No new runtime dependencies, analytics, remote fonts or hosted search services were added.

## Verification requirements

The pull request must pass:
- repository unit tests and repository validation;
- complete Svelte/TypeScript checks and site unit tests;
- static production build using the project base path;
- browser, keyboard and accessibility tests;
- explicit regression coverage for content-cache reuse and zero outbound public-page links, images or network requests.

A passing build does not by itself prove a particular Lighthouse improvement. The previous Lighthouse measurements remain historical observations; collect fresh comparable mobile and desktop measurements after deployment before setting budgets or claiming numeric speed gains.

## Scope and limitations

This is a repository and source-level performance audit, not a production load test or a claim of a quantified runtime speed-up. Static pages were already pre-rendered and the search index was already lazy-loaded; the new cache primarily reduces repeated work during prerendering. Real-world performance should be measured from the deployed artifact on comparable devices and network conditions.

No dependency versions, skill contracts, public routes or v0.1.0 release tags were intentionally changed.