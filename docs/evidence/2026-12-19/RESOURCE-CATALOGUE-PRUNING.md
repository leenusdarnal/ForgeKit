# Resource catalogue pruning — 19 December 2026

> **Historical snapshot (19 December 2026).** The 146-source count below records the catalogue at that date. The current catalogue has 153 active sources; see the [current source assessment](RESOURCE-SOURCE-ASSESSMENT.md) and [reference catalogue](../../REFERENCE-SOURCES.md).

## Decision

The active ForgeKit catalogue was narrowed to material sources for the product charter: reusable project engineering guidance, agent-neutral workflows, specifications, accessibility, verification, security, supply-chain, release and maintenance practices, plus a small number of optional implementation references.

**Result:** 146 distinct URLs remain active. The previous inventory contained 596 unique URLs (406 in the current 19 December collection and 190 carried forward from the 16 December archive). **450 unique URLs were removed from the active catalogue.** The 407 current-source rows and 190 historical rows remain auditable in separate decision CSVs; one current source row was a duplicate occurrence.

| Measure | Count |
|---|---:|
| Original current-source rows | 407 |
| Unique URLs in current source collection | 406 |
| Unique historical URLs carried forward | 190 |
| Previous active catalogue inventory | 596 |
| Current-source rows retained | 49 |
| Historical URLs retained | 97 |
| **Curated active catalogue** | **146** |
| **Unique URLs removed from active catalogue** | **450** |

## Relevance standard

A URL was retained only if it materially supports at least one of:
- project discovery, requirements, specification or architecture decisions;
- reusable agent instructions, portable skill formats, workflows or quality validation;
- accessible interface and web-quality engineering;
- testing, debugging, performance, security, threat modelling or software supply-chain practice;
- release, dependency management, observability, maintenance or optional integrations actually addressed by ForgeKit guidance.

A URL was removed when it was mainly:
- generic training, personal inspiration, a broad uncurated directory or a promotional listicle;
- a standalone AI coding product or commercial design platform, rather than transferable engineering guidance;
- a narrow framework-specific boilerplate, component, state library or service alternative with no distinct cross-project value;
- an icon, stock image, texture, sound, brand, avatar or other asset catalogue;
- a redundant page (for example a licence file, changelog, marketing homepage or secondary copy) where the primary repository/specification page was sufficient;
- a specialised tool or runtime whose capability was not addressed by ForgeKit's current workflows.

This is a relevance decision, not a claim that removed services are bad, unsafe or unmaintained. Some are useful in other projects; they simply do not earn a place in ForgeKit's active reference list.

## Current collection disposition

| Original category | Source rows | Retained | Removed |
|---|---:|---:|---:|
| Learning Hubs & Directories (5) | 5 | 0 | 5 |
| 1. Product Strategy, Discovery & Specs (7) | 7 | 3 | 4 |
| 2. UI/UX Design, Design Systems & Frontend Polish (13) | 13 | 4 | 9 |
| 3. Software Engineering Workflows & Architecture (14) | 14 | 4 | 10 |
| 4. QA Testing, Security & Cloud Deployment (9) | 9 | 2 | 7 |
| 5. Cross-Agent Directories, CLIs & Linters (7) | 7 | 3 | 4 |
| 6. Bonus Specs & Directories (2) | 2 | 0 | 2 |
| 1. AI Coding Agents, Sandboxes & UI Generators (40) | 40 | 0 | 40 |
| 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40) | 40 | 0 | 40 |
| 3. Open-Source Icon Packs & Micro-Assets (35) | 35 | 0 | 35 |
| 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40) | 40 | 9 | 31 |
| 5. Stock Media, Textures, Sound Effects & Brand Assets (45) | 45 | 0 | 45 |
| 1. Local AI, WebGPU & Browser-Based ML (10) | 10 | 2 | 8 |
| 2. Animation, Creative Coding & Interactive Web (10) | 10 | 0 | 10 |
| 3. Accessibility, Typography & Color Systems (10) | 10 | 3 | 7 |
| 4. Testing, Quality, Security & Performance (10) | 10 | 6 | 4 |
| 5. Architecture, Frameworks, APIs & Hosting (10) | 10 | 5 | 5 |
| 1. UI Component Libraries, Headless Primitives & Styling (20) | 20 | 1 | 19 |
| 2. AI SDKs, Agent Frameworks, Evals & Vector DBs (20) | 20 | 0 | 20 |
| 3. Databases, Auth, Payments & SaaS Infrastructure (20) | 20 | 0 | 20 |
| 4. State Management, Data Fetching, Observability & Analytics (20) | 20 | 1 | 19 |
| 5. CLI Tools, Git, Build Systems & Core Reference Docs (20) | 20 | 6 | 14 |

## Historical archive disposition

| Historical category | URLs | Retained | Removed |
|---|---:|---:|---:|
| General software and open-source discovery (4) | 4 | 0 | 4 |
| AI agents and software engineering workflows (5) | 5 | 0 | 5 |
| Browser, web research and API resources (2) | 2 | 0 | 2 |
| Framework-specific discovery (optional only) (1) | 1 | 0 | 1 |
| 2. MCP service endpoints referenced in the ForgeKit setup (3) | 3 | 0 | 3 |
| 3. Official documentation for verifying integrations and services (6) | 6 | 5 | 1 |
| 6. Additional official references used for the ForgeKit CI audit (4) | 4 | 4 | 0 |
| MCP endpoints and official documentation (1) | 1 | 0 | 1 |
| Cross-agent formats, skills and portability (9) | 9 | 4 | 5 |
| Research, documentation and context packing (9) | 9 | 4 | 5 |
| Spec-driven development, architecture and API contracts (24) | 24 | 12 | 12 |
| Debugging, structural search and verification (11) | 11 | 6 | 5 |
| Production code review and quality gates (14) | 14 | 5 | 9 |
| Threat modeling, security and software supply chain (20) | 20 | 16 | 4 |
| Interface design, accessibility and data visualization (19) | 19 | 5 | 14 |
| Release, handover, maintenance and retirement (9) | 9 | 4 | 5 |
| Cross-agent evaluation and execution isolation (5) | 5 | 4 | 1 |
| MCP integrations and coding-agent runtimes (20) | 20 | 11 | 9 |
| 9. Owner-requested resource review — 16 December 2026 (2) | 2 | 1 | 1 |
| Ratchet — candidate optional rule linter and hook utility (4) | 4 | 0 | 4 |
| 10. Standards and official references added from the 16 December 2026 audit (10) | 10 | 9 | 1 |
| 11. Agent instruction and skill discovery references — 16 December 2026 (8) | 8 | 7 | 1 |

## Retained-source rationale

The active list intentionally favours:
- primary specifications and official documentation for agent instructions, skills, MCP, API contracts, accessibility, security and software delivery;
- a limited set of reusable skills and validation tools that were directly assessed in the dated skill/resource reviews;
- primary developer documentation and verification tools that support current ForgeKit workflows;
- a small selection of frameworks/services solely as examples or references, not as defaults.

The active catalogue does not prescribe a stack, agent, cloud, IDE, UI library, database, model provider or paid service. No source was installed, imported or promoted to a mandatory dependency by this cleanup.

## Evidence preservation

- [Current-source decisions](RESOURCE-CATALOGUE-PRUNING.csv) contains one row for each of the 407 original source rows, including retained/removed disposition and the reason.
- [Historical-source decisions](LEGACY-RESOURCE-CATALOGUE-PRUNING.csv) contains one row for each of the 190 URLs carried forward from the 16 December archive.
- [Original page-extraction inventory](RESOURCE-LINK-AUDIT.csv), [deep-research results](RESOURCE-LINK-DEEP-RESEARCH.csv), [legacy URL revalidation](LEGACY-REFERENCE-LINK-REVALIDATION.csv) and the [complete audit report](COMPLETE-RESOURCE-LINK-AUDIT.md) remain unchanged.

Removed sources no longer appear in the active `REFERENCE-SOURCES.md` catalogue, but their original URLs and decisions remain in dated evidence. This preserves traceability without presenting every collected source as a recommended or currently relevant resource.


## Canonical source-level assessment — 19 December 2026

The [resource source assessment](RESOURCE-SOURCE-ASSESSMENT.md) and [per-source decision register](RESOURCE-SOURCE-ASSESSMENT.csv) consolidate 597 source rows into 594 canonical URL/alias records. This normalises three duplicate groups (Excalidraw, Repomix, Promptfoo), preserving all original row identifiers and URL spellings. The active catalogue contains 146 canonical sources; 448 unique sources remain evidence-only and rejected from the active list.

Every register row has a relevance rating and Adopt / Adapt / Monitor / Reject decision. All active sources have a workflow mapping, source-specific contribution and engineering-improvement statement. Licence, security/privacy, maintenance and compatibility are explicitly assessed or marked pending before executable adoption.

Google Labs DESIGN.md and Vercel Web Interface Guidelines links were corrected to canonical destinations after primary repository/README/licence checks. No third-party code, dependency, skill, Action, MCP server, account, runtime or hosted service is approved for executable integration.


## Public accessibility gate — 19 December 2026

The initial live audit checked 155 candidate URLs. ForgeKit now applies a strict active-catalogue rule: a retained reference must pass an unauthenticated direct HTTP GET and return a successful 2xx response. Search-result presence, an authentication challenge, bot protection or a network error is not enough to keep a link active.

Nine candidates were moved to evidence-only status:

| Source | Observed result | Disposition |
|---|---|---|
| GitHub Copilot MCP endpoint | HTTP 401 | Removed; authentication required |
| GitHub Copilot read-only MCP endpoint | HTTP 401 | Removed; authentication required |
| Cloudflare MCP endpoint | HTTP 401 | Removed; authentication required |
| Context7 MCP OAuth endpoint | HTTP 401 | Removed; authentication required |
| Bundlephobia | HTTP 403 | Removed; direct access blocked |
| CSS-Tricks Almanac | HTTP 403 | Removed; direct access blocked |
| Socket.dev | HTTP 403 | Removed; direct access blocked |
| WebPageTest | HTTP 403 | Removed; direct access blocked |
| Patterns.dev | Repeatable network error | Removed; direct retrieval not verified |

The independently confirmed existence of a blocked site does not override the accessibility requirement. Original URLs and audit outcomes remain in the evidence register; no inaccessible URL is presented as an active ForgeKit recommendation.

**Reconciled totals:** 146 active public 2xx URLs; 448 evidence-only/rejected canonical source records; 594 canonical records overall. Relative to the original 596-URL inventory, 450 URLs are excluded from the active catalogue.
