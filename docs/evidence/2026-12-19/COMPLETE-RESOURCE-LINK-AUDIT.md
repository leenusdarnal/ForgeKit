# Complete resource link audit — AI, product, design and engineering collection

**Audit date:** 19 December 2026  
**Scope:** The owner-supplied `Complete AI & Product Engineering Resources.md` (494 lines), covering all learning hubs, the 50-repository shortlist, 200 design/development tools, 50 additional local-AI/motion/accessibility/quality/architecture references, and 100 engineering/AI/SaaS infrastructure resources.  
**Disposition:** Research and catalogue only. No third-party repository, skill, package, asset, SaaS account, API, MCP server or runtime dependency was installed or executed.

## Executive assessment

The collection is useful as a **discovery inventory**, but it is not an approved or uniformly open-source toolkit. It combines source-code projects, Agent Skills, product/vendor documentation, paid and hosted SaaS, discovery directories, individual asset libraries, stock media, font catalogues, APIs and learning resources. These require different review criteria.

The source contains **407 resource entries, 406 unique URLs and 329 distinct hostnames**. The one exact duplicate is [Excalidraw](https://excalidraw.com), which appears twice. The 50-entry section is a separate, numbered shortlist; the wider collection should not be conflated with those 50 GitHub repositories.

A per-entry inventory and page-level extraction is attached in [RESOURCE-LINK-AUDIT.csv](RESOURCE-LINK-AUDIT.csv). It retains every source row, its original line, exact URL, description and a joined page-level evidence record. Where a URL occurs twice, both source rows remain present.

## 1. Reachability and extraction results

The source-constrained Firecrawl run returned a record for every unique URL. The row-level status counts are:

| Page extraction result | Count | Interpretation |
|---|---:|---|
| Accessible | 396 | Page content was returned. This does not prove the product is maintained, safe, licensed for a particular use, or suitable for ForgeKit. |
| Unclear | 9 | No usable page content was returned. Do not classify these as broken without a second browser/manual check. |
| Explicit not-found/deployment-not-found | 1 | The requested page returned a not-found/deployment-not-found response during this pass; confirm before removal. |
| **Total** | **406** | **One record per unique URL.** |

**Unclear URLs:** [`https://dora.run`](https://dora.run), [`https://automator.design`](https://automator.design), [`https://specifyapp.com`](https://specifyapp.com), [`https://icons.mono.company`](https://icons.mono.company), [`https://webpagetest.org`](https://webpagetest.org), [`https://cosmos.so`](https://cosmos.so), [`https://www.myndex.com/APCA/`](https://www.myndex.com/APCA/), [`https://park-ui.com/`](https://park-ui.com/), [`https://www.patterns.dev/`](https://www.patterns.dev/).

**Not-found response:** [`https://forgeicons.vercel.app`](https://forgeicons.vercel.app). It is the Forge Icons deployment URL; the result is a page-level observation, not proof that the underlying icon project is permanently retired.

Page availability is time- and region-sensitive. A page may block automated clients, require JavaScript or authentication, or return a transient challenge. Therefore, an unavailable scrape is not labelled a broken link unless a distinct not-found response was returned.

## 2. Inventory structure and how to read it

The source is internally organised into these collections:

| Source collection | Entries | Best evaluation lens |
|---|---:|---|
| Learning hubs and directories | 5 | Education, discovery and inspiration; not executable agent capabilities. |
| Agent-Skills shortlist | 50 | Exact repository identity, skills vs plugins/CLIs/directories, host compatibility, licence, maintenance and task quality. |
| Bonus Agent Skills specification/directory | 2 | Standards and discovery; not a guarantee that every listed skill is safe or portable. |
| AI coding agents, sandboxes and UI generators | 40 | Product capability, proprietary terms, data handling, price and export/lock-in. |
| Full-stack templates, boilerplates and micro-libraries | 40 | Framework fit, maintenance, release status, dependencies and licence. |
| Icon packs and micro-assets | 35 | Licence per collection, attribution, trademark and redistribution rules. |
| Interactive sandboxes and developer utilities | 40 | Free tier vs production terms, data retention, export rights and API limits. |
| Stock media, textures, audio and brand assets | 45 | Individual asset licence, attribution, model/property releases and redistribution. |
| Local AI, WebGPU and browser ML | 10 | Model licence, device/browser support, memory/compute requirements and privacy. |
| Animation and creative coding | 10 | Framework/runtime, accessibility, performance and licensing. |
| Accessibility, typography and colour | 10 | Standard maturity, WCAG scope, licence and whether a metric is normative or experimental. |
| Testing, quality and security | 10 | CI integration, coverage, false positives/negatives and maintenance. |
| Architecture, frameworks, APIs and hosting | 10 | Stack-specific fit and operational/vendor lock-in. |
| UI components and styling | 20 | React/Vue/Svelte/framework specificity and component accessibility. |
| AI SDKs, agent frameworks, evals and vector databases | 20 | Hosting, model-provider compatibility, observability, security and total cost. |
| Databases, auth, payments and infrastructure | 20 | Managed-service terms, data residency, limits, migration/export and pricing. |
| State, analytics and observability | 20 | Telemetry/privacy, data retention, vendor dependence and instrumentation. |
| CLI, Git, build systems and reference docs | 20 | Platform support, version pinning, maintenance and operational safety. |

The automated page audit classified the 406 unique pages across these broad types: open-source skills/toolkits, icon sites, asset libraries, front-end libraries, hosted design products, documentation/testing tools, AI frameworks and services, back-end infrastructure, proprietary coding assistants, developer utilities and learning portals. These broad categories are navigation aids, not quality ratings.

## 3. Critical correction: “50 Agent-Agnostic GitHub Repos”

The heading is too broad. **An open `SKILL.md` format is not equivalent to full cross-agent runtime compatibility.** The Agent Skills specification defines a portable skill-file shape and metadata. It does not, by itself, standardise every host's installation directories, discovery mechanism, invocation syntax, shell/runtime environment, MCP connectivity, permission enforcement, hooks, model routing or tool semantics. The [official specification](https://agentskills.io/specification) should be treated as the format baseline; the [Agentic AI Foundation discussion of the boundary](https://aaif.io/blog/agent-skills-as-a-bridge-we-can-ship-while-agent-standards-mature) likewise distinguishes format portability from guaranteed behaviour.

A cross-source review of the exact 50 owner-supplied GitHub paths found **39 public repository pages confirmed, one further repository name visible on its owner's profile but not verified at the repository page, and 10 exact paths unresolved**. For unresolved items, some adjacent projects were found under different names or owners; no redirect, rename or ownership transfer was assumed. This is not a deletion finding.

### Exact paths needing correction or follow-up

| Supplied entry | Finding | Safe treatment |
|---|---|---|
| `gathanega/planmd.id` | Exact repository identity, licence and host support not confirmed. | Keep unresolved; do not substitute a similarly named planner. |
| `cciuffatelli/pushback` | Description appears in secondary discovery, but exact primary repository and host evidence were not confirmed. | Keep unresolved pending an owner/repo check. |
| `tammo1007/ui-design-minimal` | Name appears on the owner's profile; repository contents not independently inspected. | Treat as a profile lead, not a verified repo. |
| `google-labs-code/design-md` | Supplied hyphenated path not verified. A public project exists as [`google-labs-code/design.md`](https://github.com/google-labs-code/design.md) (dot). It is a design-spec format/CLI, not itself an Agent Skill. | Correct the URL only after owner approval; record it as a specification/tool. |
| `google-labs-code/stitch-loop` | Exact path unresolved. Related [`google-labs-code/stitch-skills`](https://github.com/google-labs-code/stitch-skills) exists, requires the Stitch MCP server, and says it is not an officially supported Google product. | Do not silently replace the path; list as a possible related project. |
| `vercel-labs/web-design-guidelines` | Exact path unresolved. The related [`vercel-labs/web-interface-guidelines`](https://github.com/vercel-labs/web-interface-guidelines) is the rule set; an installable review skill is in [`vercel-labs/agent-skills`](https://github.com/vercel-labs/agent-skills#web-design-guidelines). | Separate reference rules from the skill package. |
| `testmu-ai/vitest-skill`, `cypress-skill`, `flutter-testing-skill` | These exact standalone repo paths are unresolved. Related skill directories appear under [`LambdaTest/agent-skills`](https://github.com/LambdaTest/agent-skills). | Cite the parent repository and exact subdirectory, not a made-up standalone repo. |
| `cloudflare/agents-sdk` | Exact path unresolved. [`cloudflare/agents`](https://github.com/cloudflare/agents) is the relevant SDK, but it is a Cloudflare Workers/Durable Objects framework, not a portable skill pack. | Classify as a vendor SDK; no redirect from the supplied slug was established. |
| `iamtatenda/skillclash` | Exact path unresolved. A similarly named project under another owner is a separate research benchmark; it does not validate the supplied static-analyser claim. | Keep unresolved. |

### Numerical and licence corrections found in the repository review

- [`phuryn/pm-skills`](https://github.com/phuryn/pm-skills) reports 72 skills and 42 chained workflows across nine plugins—not 100+ distinct skills.
- [`deanpeters/Product-Manager-Skills`](https://github.com/deanpeters/Product-Manager-Skills) reports 95 skills rather than 97. Its review identified **CC BY-NC-SA 4.0** terms, which are not a permissive commercial-use licence. This is a material adoption restriction.
- [`nextlevelbuilder/ui-ux-pro-max-skill`](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) distinguishes 80 searchable styles (51 active), 194 product types and 22 implementation stacks. The 22 stacks are not agent hosts.
- [`plugin87/ux-ui-agent-skills`](https://github.com/plugin87/ux-ui-agent-skills) advertises 26 skills, 2,144 design-system records (2,087 measured) and 52 gates. It separately lists 19 directly invocable skills and 23 Gemini ports; the different packaging paths should not be treated as identical host behaviour.
- [`uxuiprinciples/agent-skills`](https://github.com/uxuiprinciples/agent-skills) contains five skill files; 195 refers to UX principles used by its evaluator, not 195 skills. Some enriched/API use is paid, and a standard licence identifier was not verified.
- [`Jeffallan/claude-skills`](https://github.com/Jeffallan/claude-skills) advertises 72 skills rather than 66 and is Claude Code-oriented with `uv`/Claude workflow configuration.
- [`sickn33/agentic-awesome-skills`](https://github.com/sickn33/agentic-awesome-skills) reports 3,475+ skills in the reviewed README snapshot, not 3,800+. Its original code and text have different licences, and imported skills retain upstream terms.
- [`appssemble/awesome-skill-md`](https://github.com/appssemble/awesome-skill-md) counts curated repositories, not individual executable skills. [`VoltAgent/claude-code-skills`](https://github.com/VoltAgent/claude-code-skills) is a directory; “curated” is not the same as security-audited.
- [`vercel-labs/skills`](https://github.com/vercel-labs/skills) is a distribution/installer CLI, not itself a skill pack. Its 75+ supported agents claim refers to CLI integration/distribution, not proof that every skill's runtime behaviour is portable. The reviewed README documents Node.js 22.20+ and telemetry with an opt-out.
- [`anthropics/skills`](https://github.com/anthropics/skills) is an official Anthropic collection, not an OpenAI or neutral vendor collection. Licence terms are mixed; individual skills must be checked rather than assuming one repo-wide licence covers every folder and asset.
- [`NVIDIA/SkillSpector`](https://github.com/NVIDIA/SkillSpector) and [`theinfosecguy/razin`](https://github.com/theinfosecguy/razin) are scanners, not reusable task skills. A scanner can help identify suspicious patterns but cannot certify a skill safe; false negatives/positives and human review remain necessary.

For host compatibility, use explicit labels in future catalogues:
- **Cross-agent core:** multiple hosts documented for the actual workflow and supporting scripts.
- **Format-portable / host-dependent:** the base skill file is portable, but scripts, MCP, hooks, installation or orchestration vary.
- **Vendor/agent-specific:** the workflow requires a particular vendor's CLI, plugin system, service or data.
- **Not a skill package:** directory, scanner, CLI, SDK, specification or learning site.
- **Unverified:** exact path, claims or supported hosts not adequately evidenced.

These are documentation classifications. No cross-agent task execution benchmark was run as part of this link review.

## 4. Licensing and asset-rights issues

This is the collection's highest legal/provenance risk. A repository's software licence does not automatically cover every icon, avatar style, font, stock photo, video, sound, logo, uploaded model, dataset or third-party asset linked from that repository or website.

### High-priority cases

| Resource | Verified rights signal | Required practice |
|---|---|---|
| [Iconify](https://iconify.design/) | Iconify's framework and each icon collection have separate licensing. | Check the actual collection/package licence and attribution before using each icon; do not write “all Iconify icons are MIT”. |
| [DiceBear](https://www.dicebear.com/licenses/) | DiceBear code is MIT, but avatar styles are licensed individually; the current catalogue includes CC0, CC BY and artist-specific terms. | Record style name, author and style licence. Code MIT does not grant blanket rights to every generated style. |
| [Fontshare](https://fontshare.com/licenses/sil-ofl) | “Free” Fontshare fonts include both closed-source freeware under the Indian Type Foundry Free Font License and open-source fonts under SIL OFL. | Do not call the entire Fontshare catalogue open-source. Check the exact family licence and reserved-name conditions. |
| [Fontsource](https://fontsource.org/) | Font packages distribute font files; family-specific font licences can differ. | Inspect the exact font's licence file. Do not infer a font licence from the package manager or library licence. |
| [Freesound](https://freesound.org/help/faq/) | Uploaders choose individual CC0, CC BY or CC BY-NC licences (and legacy uploads can complicate older records). | Check every sound page and retain creator/attribution/credit data. Non-commercial material is not suitable for commercial product use without separate permission. |
| [Unsplash](https://unsplash.com/license) | Free commercial use, but no standalone resale or compilation to reproduce a competing service. Terms also restrict automated scraping except under the API terms and restrict use in AI training datasets. | Use for a specific design/project, not a bulk image corpus; track photographer/source and check model/property/brand permissions. |
| [Pexels](https://www.pexels.com/license/) | Free photos/videos and no attribution requirement, but standalone resale, stock-platform redistribution and implied endorsement are restricted. Terms also restrict bulk/systematic extraction and AI dataset collection. | Use individual assets in a transformed end product; check depicted people, trademarks and third-party rights. |
| [Pixabay](https://pixabay.com/service/license-summary/) | Free use, no attribution required, modification allowed; standalone distribution/resale is prohibited. | Keep assets incorporated into a larger creative work; the full content licence, not only the summary, governs. |
| [Mixkit](https://mixkit.co/license/modal/sfxFree/) | Free sound-effects licence permits commercial end-products but forbids passing the sound on as stock, in a tool/template or with source files. Other media types and restricted items may have different terms. | Read the licence attached to the exact downloaded video/audio asset. Do not treat one Mixkit licence as covering all media. |
| [ZapSplat](https://www.zapsplat.com/license-type/standard-license/) | Basic/free users may use sounds in commercial and broadcast projects, but attribution is required and download/format limits apply. | Include credit and retain plan/license evidence at download time. |
| [Poly Haven](https://polyhaven.com/license) | Its HDRI, texture and 3D assets are CC0; website terms are a separate matter. | Asset CC0 does not turn the entire website, branding or website content into CC0. Record per-asset provenance. |
| [ambientCG](https://docs.ambientcg.com/license) | Downloadable assets and preview renders are published under CC0 1.0. | Keep asset name/source; distinguish the asset licence from the site and any API terms. |

Also treat the stock photo, video, audio, texture, pattern, logo and brand-search entries as **asset discovery**, not a rights guarantee. A logo appearing in a search result does not grant trademark permission. A brand API returning a logo does not make it public domain. A stock platform may offer both permissive and restricted items depending on the exact file, contributor, plan or licence tier.

## 5. Paid services, hosted products and vendor lock-in

The larger collections deliberately mix open-source libraries with commercial products and hosted services. A free plan, free trial or browser demo is not the same as open-source software or a perpetual production right.

Examples include:
- AI coding products and UI generators (IDE/assistant subscriptions, hosted builders and design-to-code products).
- SaaS documentation and component tooling (hosted documentation sites, Storybook hosting/visual review, design system services).
- Developer sandboxes and WebContainer-powered environments with separate production/runtime terms.
- Commercial AI model gateways, hosted agent frameworks, managed vector databases and browser infrastructure.
- Managed databases, authentication, payments, email, file upload, scheduled jobs and analytics/observability platforms.

For each hosted provider, the project should capture pricing tier and quota, data retention/training policy, source-code access, API terms, export and deletion capability, data residency, rate limits, SLA, account requirements and exit path before selecting it. The current per-URL CSV only records what appeared on the page extraction; it is not a full pricing or DPA review. Recheck provider terms immediately before procurement or integration.

### Lifecycle changes and stale product descriptions

These findings come from current official vendor pages and affect how several supplied entries should be catalogued:

| Source entry | Verified change | Catalogue action |
|---|---|---|
| [Continue.dev](https://continue.dev) | The official page says Continue joined Cursor and that the open-source codebase remains freely available as a foundation. | Keep the codebase as a historical/reference lead; distinguish the open-source repository from the changed product/organisation and independently recheck repository maintenance. |
| [Windsurf](https://windsurf.com) | Official Devin material says Devin Desktop is the new name for Windsurf; the rebrand was announced on 2 June 2026. | Rename the catalogue label to **Devin Desktop (formerly Windsurf)**; do not list Windsurf as a separate current product without a reason. |
| [Amazon Q Developer](https://aws.amazon.com/q/developer/) | AWS states that support for Amazon Q Developer IDE plugins ends on **30 April 2027**. | Mark as scheduled end-of-support on the audit date, 19 December 2026; do not present it as a long-term IDE choice without the migration caveat to Kiro. |
| [Clearbit Logo API](https://clearbit.com/logo) | The public Clearbit Logo API was sunset in December 2025. The official changelog says the public `logo.clearbit.com` URL is no longer available after 8 December 2025. | Mark the public API as retired; do not integrate against the legacy URL. |
| [Burst by Shopify](https://www.shopify.com/stock-photos) | Shopify labels Burst as being in maintenance mode and says it is no longer accepting new photo submissions; existing collections remain available. | Mark as maintenance-mode, not fully discontinued; avoid expecting new submissions or active catalogue growth. |

Sources: [Continue announcement](https://continue.dev), [Devin Desktop download/FAQ](https://devin.ai/download), [AWS end-of-support notice](https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/q-developer-ide-end-of-support.html), [Clearbit changelog](https://clearbit.com/changelog), [Shopify Burst status](https://www.shopify.com/stock-photos/become-a-contributor).

## 6. Technical fit for ForgeKit

ForgeKit is a guide-first, language-agnostic engineering toolkit—not an implementation framework or vendor marketplace. The collection is therefore most useful when split into optional, stack-labelled references:

1. **Core guidance:** retain stack-neutral engineering practices, security, requirements, testing, documentation and review principles.
2. **Agent skill references:** preserve the standard and selected external skills as references; do not import wholesale. Assess each skill folder, scripts, assets and dependencies separately.
3. **Framework-specific implementation:** label React, Vue, Svelte, Astro, Next.js, Cloudflare Workers and other framework-specific resources, and link only from relevant project guidance.
4. **Design/asset resources:** group by asset type and display licence/attribution requirements alongside each entry.
5. **Hosted services:** label as optional third-party integrations with account, cost, privacy, limits and vendor lock-in notes.
6. **Learning and discovery:** keep education portals and GitHub topic/directories separate from reusable software and vetted skills.

For browser/local-AI resources such as Transformers.js, ONNX Runtime Web and WebLLM, “runs in the browser” should not be read as universal offline support. Validate browser/WebGPU availability, model and runtime licences, model size, device memory, CPU fallback, network downloads and performance on target devices. For Ollama/LM Studio, distinguish local model serving from in-browser inference.

For animation, 3D and motion tools, confirm framework bindings, rendering pipeline, bundle/runtime cost, reduced-motion behaviour and keyboard/accessibility implications. A showcase page or visual demo is not evidence of accessible production behaviour.

## 7. Recommended ForgeKit governance before adoption

Do not add a blanket “recommended tools” list or import all 407 entries into runtime instructions. Treat catalogue inclusion as **discovery only** until a candidate passes an evaluation record.

Required fields for each future adoption candidate:
1. Exact canonical URL, owner/publisher, retrieval date, immutable commit/version and redirect history.
2. Exact product/package/skill/file being adopted, not merely the landing page.
3. Software licence plus separate licences for assets, fonts, icons, sample data and bundled third-party content.
4. Maintenance evidence: release date, commit activity, support policy, archive/deprecation notice and vulnerability status.
5. Supported agents, versions, operating systems, frameworks, runtime and invocation/install paths—tested rather than inferred.
6. Required APIs, MCP services, shell scripts, network, file-system and credential permissions.
7. Pricing, quotas, telemetry, data retention, training, privacy and deployment terms.
8. Sandboxed validation, fixture-based security evaluation, task-fit tests, false-positive/false-negative tracking and independent review.
9. Owner approval, pinned revision, update monitoring and rollback/retirement strategy.

**Do not treat scanner or linter success as certification.** Static checks and skill metadata validation help reduce risk, but they cannot prove an instruction set is honest, useful, safe under all contexts or semantically portable. Any third-party skill that can run scripts, make network calls, access secrets or write files needs a least-privilege review before use.

## 8. Independent deep research of all 339 non-GitHub URLs

A separate Exa multi-source research pass reviewed all **339 distinct non-GitHub URLs**. Its structured findings were joined back to the original source URL and source line. The register classifies all 339 distinct URLs without overlap:

| Research finding class | URLs | What it captures |
|---|---:|---|
| High-priority findings | 38 | Retired, renamed, unrelated, materially constrained or otherwise high-impact resources. |
| Licence and asset-rights flags | 191 | Software, font, icon, media, style and asset-level licensing conditions. |
| Paid/hosted-service flags | 40 | SaaS pricing, quotas, trial limits, API terms, billing and service-specific rights. |
| Misclassification/misdescription | 31 | Source description does not fully match the actual destination or type of resource. |
| Status/redirect anomalies | 39 | Redirects, ownership/migration, changed maintenance or service-status observations. |
| **Total unique URLs** | **339** | **Every distinct supplied non-GitHub URL is represented once.** |

The [deep-research CSV](RESOURCE-LINK-DEEP-RESEARCH.csv) contains 340 source rows because the duplicate Excalidraw URL is retained a second time; there are 339 unique URLs. Each row includes original source line, section, source title and description, exact supplied URL, finding class, full research finding, primary/secondary evidence URL and confidence. It complements the 407-row page-extraction CSV.

### High-priority lifecycle, destination and licensing findings

| Resource | Issue | Finding | Evidence |
|---|---|---|---|
| [Continue.dev](https://continue.dev) | Closure, migration or changed access | Landing announces acquisition by Cursor; link to Cursor, not a redirect. Continue was a CLI, VS Code extension, and JetBrains plugin coding agent. | [Evidence](https://continue.dev) |
| [Windsurf AI IDE](https://windsurf.com) | Closure, migration or changed access | Landing: https://devin.ai/desktop. Windsurf now Devin Desktop. | [Evidence](https://docs.devin.ai/desktop/devin-desktop-faq) |
| [Augment Code](https://augmentcode.com) | Material deployment or usage risk | Landing: https://www.augmentcode.com/. Augment is a hosted agentic software-development platform for codebases, with Cosmos, Context Engine, CLI, MCP, and native tools. | [Evidence](https://raw.githubusercontent.com/augmentcode/auggie/main/LICENSE.md) |
| [Sourcegraph Cody](https://sourcegraph.com/cody) | Closure, migration or changed access | Landing: https://sourcegraph.com/docs/cody. Sourcegraph Cody was an AI coding assistant available through Sourcegraph Enterprise, IDE integrations, the web app, and related code-host workflows. | [Evidence](https://sourcegraph.com/blog/sunsetting-cody-future-of-code-intelligence) |
| [Tabnine](https://tabnine.com) | Closure, migration or changed access | Landing: https://www.tricentis.com/products?utm_source=www.tabnine.com&utm_medium=referral&utm_campaign=redirect. Generic Tricentis product catalogue, not a Tabnine download. | [Evidence](https://www.tricentis.com/news/tricentis-acquires-tabnine) |
| [Amazon Q Developer](https://aws.amazon.com/q/developer/) | Closure, migration or changed access | Amazon Q Developer is AWS’s proprietary coding assistant, offered through IDE plugins, CLI, and AWS interfaces. The Free tier includes 50 agentic requests monthly and Java transformation for 1,000 lines; Pro costs $19 per user monthly and has higher limits, including 4,000 Java-transformation lines. | [Evidence](https://aws.amazon.com/blogs/devops/amazon-q-developer-end-of-support-announcement/) |
| [Builder.io Visual Copilot](https://builder.io) | Material deployment or usage risk | Landing: https://www.builder.io/. Builder.io is a hosted visual-development platform that connects to existing applications and components, supports visual editing and code generation, and provides SDKs, hosting, databases, plugins, and AI agents. | [Evidence](https://github.com/BuilderIO/builder) |
| [Dora](https://dora.run) | Closure, migration or changed access | No live destination confirmed. Live DNS did not resolve; cached marketing site conflicts with shutdown reports. | [Evidence](https://aipicks.jp/mag/dora-ai-guide-2026) |
| [Motiff](https://motiff.com) | Closure, migration or changed access | Motiff’s product page states that the design service has been discontinued. Its export notice allowed data export only through 31 October 2026. | [Evidence](https://beta.motiff.com/home) |
| [Galileo AI](https://usegalileo.ai) | Closure, migration or changed access | Landing: https://stitch.google.com/. Browser reached Google Stitch, not the independent Galileo AI site. | [Evidence](https://www.linkedin.com/posts/arnaudbenard_im-excited-to-share-that-galileo-ai-has-activity-7330711544013512704-AQfk) |
| [Magician for Figma](https://magician.design) | Unrelated or parked destination | The address landed on fcmgo.org, a BETWIN188 gambling and APK-download page, not the Magician Figma plugin. Do not use this URL to acquire the plugin. | [Evidence](https://magician.design) |
| [Automator for Figma](https://automator.design) | Unrelated or parked destination | The address landed on a GoDaddy parked-domain page at /lander. It does not currently distribute the Figma workflow plugin. | [Evidence](https://automator.design) |
| [Specify](https://specifyapp.com) | Closure, migration or changed access | Browser connection/DNS failed; distinguish this from founder sunset notice. Specify was a hosted design-token and asset platform that translated designer-tool data into developer outputs and linked updates to codebases. | [Evidence](https://specifyapp-production.framer.website/blog/the-end-of-specify) |
| [AG Grid](https://ag-grid.com) | Material deployment or usage risk | Landing: https://www.ag-grid.com/. AG Grid is a JavaScript grid offered as a free MIT-licensed Community package and a separately licensed commercial Enterprise package. | [Evidence](https://www.ag-grid.com/javascript-data-grid/community-vs-enterprise/) |
| [FormKit](https://formkit.com) | Material deployment or usage risk | FormKit is an MIT-licensed form framework whose evidenced open-source core supports native HTML inputs and is usable with Vue and React. FormKit Pro is a separate paid/closed-source product providing advanced inputs such as autocomplete, datepicker, repeater, and drag-and-drop. | [Evidence](https://github.com/formkit/formkit/blob/master/LICENSE) |
| [FullCalendar](https://fullcalendar.io) | Material deployment or usage risk | FullCalendar Standard is a JavaScript drag-and-drop event calendar whose non-premium plugins and bundle are MIT-licensed, including commercial use, provided copyright headers are preserved. Premium plugins and the scheduler bundle are separate products: commercial users need a paid commercial license, while the evidenced non-commercial license is limited and does not permit sou | [Evidence](https://fullcalendar.io/license) |
| [Shepherd.js](https://shepherdjs.dev) | Licence or production-access restriction | Landing: https://www.shepherdjs.dev/. Shepherd.js is an onboarding and product-tour library whose core is dual licensed under AGPL-3.0 and a commercial license. | [Evidence](https://github.com/shipshapecode/shepherd/blob/main/LICENSE.md) |
| [Tldraw](https://tldraw.dev) | Licence or production-access restriction | tldraw is an infinite-canvas React SDK and includes self-hostable multiplayer components using @tldraw/sync and Cloudflare Durable Objects. The SDK source and packages use the proprietary tldraw license, not an open-source licence. | [Evidence](https://tldraw.dev/community/license) |
| [Remix Icon](https://remixicon.com) | Licence or production-access restriction | Remix Icon is a neutral-style system icon library whose icons are free for personal and commercial use. Since January 2026, the maintained library uses Remix Icon License v1.0 rather than Apache 2.0 for new users and subsequent versions; the first tagged release carrying it was v4.9.0 on 27 January 2026. | [Evidence](https://github.com/Remix-Design/RemixIcon/blob/master/License) |
| [Css.gg](https://css.gg) | Material deployment or usage risk | Css.gg provides CSS, SVG, and Figma icons; the package lists version 2.1.4 and describes more than 700 icons, while related GLYF*APP material claims additional glyphs. Versions before 2.1.2 were MIT, but the license changed at version 2.1.2 and later versions require attribution, preserve CSS.GG and glyf.app branding, and prohibit copying functionality; the evidence also descri | [Evidence](https://css.gg/licence.txt) |
| [Forge Icons](https://forgeicons.vercel.app) | Closure, migration or changed access | Vercel returned 404 DEPLOYMENT_NOT_FOUND at this deployment. Not evidence that all copies of the art were withdrawn. | [Evidence](https://forgeicons.vercel.app) |
| [Teenyicons](https://teenyicons.com) | Unrelated or parked destination | The supplied domain displays an unrelated Vietnamese 18BET gambling site. An open-source licence for the historical Teenyicons collection is not a licence for anything served by that site. | [Evidence](https://teenyicons.com) |
| [1-Line Layouts](https://1linelayouts.glitch.me) | Material deployment or usage risk | Landing: https://1linelayouts.com/. Glitch URL still redirects to the author’s 1-Line Layouts page, not a functioning Glitch host. | [Evidence](https://1linelayouts.glitch.me) |
| [Polypane](https://polypane.app) | Material deployment or usage risk | Polypane is a proprietary desktop browser for web development, including responsive previews, accessibility and QA tooling, automation, and hosted features associated with subscriptions. It is not open source and is licensed under paid terms rather than an OSS licence. | [Evidence](https://polypane.app/pricing/) |
| [Pexels](https://pexels.com) | Material deployment or usage risk | Landing: https://www.pexels.com/. Pexels offers hosted stock photos and videos under its Pexels licence, generally permitting free personal and commercial use without mandatory attribution, while prohibiting uses such as selling unaltered copies, redistribution on competing stock or wallpaper platforms, and implied endorsement. | [Evidence](https://www.pexels.com/api/) |
| [Mazwai](https://mazwai.com) | Closure, migration or changed access | Landing: https://www.magnific.com/videos. Lands on Magnific videos, no longer the standalone Mazwai catalogue. | [Evidence](https://mazwai.com) |
| [Videvo](https://videvo.net) | Closure, migration or changed access | Landing: https://www.magnific.com/videos. Lands on Magnific videos, not standalone Videvo. | [Evidence](https://photutorial.com/videvo-net-review/) |
| [Soundkit](https://soundkit.io) | Unrelated or parked destination | The browser reached an unrelated health advertorial at rightdailynewsfeed.com, not a sound library. The price, availability and permitted commercial use of the historical sound pack cannot be verified at this URL. | [Evidence](https://soundkit.io) |
| [Trianglify.io](https://trianglify.io) | Material deployment or usage risk | Trianglify.io is a low-poly triangle-pattern generator, while Trianglify is the underlying JavaScript library. The library is GPLv3, so projects distributing or including it must use a compatible open-source licence unless a commercial licence is purchased. | [Evidence](https://github.com/qrohlf/trianglify/) |
| [Clearbit Logo API](https://clearbit.com/logo) | Closure, migration or changed access | The owner says the Clearbit Logo API is no longer available; the published discontinuation date was 1 December 2025. The surviving information page is not a working free logo endpoint. | [Evidence](https://clearbit.com/logo) |
| [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/) | Material deployment or usage risk | Cloudflare Workers is a serverless platform for deploying and scaling applications on Cloudflare’s network, including APIs and full-stack applications. Workers is a hosted service, not an OSS product; the evidence does not state a Workers code licence. | [Evidence](https://developers.cloudflare.com/workers/) |
| [Magic UI](https://magicui.design/) | Material deployment or usage risk | Magic UI provides React, TypeScript, Tailwind CSS, and Motion animated components and effects, with the site and repository describing 150+ free open-source components. The repository and LICENSE.md identify that library code as MIT-licensed. | [Evidence](https://pro.magicui.design/license) |
| [Helicone](https://www.helicone.ai/) | Closure, migration or changed access | Helicone is an open-source LLM observability platform and AI gateway with self-hosting support. The repository and stated software licence are Apache-2.0, while hosted plans are separately priced: Hobby includes 10,000 requests/month and 1 GB storage; Pro is $79/month; Team is $799/month; Enterprise offers custom terms and on-prem deployment. | [Evidence](https://www.mintlify.com/blog/mintlify-acquires-helicone) |
| [E2B](https://e2b.dev/) | Material deployment or usage risk | E2B provides cloud-hosted isolated microVM sandboxes for AI-generated code, with SDK, CLI, and API access. The runtime, control plane, and related repositories are claimed as Apache-2.0, and E2B states the stack can be self-hosted or deployed through Embed. | [Evidence](https://e2b.dev/open-source) |
| [Lemon Squeezy](https://www.lemonsqueezy.com/) | Material deployment or usage risk | Lemon Squeezy was a hosted Merchant of Record for digital products, SaaS, subscriptions, memberships, courses, and downloads, historically priced at 5% plus $0.50 per transaction with no ecommerce monthly fee. It is winding down: new sign-ups closed November 16, 2026, existing stores are scheduled to stop processing March 31, 2027, and extensions will not be offered. | [Evidence](https://www.lemonsqueezy.com/blog/saying-goodbye-to-lemon-squeezy) |
| [Trigger.dev](https://trigger.dev/) | Material deployment or usage risk | Trigger.dev is a TypeScript platform for durable AI agents and workflows with retries, queues, waits, tracing, elastic scaling, and vendor-described no execution timeout. Its core is Apache-2.0 licensed and self-hostable; the Apache license requires preservation of notices and grants commercial use, but not trademark rights. | [Evidence](https://trigger.dev/docs/introduction) |
| [Deno](https://deno.com/) | Material deployment or usage risk | Deno is an MIT-licensed JavaScript, TypeScript, and WebAssembly runtime with secure defaults and built-in package management, testing, formatting, linting, task, type-checking, and coverage tools. Deno Deploy is a separate hosted product: listed plans are Free, Pro at $20/month, Builder at $200/month, and Enterprise custom, with usage limits and overages. | [Evidence](https://github.com/denoland/deno/blob/main/LICENSE.md) |
| [Warp Terminal](https://www.warp.dev/) | Material deployment or usage risk | Warp is an open-source Rust agentic development environment combining a terminal, editor, agents, and UI framework. Most repository code is AGPLv3, while the warpui and warpui_core crates are MIT-licensed. | [Evidence](http://github.com/warpdotdev/warp) |

### Asset-rights and hosted-service implications

The combined research identifies 191 licence/asset-rights flags and 40 paid/hosted-service flags. These are review flags, not all adverse findings. They reinforce a key rule: **a free download, MIT/Apache repository, free tier or accessible demo is not blanket permission to reuse the entire service or catalogue**. A code licence does not clear third-party icons, font families, avatar styles, stock images, sounds, models, logos, datasets or generated artwork. An SDK licence does not cover a hosted API, its quotas, data-processing terms or paid features.

For each adopted asset, preserve the precise asset/style ID, source URL, creator, licence version, date accessed/downloaded, required attribution and any relevant model/property/trademark release. For hosted services, record the exact plan, quota, data retention/training terms, API entitlements, price and exit route.

### Unrelated or unsafe destinations

The independent review identified the supplied addresses for **Magician for Figma, Teenyicons and Soundkit** as leading to unrelated content rather than the described design/audio resources. Do not use those destinations to download assets or install products. Preserve each supplied URL as the audit key; do not assume a historical product licence applies to content now served from an unrelated destination.

Other entries—including Automator for Figma, Specify, Motiff, Dora, Mazwai, Videvo and Jam Icons—require separate treatment because the supplied destination is parked, sunset, migrated, discontinued or redirected to a successor service. The full URL-specific findings and confidence are in the CSV. A failed scrape alone is not treated as evidence of closure.

**Research boundary:** the Exa Agent returned structured findings after reaching its time limit. The report records the returned findings and confidence; it does not claim independent legal clearance, security certification, or a functional test of each paid plan and service endpoint. Recheck prices, entitlements and terms before procurement or integration.

## 9. Research tools and plugin coverage

Relevant connected tools used for this review:
- **GitHub:** repository existence/metadata checks for the owner-supplied GitHub shortlist and PR work.
- **Firecrawl:** source-constrained page-level extraction for all 406 distinct URLs; the attached CSV retains the per-URL fields and evidence URL.
- **Parallel:** cross-source review of the 50 repository shortlist, host compatibility, exact-path anomalies, licence and count corrections.
- **Exa:** completed a separate multi-source deep-research pass for all 339 distinct non-GitHub URLs; structured results are preserved in `RESOURCE-LINK-DEEP-RESEARCH.csv` and summarized in section 8.
- **Tavily:** targeted official licence and asset-terms searches.
- **Context.dev and Browserless:** supplemental discovery/browser verification. Browserless search was not sufficiently relevant to support material conclusions.
- **Plugin Management:** searched for a generic bulk-link, licence-compliance and repository security auditor.
- **TinyFish:** wallet checked; balance was negative, so no paid research run was started.

The installed tools above are adequate for this one-off research. Plugin-directory discovery did **not** surface a dedicated general-purpose 400-link checker plus asset-licence compliance auditor. Ahrefs and OpenSEO are SEO/backlink/website-audit products; they do not replace repository-level code review, per-asset rights verification or security assessment. No extra plugin is required to complete this evidence-led review. Semgrep and other code scanners were not run against external projects because no repositories were cloned or imported, and this task does not authorise running third-party code.

## 10. Scope limitations

- The 406-link pass is a page extraction/reachability assessment. It does not independently verify every README claim, latest release, security advisory, package version, price, privacy policy, or legal licence.
- The CSV's page-derived licence and pricing fields are **observations only**. Where a repository-specific primary-source review found a conflicting licence (notably the non-commercial terms for `deanpeters/Product-Manager-Skills`), the repository review takes precedence over generic page extraction.
- Asset rights must be checked per file/style/collection. The report does not confer rights to use any image, sound, font, icon, logo or model.
- The exact GitHub repository and host findings describe what was visible during this review; dynamic counts, releases, pricing, and supported clients can change.
- No external skill or project was installed, cloned, executed, benchmarked or security-certified. No Pages deployment, release or tag was requested.

## Sources and evidence
- [Agent Skills specification](https://agentskills.io/specification)
- [Agentic AI Foundation: Agent Skills as a bridge while standards mature](https://aaif.io/blog/agent-skills-as-a-bridge-we-can-ship-while-agent-standards-mature)
- [Iconify](https://iconify.design/)
- [DiceBear style licences](https://www.dicebear.com/licenses/)
- [Fontshare licences](https://fontshare.com/licenses/sil-ofl)
- [Unsplash licence](https://unsplash.com/license) and [terms](https://unsplash.com/terms)
- [Pexels licence](https://www.pexels.com/license/) and [terms](https://www.pexels.com/terms-of-service/)
- [Pixabay content licence](https://pixabay.com/service/license-summary/)
- [Freesound licence FAQ](https://freesound.org/help/faq/)
- [Mixkit sound-effects licence](https://mixkit.co/license/modal/sfxFree/)
- [ZapSplat standard licence](https://www.zapsplat.com/license-type/standard-license/)
- [Poly Haven asset licence](https://polyhaven.com/license)
- [ambientCG licence](https://docs.ambientcg.com/license)

---
**Conclusion:** This collection is valuable as a broad discovery map, but the evidence does not support treating it as an endorsed, fully agent-agnostic, free/open-source, production-ready toolchain. ForgeKit should retain it as a dated resource inventory with explicit status, stack, licence and risk metadata, and only promote individual resources after a separate adoption review.

## Follow-up exact GitHub repository path verification — 19 December 2026

The preceding cross-source section is the first-pass snapshot: 39 exact public repository pages confirmed, one additional name visible on its owner's profile only, and 10 exact paths unresolved. A later owner-scoped GitHub search plus primary-file inspection confirmed three more exact repositories and promoted the profile-only lead to an inspected public repository page. The updated count for the original 50-entry shortlist is therefore **43 exact public repository pages confirmed and 7 exact source paths still unresolved**.

The newly confirmed paths are `gathanega/planmd.id` (MIT project-planning web application, not an Agent Skill), `cciuffatelli/pushback` (MIT single-file Markdown skill), `tammo1007/ui-design-minimal` (MIT React/Tailwind design system with skill and installer), and `iamtatenda/skillclash` (MIT source repository for a zero-dependency static-analysis CLI). Their distinctions, source files and adoption limitations are documented in the [GitHub repository path revalidation](GITHUB-REPOSITORY-PATH-REVALIDATION.md).

The seven exact source paths that remain unresolved are `google-labs-code/design-md`, `google-labs-code/stitch-loop`, `vercel-labs/web-design-guidelines`, `testmu-ai/vitest-skill`, `testmu-ai/cypress-skill`, `testmu-ai/flutter-testing-skill` and `cloudflare/agents-sdk`. The revalidation records related projects separately (including `google-labs-code/design.md`, `google-labs-code/stitch-skills`, Vercel's nested web-design-guidelines skill, three subdirectories in `LambdaTest/agent-skills`, and `cloudflare/agents`) without claiming a redirect, rename or owner-approved URL correction.

The later SkillClash source inspection also corrected the candidate assessment: the collision implementation uses TF-IDF/cosine rather than the advertised TF-IDF/BM25 path; token counts are character-based estimates, and `includeBody: false` does not currently remove body text from the aggregate; the host matrix is static; and the composite Action requires a separate shell-input review. See the expanded [scanner and linter candidate review](SECURITY-SCANNER-AND-SKILL-LINTER-CANDIDATE-REVIEW.md). npm registry publication/provenance for SkillClash was not independently verified.

**Scope boundary:** these are path-identity and source-level findings, not a completed 50-repository audit. Licensing, maintenance, security, dependency, privacy and runtime-compatibility verification remain a separate per-candidate task. No third-party code was installed, cloned, executed or benchmarked.

## Manual revalidation of unclear and not-found page fetches — 19 December 2026

A manual follow-up has now reviewed all nine rows previously marked `unclear` and the single `not_found` row. The full evidence and classification is in [UNCLEAR-URL-MANUAL-REVALIDATION.md](UNCLEAR-URL-MANUAL-REVALIDATION.md), and the ten original rows in [RESOURCE-LINK-AUDIT.csv](RESOURCE-LINK-AUDIT.csv) now contain a manual finding, primary evidence and confidence value where available.

The review separates the cases rather than converting all crawler failures into broken links:

- **Sunset/retired:** Dora's official notice stated a 1 May 2026 shutdown date; Specify's official closure announcement set a 15 November 2024 sunset date. Old route and marketing pages are not evidence of functioning services.
- **Live/current or moved:** Cosmos is live at `www.cosmos.so`; APCA's canonical tool moved to `apcacontrast.com`; WebPageTest remains live with a new Catchpoint commercial home and the original .org serving as an open-source/community hub; Park UI remains represented by current official docs under the Chakra UI organization; Patterns.dev remains an active learning resource with a separate Agent Skills catalogue.
- **Identity/source evidence survives, homepage or maintenance uncertain:** Automator for Figma remains listed in Figma Community but its public listing snapshot records version 122 from 15 August 2023 and a last-updated indicator of about three years; Mono Icons has a public MIT repository and npm package whose latest listed version was published about five years ago.
- **Still unresolved:** Forge Icons returned a “This page doesn’t exist” page in the first extraction, but the deployment could not be independently rechecked in this pass. The observation does not prove the project or its upstream source was permanently deleted.

The original extraction status columns remain unchanged to preserve the historical capture. Manual observations are stored separately. A resolved/canonical destination in the CSV does not claim an HTTP redirect unless one was directly observed.

No account was created, no login performed, and no product, package, plugin, extension or source repository was installed or executed.


---

## Current canonical-path reconciliation — 20 December 2026

The earlier seven-unresolved count is historical. The current source assessment and canonical register confirm two URL corrections:

- `google-labs-code/design-md` → [google-labs-code/design.md](https://github.com/google-labs-code/design.md).
- `vercel-labs/web-design-guidelines` → [vercel-labs/web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines). The nested installable skill under `vercel-labs/agent-skills` is a distinct resource.

The current result is **45 of 50 paths confirmed or corrected, with five exact paths unresolved**: `google-labs-code/stitch-loop`, `testmu-ai/vitest-skill`, `testmu-ai/cypress-skill`, `testmu-ai/flutter-testing-skill` and `cloudflare/agents-sdk`. Original supplied URLs remain in the source register for provenance; no related repository is silently substituted.
