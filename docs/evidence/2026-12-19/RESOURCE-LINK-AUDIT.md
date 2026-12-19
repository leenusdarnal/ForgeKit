# Live Resource Link Audit

**Audit date:** 19 December 2026  
**Scope:** All 155 sources retained in the active ForgeKit reference catalogue  
**Pull request:** [#111 — Complete canonical resource source assessment](https://github.com/leenusdarnal/ForgeKit/pull/111)  
**Final automated run:** [Resource link audit — run](https://github.com/leenusdarnal/ForgeKit/actions/runs/50513809019)  
**Detailed results:** Download the `forgekit-resource-link-audit` artifact from the workflow run. It contains a row-per-URL CSV and JSON result set.

## Method

The audit fetched all 155 active URLs from GitHub Actions using unauthenticated HTTP GET requests, followed redirects, requested a 2 KB byte range where supported, used eight concurrent requests and a 25-second timeout. It recorded the original URL, final URL, HTTP status, content type and fetch classification.

Automated checks were supplemented with independent page retrieval and current public search for authentication-protected, bot-blocked and network-error cases. A 401/403 or CI network failure alone does not establish that a resource is dead.

This is a reachability and destination-identity audit. It does **not** certify every page's editorial quality, licensing, security, maintenance, or runtime/host compatibility.

## Final results

| Result | Count | Interpretation |
|---|---:|---|
| HTTP 2xx reachable | 146 | Successful unauthenticated fetch |
| Authentication required | 4 | Expected for MCP service endpoints; not dead links |
| HTTP 403 bot/access block | 4 | Public resources independently confirmed live |
| CI network error | 1 | Patterns.dev independently confirmed live by current public search |
| **Total checked** | **155** | **No confirmed dead links** |

### Authentication-protected endpoints

These returned HTTP 401 in an unauthenticated request and were independently confirmed to return an authentication-required response:

- GitHub Copilot MCP: `https://api.githubcopilot.com/mcp/`
- GitHub Copilot read-only MCP example: `https://api.githubcopilot.com/mcp/readonly`
- Cloudflare MCP service endpoint: `https://mcp.cloudflare.com/mcp`
- Context7 MCP OAuth endpoint: `https://mcp.context7.com/mcp/oauth`

They remain in the catalogue as protected endpoints. Their use requires the relevant account authorization and a separate integration/security review.

### HTTP 403 bot/access blocks

- **Bundlephobia:** public package-size analysis page independently confirmed live.
- **CSS-Tricks Almanac:** current public search confirms the Almanac and recent CSS-Tricks content are live.
- **Socket.dev:** official software supply-chain security site independently confirmed live.
- **WebPageTest:** independent Nimble extraction confirms the site is live. Its current page announces a new home and ownership transition involving Catchpoint/LogicMonitor.

These are classified as bot/access blocks, not dead links.

### Network error independently resolved

- **Patterns.dev:** GitHub Actions returned a network error. Current public search confirmed the official site and its design, rendering and performance-pattern content. The link remains active; monitor automated fetchability.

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

The final audit observed 20 final-URL changes. Many were routine trailing-slash or locale redirects; only the stable canonical changes above were applied. Locale-specific query parameters were not copied into the catalogue.

## Repository changes

- Added `scripts/audit-resource-links.mjs` for repeatable live checks.
- Added `.github/workflows/resource-link-audit.yml` to run the audit on relevant PR changes and on manual dispatch.
- Added per-source live audit fields to `RESOURCE-SOURCE-ASSESSMENT.csv`: HTTP status, final URL, link status, audit timestamp and exception notes.
- Updated `docs/REFERENCE-SOURCES.md` and the assessment register with the 13 canonical destinations.
- Preserved original URL spellings in `original_source_urls`.

## Decision

**No source was removed solely because of a transient fetch failure, an authentication challenge, or bot protection. No confirmed dead URL was found among the 155 retained sources.** The active catalogue remains at 155 sources. The 439 rejected sources remain excluded from the active catalogue and preserved as evidence-only records.

The automated audit is reproducible, but the remaining due-diligence gates are unchanged: individual licence terms, maintainer/maintenance status, security/privacy implications, and target-host/runtime compatibility must still be checked before adopting or integrating third-party artifacts.
