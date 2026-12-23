# Manual revalidation of unclear resource URLs

**Review date:** 19 December 2026  
**Scope:** Follow-up to the 406-URL page-extraction audit. Nine source rows were previously marked unclear and one row returned an explicit not-found page.  
**Method:** Direct page inspection where available, official product notices, product-owner documentation, and official repositories/package records. A crawler timeout or blocked browser session is not treated as proof of retirement.  
**Status:** Ten resource rows manually reviewed; some exact homepages remain inaccessible, so their operational state is deliberately left unresolved.

## Findings

| Source row | Resource | Revalidation result | Disposition |
|---:|---|---|---|
| 118 | Dora | The official site currently carries a shutdown notice stating Dora will shut down on **1 May 2026**. That announced date has passed as of this review. Some old Dora AI route content remains discoverable, but stale pages do not establish that the service is operating. | Treat the former Dora website-builder service as retired; preserve the historical URL and do not recommend it as an active product. |
| 125 | Automator for Figma | The domain could not be read by the independent browser in this review. The official Figma Community plugin listing still identifies Automator and records version 122 dated **15 August 2023**, with a “last updated 3 years ago” indicator in the listing snapshot. That proves the plugin listing persists, not that the service is actively maintained or fully operational. | Leave operational status **unclear**. Record the Figma listing as the strongest public identity evidence and verify product access/support before recommending it. |
| 128 | Specify | Specify's own closure announcement, published **25 October 2024**, says the service would sunset on **15 November 2024**. The homepage still presents old marketing content and links to the goodbye announcement. | Treat the hosted Specify service as sunset/retired. The presence of a landing page is not evidence that accounts, API, CLI integrations or sync service remain operational. |
| 196 | Forge Icons | The first extraction returned a page titled “This page doesn’t exist” and classified the destination as not-found. A second independent read could not complete, so the current deployment state could not be reconfirmed during this manual pass. No canonical upstream repository or replacement was established. | Retain the original not-found snapshot, but do not claim that the underlying project or repository was permanently deleted. Keep the item unresolved pending a canonical owner/repository or working deployment URL. |
| 204 | Mono Icons | The homepage could not be read in this pass, but the mono-company/mono-icons repository remains public and identifies the SVG/webfont icon set under MIT. The npm package lists version 1.3.1, also MIT, last published about five years ago. | The resource is not wholly missing: the source repository and package are discoverable. Keep homepage reachability unconfirmed and flag the package's old publication date as a maintenance signal, not proof of abandonment. |
| 239 | WebPageTest | WebPageTest remains a live project. Catchpoint's official product update says the new commercial service home is Catchpoint's WebPageTest page while **webpagetest.org continues as the open-source/community hub**. The current console is discoverable at newdev.webpagetest.org, and the official Catchpoint/WebPageTest repository remains public. | Treat the original crawl failure as an access/crawl issue, not product retirement. Link the current Catchpoint service and retain the original .org community/project distinction. |
| 269 | Cosmos | The domain redirects to , where the current page loads and describes visual inspiration search, collections, collaboration and saving content from across the web. | Mark as live with canonical URL ` |
| 341 | APCA Contrast Calculator | The original calculator path is stale. The official Myndex SAPC-APCA documentation repository states that the APCA tool is now at APCAcontrast.com; the official APCA tools catalogue describes the APCA W3 tool as the canonical demonstration tool. The migration was announced in the project discussions on **17 April 2025**. | Update the canonical destination to ` Keep the old Myndex path as a legacy source reference; no direct HTTP redirect was confirmed here. |
| 393 | Park UI | The root URL could not be fetched by the browser in this pass, but official introduction and about pages remain indexed and describe an open-code component system built with Ark UI and Panda CSS. The official blog says Park UI joined the Chakra UI organization on **27 November 2025**; the official about page lists MIT. | Treat the resource as active and reorganized under the Chakra UI organization; the crawler failure does not indicate retirement. |
| 494 | Patterns.dev | The current site remains accessible in search results as a free design, rendering and performance pattern library. It also has a separate AI skills catalogue listing 58 JavaScript, React and Vue skills and a distinct skills overview. | Keep the original reference as live learning content. Catalogue the AI skills offering separately; the existence of a skills catalogue does not approve any individual skill for import. |

## Updated classification

- **Live/canonical destination confirmed:** Cosmos; Patterns.dev; Park UI (official documentation pages); WebPageTest (current service and project evidence); Mono Icons (repository and npm package, but homepage not confirmed).
- **Canonical destination moved:** APCA Contrast Calculator to APCAcontrast.com.
- **Sunset/retired:** Specify; Dora (announced shutdown date passed).
- **Partially evidenced; operational state unclear:** Automator for Figma.
- **Previously not-found, current deployment not independently reconfirmed:** Forge Icons.

## Evidence and limits

This review supplements the first-pass Firecrawl extraction and does not rewrite its historical observations. For Automator, Mono Icons and Forge Icons, direct homepage availability was not established by the independent browser during this pass. Public repository records, package records and product listings establish identity or surviving artifacts, not the health of every hosted feature. For Dora and Specify, official sunset notices take precedence over stale marketing pages. For APCA and WebPageTest, new official destinations are recorded without pretending that an old URL necessarily redirects.

No account was created, no hosted service was logged into, and no product, plugin, package, extension or repository was installed or executed.

---

**Conclusion:** The original “unclear/not-found” labels mixed transient extraction failures, old destinations, active services with new routes, and genuinely retired products. The updated CSV records each distinction and preserves uncertainty wherever operational evidence is still incomplete.
