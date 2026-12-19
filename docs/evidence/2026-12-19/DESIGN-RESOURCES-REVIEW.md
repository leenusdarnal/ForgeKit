# Design inspiration, prompts, fonts and React UI — research record

**Review date:** 19 December 2026  
**Discovery source:** [Ethan's X post](https://x.com/Ethanm876/status/2134056926174732438), published 18 December 2026.  
**Purpose:** Verify the four distinct destinations in the post, their actual products, terms, licensing, claims and relevance to ForgeKit.

The post contains six numbered claims/links but only four distinct destinations: RecordMee appears three times, followed by Recent Design, Font In Logo (via t.co), and AffectUI (via t.co). The X post was used for discovery only. Primary product pages, official terms/policy pages and the AffectUI public GitHub repository were inspected. Parallel search/extraction, Firecrawl and Browserless were used as secondary discovery/read tools; claims below are attributed to the actual source pages.

## Link resolution

| X post entry | Resolved destination | Finding |
|---|---|---|
| RecordMee: premium prompts for 3D websites | [recordmee.com](https://recordmee.com/) | Same RecordMee catalogue as the other two RecordMee entries. |
| RecordMee: award-winning websites | [recordmee.com](https://recordmee.com/) | No separate product or independently verifiable award-winning-sites collection established from the public page fetched. |
| RecordMee: 300 skills, better than Lovable | [recordmee.com](https://recordmee.com/) | Paid prompt/skill catalogue; public pages retrieved did not substantiate the 300 count or comparative claim. |
| Recent Design | [recent.design](https://recent.design/) | Curated design inspiration feed. |
| Fonts real brands use | [fontinlogo.com](https://www.fontinlogo.com/) | Community-driven font/brand reference database. |
| 300+ polished React components | [affectui.com](https://www.affectui.com/) | React component and broader UI asset library. |

## Resource verification

### 1. RecordMee

**Pages inspected:** [Home](https://recordmee.com/), [About](https://recordmee.com/about), [License](https://recordmee.com/license), [Terms](https://recordmee.com/terms), [Privacy](https://recordmee.com/privacy), [Refund](https://recordmee.com/refund).

The homepage calls the product a collection of viral/enterprise AI skills from a "Launchpad research team". It displays cards including:
- Skill Engineer — agent creation and workflow automation.
- Stickman Animation — animated video generation.
- Motion Magic — Remotion-based motion graphics.
- Graphic Designer — canvas-based visual assets.
- Animation Studio — GSAP animation.
- UI Component — reusable web components.
- Icon Generator, Motion Templates, Color Palette, Typography Master and 3D Design (Three.js).

The homepage says products are one-time purchases and claims "40+ test runs". It displays model-specific latency and pass/fail outcomes for Claude, ChatGPT, Kimi, DeepSeek, Gemini and Llama. No public test tasks, model versions, harness, raw outputs, scoring rubric, versioned artefact archive or independent reproducibility evidence were found. The rendered cards repeat the same displayed latency/pass/fail outcomes for multiple distinct skills; this is not enough to establish a genuine per-skill benchmark. The X post's "300 skills" and "better than Lovable" claims were not independently substantiated by the pages retrieved. The public sitemap retrieved listed only the homepage and a small number of static pages, not a detailed 300-item inventory.

The About and License pages state that creator designs/videos shown on RecordMee belong to their respective creators and are displayed for inspiration; RecordMee says it does not sell, distribute, edit or resell that creator work. It says its paid prompts/skills are independently created by RecordMee and are copyrighted by RecordMee. This is a useful separation of the vendor's products from showcased creator work, but the buyer's rights to redistribute or adapt the paid skill/prompt files were not sufficiently clear in the public licence page. Obtain the actual product licence and a list of included artefacts before purchase or inclusion in a public repository.

**Refund discrepancy:** Product cards show "7 days refund guarantee". The Refund Policy and Terms state requests must be made within 34 hours, with eligibility conditions (including not having excessively used/downloaded the product) and access revocation after an approved refund. Treat the published 34-hour policy as the operative written policy unless the vendor confirms otherwise in writing.

The Privacy Policy says personal information may be shared with hosting/analytics service providers and for legal reasons, and may be transferred internationally. Do not submit private project source, credentials, client content or confidential prompts without a separate data-handling assessment.

### 2. Recent Design

**Pages inspected:** [Home](https://recent.design/) and [Info](https://recent.design/info).

Recent describes itself as a curated feed of exceptional design, websites and digital products. Its navigation covers design, launch videos, websites, OG images, app-store screenshots, app icons, tools, skills and jobs. The Info page says the project began in 2023 as a way to collect notable design work posted on X, then expanded in 2026 to Instagram, websites, tools and more. The site presents original creator names and links to source posts/pages for gallery items.

The conventional `/terms` and `/privacy` paths returned 404 during this review; no complete public content-reuse licence was verified. This does not prove no other terms exist. Treat Recent as a discovery index, not a licence grant. Follow the creator/source link and obtain permission or verify the original licence before reusing an image, animation, layout or code.

### 3. Font In Logo

**Pages inspected:** [Home](https://www.fontinlogo.com/), [About](https://www.fontinlogo.com/about), [Privacy Policy](https://www.fontinlogo.com/privacy-policy), font and brand indexes.

Font In Logo says its idea came from the Azwedo design team's need to identify fonts in well-known logos and that the site grew into a community resource with user submissions. The database distinguishes verified matches, community suggestions, modified fonts, typefaces on which a logo is based and closest-font approximations. These categories are materially different; "closest font" is not the exact brand typeface, and a community suggestion is not a verified match.

The privacy page was updated 1 July 2026. It says the content is public and for educational/informational purposes, brand names/logos/trademarks belong to their owners and are used for identification/reference, and aggregated site analytics are provided by Google Analytics. It offers an infringement contact address. No separate licence was found that grants the right to download/use the original commercial typeface or a brand's logo. A font identification is not a font licence: check the font foundry's desktop, web, app and embedding terms independently.

### 4. AffectUI

**Pages inspected:** [Official docs](https://www.affectui.com/docs), [components](https://www.affectui.com/components), [pricing](https://www.affectui.com/pricing), [licence](https://www.affectui.com/license), [terms](https://www.affectui.com/terms), [changelog](https://www.affectui.com/changelog), [public GitHub repository](https://github.com/flohoeller/affectui).

The current official docs describe 307 total items across components, screens, blocks, illustrations and motion; the component index separately lists 183 React components. Therefore "300+ React components" is an imprecise description of the catalogue total. Items are distributed as individual TSX files with styles included, without requiring Tailwind or a separate animation library. The site offers a free agent skill/MCP path for discovery and installation.

The public GitHub repository is MIT and contains the free subset (75 items). Pro source is not present in that repository. The official pricing page lists US$249 one-time for Individual and US$699 one-time for Team, with lifetime updates. The official licence allows use in unlimited personal, commercial and client projects but restricts redistribution/publishing of Pro source as a standalone UI kit, template, public source repository or component library, and restricts page-builder/design-tool products. The public licence/terms should be rechecked before use because the policy can change.

This is a React implementation resource, not a framework-neutral component package. ForgeKit's own docs site uses SvelteKit, so AffectUI is not a direct drop-in for that site. Its motion components do document respect for reduced-motion preferences, but that vendor statement is not a substitute for testing in the target application.

## Comparison and decision

| Resource | Best use | Main caution |
|---|---|---|
| RecordMee | Exploring paid prompts/skills for 3D, motion and design workflows | Benchmark not independently reproducible from public evidence; refund wording conflict; buyer's rights need clarification. |
| Recent Design | Finding visual references and original creators | No public reuse licence verified; do not treat gallery images as reusable assets. |
| Font In Logo | Researching typeface candidates behind logos | Community/closest-font classifications; brand logo and font rights remain separate. |
| AffectUI | React AI-agent UI components and screens | Only 75 public MIT items; Pro source is paid and restricted; not a direct SvelteKit drop-in. |

**ForgeKit decision:** No purchase, account connection, MCP installation, prompt/skill import, code copy or external asset reuse was made or approved. These are optional reference resources, not mandatory ForgeKit dependencies. Use Recent and Font In Logo for discovery only; use AffectUI's free MIT subset only when a React target justifies it; request written clarification and the exact licence before buying or adopting RecordMee products.

## Verification limits

This is a public-page and repository-documentation review, not a security audit, legal opinion, product trial, skill execution, benchmark reproduction, font identification audit or complete copyright investigation. No RecordMee paid files were purchased or inspected; no hosted MCP services were connected. No font was downloaded. The exact paid RecordMee deliverables, benchmark provenance and buyer licence remain unverified. Recent Design's full terms were not found at the conventional paths queried. Check current terms and individual asset licences before any adoption.
