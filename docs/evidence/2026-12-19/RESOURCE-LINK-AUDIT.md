# Live Resource Link Audit

**Audit date:** 19 December 2026  
**Scope:** All 155 sources retained in the active ForgeKit reference catalogue  
**Pull request:** [#111 — Complete canonical resource source assessment](https://github.com/leenusdarnal/ForgeKit/pull/111)  
**Automated run:** [Resource link audit — run 3](https://github.com/leenusdarnal/ForgeKit/actions/runs/50513006568)  
**Detailed results:** Download the `forgekit-resource-link-audit` artifact from the workflow run. It contains a row-per-URL CSV and JSON result set.

## Method

The audit fetched all 155 active URLs from GitHub Actions using unauthenticated HTTP GET requests, followed redirects, requested a 2 KB byte range where supported, used eight concurrent requests and a 25-second timeout. It recorded the original URL, final URL, HTTP status, content type and fetch classification.

Automated checks were supplemented with independent page retrieval and public search for authentication-protected, bot-blocked and network-error cases. This was necessary because a 401/403 or a CI network failure does not by itself establish that a public resource is dead.

This is a reachability and destination-identity audit. It does **not** certify every page's editorial quality, licensing, security, maintenance, or runtime/host compatibility.

## Results

| Result | Count | Interpretation |
|---|---:|---|
| HTTP 2xx reachable | 147 | Successful unauthenticated fetch |
| Authentication required | 4 | Expected for MCP service endpoints; not dead links |
| HTTP 403 bot/access block | 2 | Public sites independently confirmed live |
| CI network error | 2 | Independently confirmed live by other sources |
| **Total checked** | **155** | **No confirmed dead links** |

### Authentication-protected endpoints

These returned HTTP 401 in an unauthenticated request and were independently confirmed to return an authentication-required response:

- GitHub Copilot MCP: `https://api.githubcopilot.com/mcp/`
- GitHub Copilot read-only MCP example: `https://api.githubcopilot.com/mcp/readonly`
- Cloudflare MCP service endpoint: `https://mcp.cloudflare.com/mcp`
- Context7 MCP OAuth endpoint: `https://mcp.context7.com/mcp/oauth`

They remain in the catalogue as protected endpoints. Their use still requires the relevant account authorization and separate integration/security review.

### Bot/access blocks

- Bundlephobia returned HTTP 403 to the GitHub Actions fetcher. Independent public retrieval/search confirmed its package-size analysis page is live.
- Socket.dev returned HTTP 403 to the GitHub Actions fetcher. Independent public search confirmed the official software supply-chain security site is live.

These are classified as access/bot blocks, not dead links.

### Network errors independently resolved

- **WebPageTest:** the CI fetch failed, but Nimble independently retrieved the site. Its current page announces a new home and ownership transition involving Catchpoint/LogicMonitor. The URL was canonicalized to `https://www.webpagetest.org/`; keep under review for future service/ownership changes.
- **Patterns.dev:** CI and the independent extraction service both failed, but current public search confirmed the official site and its design, rendering and performance-pattern content. The link remains active; automated fetchability should be monitored.

## Canonical URL updates

The active catalogue and source register were updated for 13 links where a stable canonical destination was established. The original source URL values remain preserved in the register's `original_source_urls` field.

| Resource | Updated destination |
|---|---|
| WebPageTest | https://www.webpagetest.org/ |
| OWASP Top 10 | https://owasp.org/projects/top-ten |
| Mozilla Observatory | https://developer.mozilla.org/en-US/observatory |
| Trivy documentation | https://trivy.dev/docs/latest/guide/ |
| Architecture Decision Records | https://github.com/architecture-decision-record/architecture-decision-record |
| Spectral | https://stoplight.io/open-source/spectral |
| OWASP Top 10 for Agentic Applications 2026 | https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/ |
| MDN Web Docs | https://developer.mozilla.org/en-US/ |
| MCP introduction | https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro |
| MCP security best practices | https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices |
| OpenHands | https://www.openhands.dev/ |
| Promptfoo | https://www.promptfoo.dev/ |
| Chrome Modern Web Guidance | https://developer.chrome.com/docs/modern-web-guidance |

The audit observed 32 final-URL changes in total. Many were routine trailing-slash or locale redirects; only the stable canonical changes above were applied. Locale-specific query parameters were not copied into the catalogue.

## Repository changes

- Added `scripts/audit-resource-links.mjs` for repeatable live checks.
- Added `.github/workflows/resource-link-audit.yml` to run the audit on relevant PR changes and on manual dispatch.
- Added per-source live audit fields to `RESOURCE-SOURCE-ASSESSMENT.csv`: HTTP status, final URL, link status, audit timestamp and notes.
- Updated `docs/REFERENCE-SOURCES.md` and the assessment register with the 13 canonical destinations.
- Preserved original URL spellings in `original_source_urls`.

## Decision

**No source was removed solely because of a transient fetch failure, an authentication challenge, or bot protection. No confirmed dead URL was found among the 155 retained sources.** The active catalogue remains at 155 sources. The 439 rejected sources remain excluded from the active catalogue and preserved as evidence-only records.

The automated audit is reproducible, but the remaining due-diligence gates are unchanged: individual licence terms, maintainer/maintenance status, security/privacy implications, and target-host/runtime compatibility must still be checked before adopting or integrating third-party artifacts.
