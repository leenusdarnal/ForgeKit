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

## 8. Research tools and plugin coverage

Relevant connected tools used for this review:
- **GitHub:** repository existence/metadata checks for the owner-supplied GitHub shortlist and PR work.
- **Firecrawl:** source-constrained page-level extraction for all 406 distinct URLs; the attached CSV retains the per-URL fields and evidence URL.
- **Parallel:** cross-source review of the 50 repository shortlist, host compatibility, exact-path anomalies, licence and count corrections.
- **Exa:** a separate multi-source research run for the non-GitHub list was started but was still running at the cutoff of this report; no result from that unfinished run is treated as evidence.
- **Tavily:** targeted official licence and asset-terms searches.
- **Context.dev and Browserless:** supplemental discovery/browser verification. Browserless search was not sufficiently relevant to support material conclusions.
- **Plugin Management:** searched for a generic bulk-link, licence-compliance and repository security auditor.
- **TinyFish:** wallet checked; balance was negative, so no paid research run was started.

The installed tools above are adequate for this one-off research. Plugin-directory discovery did **not** surface a dedicated general-purpose 400-link checker plus asset-licence compliance auditor. Ahrefs and OpenSEO are SEO/backlink/website-audit products; they do not replace repository-level code review, per-asset rights verification or security assessment. No extra plugin is required to complete this evidence-led review. Semgrep and other code scanners were not run against external projects because no repositories were cloned or imported, and this task does not authorise running third-party code.

## 9. Scope limitations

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
