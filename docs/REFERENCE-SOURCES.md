# ForgeKit Resource Catalogue

**Canonical resource list.** This is the single maintained catalogue for external tools, skills, standards, learning resources, libraries, services and infrastructure references. Inclusion is for discovery and evaluation only; it is not an endorsement, a licence grant, an instruction to install, or approval to send project data to a service.

**Snapshot date:** 19 December 2026  
**Maintainer policy:** keep one canonical list; preserve dated audit evidence; re-check live status, release, licence, cost, data handling and compatibility before adoption.

## Audit scope and evidence

- **Current owner-supplied collection:** 407 source rows, 406 unique external URLs. The duplicate occurrence (Excalidraw) is represented once here; the source audit retains both original rows.
- **First-pass page checks:** 396 accessible, 9 unclear and 1 explicit not-found/deployment-not-found at initial extraction. Unclear means no usable extraction, not proof a resource is down. Ten unclear/not-found cases received follow-up manual review; findings below take precedence where recorded.
- **Deeper non-GitHub review:** 339 unique URLs received lifecycle, licence/asset-rights, hosted-service, description and risk research. The separate GitHub CLI destination was checked in the additional GitHub/CLI page batches.
- **Original 50-repository shortlist:** rechecked using exact GitHub API paths in five batches of 10. Result: **43 exact public repository paths reachable; 7 exact supplied paths unresolved (404)**. A related project is documented separately and is never treated as an automatic replacement.
- **Additional GitHub/CLI sources:** 17 entries rechecked in two batches (10 and 7). All 17 destination pages were returned; 14 repository pages also had repository metadata checked.
- **Historical carry-forward:** 190 canonical external URLs appear only in the 16 December archive and not in the current 19 December inventory. They are preserved in a clearly marked legacy section and have been checked in 20 batches; 187 returned a page record and 3 MCP/OAuth endpoints returned no ordinary page record. The catalogue covers **596 unique external URLs in total** (406 current plus 190 legacy-only).

The exact per-row extraction and research evidence remains available in the dated audit files under docs/evidence/2026-12-19/. The list below summarises those records rather than treating extraction, popularity or a green status as proof of safety or suitability.

## How to interpret an entry

- **Reachable** means that a public page or repository endpoint returned during the recorded check. It does not prove the service works for every user, that all content is current, or that a package is safe.
- **Exact path unresolved** means the supplied owner/repository URL returned not-found. Related projects may be listed as research leads only.
- **Research class** is a caution category from the detailed review, not a quality score.
- **Licence signal** is limited to the evidence stated. NOASSERTION, absent licence text or a vendor marketing claim is not permission to reuse.
- **ForgeKit fit** is assessed against the product charter: guide-first, language/framework/cloud/agent-neutral; optional tools must not become mandatory dependencies.

## Product-level decisions from this review

1. **Keep ForgeKit guide-first and neutral.** Do not turn the catalogue into a required toolchain, stack recommendation or agent leaderboard.
2. **Add a repeatable resource adoption record.** A new optional template captures problem fit, exact version/source, licence, maintenance, data flow, permissions, cost, compatibility, test evidence, approval and rollback. Use it only when a third-party resource may become a real dependency or integration.
3. **Do not import third-party skill packs wholesale.** Evaluate each skill or package independently, pin immutable versions, inspect scripts/hooks/MCP permissions, and keep the source and licence provenance.
4. **Keep security scanners non-blocking until measured.** The existing Razin/SkillClash/SkillSpector/agents-md-kit review recommends identical synthetic fixtures, true/false-positive and false-negative measurement, repeatability and independent review before any CI gate. No scanner has been approved or installed.
5. **Use design resources as references, not copied assets.** ForgeKit already has technology-neutral interface and design-system guides. New design skills should be judged against those guides and tested for keyboard, touch, reduced motion, contrast and error states rather than imported because of popularity.
6. **Improve discovery without adding product bloat.** The catalogue should help a reader answer what a resource does, when it applies, what it costs, what it depends on, and what must be checked before adoption. Existing site search/category navigation is sufficient for this phase.
7. **Retain a lightweight validation loop.** Product-management resources reinforce documenting user evidence and testing high-risk assumptions, but do not justify adding a heavyweight product framework to every project.

No third-party package, skill, Action, MCP server, account, paid service, model runtime, asset or external code was installed, connected, purchased or made mandatory as part of this review.

## Current audited collection — 406 unique URLs

### Learning Hubs & Directories (5) (5 unique URLs)

#### 001. Google AI — Learn AI Skills

- **URL:** <https://ai.google/learn-ai-skills/>
- **Category:** Learning Hubs & Directories (5). **Type:** AI learning resource or learning portal. **Owner/domain:** ai.google.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Google's central hub for learning practical AI skills and training resources.
- **Research (paid-hosted-service):** The destination is a Google AI learning hub offering foundational AI courses and practical Google Workspace material. Google advertises an introductory generative-AI video course at no charge, while Google Skills access is not uniformly free: the hub mentions a $29 monthly subscription, and Google Skills documents a no-cost Starter subscription wit
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Useful for Forgekit onboarding and AI-skills discovery; it is not itself an agent runtime or Forgekit integration.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 002. Microsoft AI Skills Resources

- **URL:** <https://www.microsoft.com/en-us/corporate-responsibility/ai-skills-resources>
- **Category:** Learning Hubs & Directories (5). **Type:** AI learning resource or learning portal. **Owner/domain:** microsoft.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Microsoft's curated AI literacy, training, and skilling programs.
- **Research (misclassification-misdescription):** Microsoft’s destination is a curated AI-skilling hub covering general AI literacy, Azure, Microsoft Foundry, Copilot, cybersecurity, and related learning paths. It is not one product with a stated universal licence or free-access guarantee. The linked AI-concepts laboratory repository is MIT-licensed, but its browser apps are educational resources,
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Useful for Forgekit onboarding and AI-skills discovery; it is not itself an agent runtime or Forgekit integration.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 003. Jhey Tompkins (`jhey.dev`)

- **URL:** <https://www.jhey.dev/>
- **Category:** Learning Hubs & Directories (5). **Type:** personal design/engineering portfolio. **Owner/domain:** jhey.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Creative frontend engineering, experimental CSS, and UI animation showcase.
- **Research (paid-hosted-service):** Jhey Tompkins’ site is a portfolio and showcase for frontend design, engineering, CSS experiments, prototypes, and interface animation. It also offers paid learning products: the CSS library lists monthly plans of $14 and $23, with lower annual-equivalent pricing shown, and includes source code, Discord, mentorship, and demo requests. Craft of UI i
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Design inspiration/reference for Forgekit UI work; not an executable dependency.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 004. GitHub `ai-skills` Topic

- **URL:** <https://github.com/topics/ai-skills>
- **Category:** Learning Hubs & Directories (5). **Type:** GitHub topic directory. **Owner/domain:** topics/ai-skills.
- **Batch check:** destination page returned in the 10+7 follow-up batches.
- **Specific finding:** Reachable dynamic GitHub topic page (3,265 matching public repositories were shown during the batch fetch). It is a community discovery index, not a curated or security-reviewed catalogue.
- **Purpose:** Live GitHub topic feed of open-source AI skill repositories.
- **Visible licence/access evidence:** Creative Commons attribution terms are mentioned on the page
- **ForgeKit relevance:** Discovery/indexing source for Forgekit research; individual entries require separate vetting.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 005. Google Skills Hub

- **URL:** <https://www.skills.google/>
- **Category:** Learning Hubs & Directories (5). **Type:** AI learning resource or learning portal. **Owner/domain:** skills.google.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Google Cloud AI labs, badges, and certifications for human AI upskilling.
- **Research (paid-hosted-service):** Google Skills is Google Cloud’s learning platform for courses, hands-on labs, badges, and related learning paths. Google documents a no-cost Starter subscription with 35 monthly lab credits, a paid Monthly Pro plan with unlimited catalog access, and an Annual Developer Premium plan adding console credits, a certification voucher, live events, and e
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Useful for Forgekit onboarding and AI-skills discovery; it is not itself an agent runtime or Forgekit integration.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

### 50 Agent-Agnostic GitHub Repos for Building Better Products (52 unique URLs)

#### 006. product-on-purpose/pm-skills

- **URL:** <https://github.com/product-on-purpose/pm-skills>
- **Category:** 1. Product Strategy, Discovery & Specs (7). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** product-on-purpose/pm-skills.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: Apache-2.0. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** 68 PM skills, workflow orchestrators, and 200+ sample outputs for PRDs, hypotheses, and user stories.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 007. phuryn/pm-skills

- **URL:** <https://github.com/phuryn/pm-skills>
- **Category:** 1. Product Strategy, Discovery & Specs (7). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** phuryn/pm-skills.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** 100+ agentic skills across product discovery, strategy, market research, data analytics, and GTM planning.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 008. deanpeters/Product-Manager-Skills

- **URL:** <https://github.com/deanpeters/Product-Manager-Skills>
- **Category:** 1. Product Strategy, Discovery & Specs (7). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** deanpeters/Product-Manager-Skills.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: NOASSERTION. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** 97 vendor-neutral PM frameworks organized into lifecycle bundles (Discover, Define, Develop, Deliver, Drive).
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 009. anthropics/knowledge-work-plugins

- **URL:** <https://github.com/anthropics/knowledge-work-plugins>
- **Category:** 1. Product Strategy, Discovery & Specs (7). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** anthropics/knowledge-work-plugins.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: Apache-2.0. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Structured `SKILL.md` workflows for product management, problem framing, and writing technical specs.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 010. gathanega/planmd.id

- **URL:** <https://github.com/gathanega/planmd.id>
- **Category:** 1. Product Strategy, Discovery & Specs (7). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** gathanega/planmd.id.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Turns rough project ideas into structured PRDs (`AGENTS.md`), `SKILLS.md`, and Mermaid flow diagrams.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 011. cciuffatelli/pushback

- **URL:** <https://github.com/cciuffatelli/pushback>
- **Category:** 1. Product Strategy, Discovery & Specs (7). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** cciuffatelli/pushback.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Instructs agents to push back once before coding to catch XY problems and feature over-engineering.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 012. coreyhaines31/marketingskills

- **URL:** <https://github.com/coreyhaines31/marketingskills>
- **Category:** 1. Product Strategy, Discovery & Specs (7). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** coreyhaines31/marketingskills.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Covers SaaS product growth, conversion rate optimization (CRO), pricing strategy, onboarding copy, and SEO.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 013. nextlevelbuilder/ui-ux-pro-max-skill

- **URL:** <https://github.com/nextlevelbuilder/ui-ux-pro-max-skill>
- **Category:** 2. UI/UX Design, Design Systems & Frontend Polish (13). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** nextlevelbuilder/ui-ux-pro-max-skill.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** 80 UI styles, 194 product archetypes, color palettes, and stack-specific rules across 22 frameworks.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 014. plugin87/ux-ui-agent-skills

- **URL:** <https://github.com/plugin87/ux-ui-agent-skills>
- **Category:** 2. UI/UX Design, Design Systems & Frontend Polish (13). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** plugin87/ux-ui-agent-skills.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** 26 design-system skills, DTCG tokens, WCAG 2.2 checks, 2,144 design-system specs, and 52 automated build gates.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 015. pbakaus/impeccable

- **URL:** <https://github.com/pbakaus/impeccable>
- **Category:** 2. UI/UX Design, Design Systems & Frontend Polish (13). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** pbakaus/impeccable.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: Apache-2.0. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Design critique and audit vocabulary so agents catch generic "AI slop" before shipping interfaces.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 016. Leonxlnx/taste-skill

- **URL:** <https://github.com/Leonxlnx/taste-skill>
- **Category:** 2. UI/UX Design, Design Systems & Frontend Polish (13). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** Leonxlnx/taste-skill.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Enforces art direction, visual references, and browser verification checks for landing pages and web apps.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 017. jakubkrehel/skills

- **URL:** <https://github.com/jakubkrehel/skills>
- **Category:** 2. UI/UX Design, Design Systems & Frontend Polish (13). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** jakubkrehel/skills.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Focuses on interface craft across UI, motion, typography, color systems, accessibility, layout, and microcopy.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 018. emilkowalski/skills

- **URL:** <https://github.com/emilkowalski/skills>
- **Category:** 2. UI/UX Design, Design Systems & Frontend Polish (13). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** emilkowalski/skills.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Teaches agents high-craft UI animation, micro-interactions, and design-engineering best practices.
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 019. uxuiprinciples/agent-skills

- **URL:** <https://github.com/uxuiprinciples/agent-skills>
- **Category:** 2. UI/UX Design, Design Systems & Frontend Polish (13). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** uxuiprinciples/agent-skills.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: NOASSERTION. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Evaluates interfaces against 195 research-backed UX principles, UX smells, and critical user flows.
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 020. mastepanoski/claude-skills

- **URL:** <https://github.com/mastepanoski/claude-skills>
- **Category:** 2. UI/UX Design, Design Systems & Frontend Polish (13). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** mastepanoski/claude-skills.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Audits UIs using Nielsen's heuristics, Don Norman principles, and WCAG accessibility standards alongside AI governance checks.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 021. boburxd/broom-design

- **URL:** <https://github.com/boburxd/broom-design>
- **Category:** 2. UI/UX Design, Design Systems & Frontend Polish (13). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** boburxd/broom-design.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: Apache-2.0. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Combines a design-system generator and UI checker to keep agent-generated components aligned with project tokens.
- **Visible licence/access evidence:** Apache-2.0/Apache licence is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 022. tammo1007/ui-design-minimal

- **URL:** <https://github.com/tammo1007/ui-design-minimal>
- **Category:** 2. UI/UX Design, Design Systems & Frontend Polish (13). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** tammo1007/ui-design-minimal.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: NOASSERTION. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Minimalistic design-system tokens, scroll sections, and layout rules in a portable `DESIGN.md` format.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 023. google-labs-code/design-md

- **URL:** <https://github.com/google-labs-code/design-md>
- **Category:** 2. UI/UX Design, Design Systems & Frontend Polish (13). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** google-labs-code/design-md.
- **Exact path:** unresolved (GitHub API 404).
- **Specific finding:** The exact supplied repository path returned 404. Related source (not a replacement): https://github.com/google-labs-code/design.md (DESIGN.md format/CLI; alpha; Apache-2.0).
- **Purpose:** Standardizes how agents create and maintain `DESIGN.md` visual specification files across projects.
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 024. google-labs-code/stitch-loop

- **URL:** <https://github.com/google-labs-code/stitch-loop>
- **Category:** 2. UI/UX Design, Design Systems & Frontend Polish (13). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** google-labs-code/stitch-loop.
- **Exact path:** unresolved (GitHub API 404).
- **Specific finding:** The exact supplied repository path returned 404. Related source (not a replacement): https://github.com/google-labs-code/stitch-skills; requires the hosted Stitch MCP service and credentials.
- **Purpose:** Runs an iterative design-to-code feedback loop with UI vocabulary enhancement and component generation.
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 025. vercel-labs/web-design-guidelines

- **URL:** <https://github.com/vercel-labs/web-design-guidelines>
- **Category:** 2. UI/UX Design, Design Systems & Frontend Polish (13). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** vercel-labs/web-design-guidelines.
- **Exact path:** unresolved (GitHub API 404).
- **Specific finding:** The exact supplied repository path returned 404. Separate related sources: https://github.com/vercel-labs/web-interface-guidelines (rules) and https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines (installable skill).
- **Purpose:** Reviews frontend code against Vercel's Web Interface Guidelines for layout, accessibility, and interaction quality.
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 026. obra/superpowers

- **URL:** <https://github.com/obra/superpowers>
- **Category:** 3. Software Engineering Workflows & Architecture (14). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** obra/superpowers.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Enforces a full engineering loop: interactive brainstorming, design doc approval, planning, TDD, and code review.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 027. addyosmani/agent-skills

- **URL:** <https://github.com/addyosmani/agent-skills>
- **Category:** 3. Software Engineering Workflows & Architecture (14). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** addyosmani/agent-skills.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** 26 senior-engineering skills across six lifecycle stages (Define → Plan → Build → Verify → Review → Ship).
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 028. anthropics/skills

- **URL:** <https://github.com/anthropics/skills>
- **Category:** 3. Software Engineering Workflows & Architecture (14). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** anthropics/skills.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: NOASSERTION. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Official reference skills including frontend-design, webapp-testing, mcp-builder, and document generation.
- **Visible licence/access evidence:** The page describes the project as open source
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 029. vercel-labs/agent-skills

- **URL:** <https://github.com/vercel-labs/agent-skills>
- **Category:** 3. Software Engineering Workflows & Architecture (14). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** vercel-labs/agent-skills.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: NOASSERTION. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Official React, Next.js, and frontend performance optimization skills from Vercel Engineering.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 030. garrytan/gstack

- **URL:** <https://github.com/garrytan/gstack>
- **Category:** 3. Software Engineering Workflows & Architecture (14). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** garrytan/gstack.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Adds specialist personas (reviewer, QA lead, debugger), destructive-command guards, and evidence-backed PR workflows.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 031. DietrichGebert/ponytail

- **URL:** <https://github.com/DietrichGebert/ponytail>
- **Category:** 3. Software Engineering Workflows & Architecture (14). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** DietrichGebert/ponytail.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Applies YAGNI principles so agents write the minimum clean code needed instead of over-engineering.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 032. mattpocock/skills

- **URL:** <https://github.com/mattpocock/skills>
- **Category:** 3. Software Engineering Workflows & Architecture (14). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** mattpocock/skills.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Battle-tested TypeScript and engineering skills (such as `/grillme`) that interrogate requirements before coding.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 033. affaan-m/ECC

- **URL:** <https://github.com/affaan-m/ECC>
- **Category:** 3. Software Engineering Workflows & Architecture (14). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** affaan-m/ECC.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Optimizes agent harnesses with research-first development, memory, security, and instinct skills.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 034. humanlayer/skills

- **URL:** <https://github.com/humanlayer/skills>
- **Category:** 3. Software Engineering Workflows & Architecture (14). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** humanlayer/skills.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Structures codebase research, implementation planning, and pull-request review workflows.
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 035. Jeffallan/claude-skills

- **URL:** <https://github.com/Jeffallan/claude-skills>
- **Category:** 3. Software Engineering Workflows & Architecture (14). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** Jeffallan/claude-skills.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Equips agents with 66 full-stack development skills covering APIs, databases, and frontend architecture.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 036. PeterHdd/agent-skills

- **URL:** <https://github.com/PeterHdd/agent-skills>
- **Category:** 3. Software Engineering Workflows & Architecture (14). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** PeterHdd/agent-skills.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** 9 role-based skills (system-designer, backend-architect, rapid-prototyper, security-engineer, etc.) with runnable scripts.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 037. ciembor/agent-rules-books

- **URL:** <https://github.com/ciembor/agent-rules-books>
- **Category:** 3. Software Engineering Workflows & Architecture (14). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** ciembor/agent-rules-books.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Distills classic software design and architecture books into actionable `SKILL.md` coding rules.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 038. rsoffer/linus-level-skill

- **URL:** <https://github.com/rsoffer/linus-level-skill>
- **Category:** 3. Software Engineering Workflows & Architecture (14). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** rsoffer/linus-level-skill.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Adds a configurable 1–10 strictness dial for code review rigor, architecture discipline, and security scrutiny.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 039. softaworks/agent-toolkit

- **URL:** <https://github.com/softaworks/agent-toolkit>
- **Category:** 3. Software Engineering Workflows & Architecture (14). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** softaworks/agent-toolkit.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Portable skills for software planning, technical documentation, and everyday dev workflows.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 040. testmu-ai/vitest-skill

- **URL:** <https://github.com/testmu-ai/vitest-skill>
- **Category:** 4. QA Testing, Security & Cloud Deployment (9). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** testmu-ai/vitest-skill.
- **Exact path:** unresolved (GitHub API 404).
- **Specific finding:** The exact supplied standalone repository path returned 404. Related nested source: https://github.com/LambdaTest/agent-skills/tree/main/vitest-skill.
- **Purpose:** Guides agents to write fast, isolated unit and integration tests in JS/TS using Vitest.
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 041. testmu-ai/cypress-skill

- **URL:** <https://github.com/testmu-ai/cypress-skill>
- **Category:** 4. QA Testing, Security & Cloud Deployment (9). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** testmu-ai/cypress-skill.
- **Exact path:** unresolved (GitHub API 404).
- **Specific finding:** The exact supplied standalone repository path returned 404. Related nested source: https://github.com/LambdaTest/agent-skills/tree/main/cypress-skill.
- **Purpose:** Teaches agents end-to-end and component testing patterns in Cypress.
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 042. testmu-ai/flutter-testing-skill

- **URL:** <https://github.com/testmu-ai/flutter-testing-skill>
- **Category:** 4. QA Testing, Security & Cloud Deployment (9). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** testmu-ai/flutter-testing-skill.
- **Exact path:** unresolved (GitHub API 404).
- **Specific finding:** The exact supplied standalone repository path returned 404. Related nested source: https://github.com/LambdaTest/agent-skills/tree/main/flutter-testing-skill.
- **Purpose:** Covers widget, integration, and golden UI tests for cross-platform Flutter products.
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 043. Eyadkelleh/awesome-skills-security

- **URL:** <https://github.com/Eyadkelleh/awesome-skills-security>
- **Category:** 4. QA Testing, Security & Cloud Deployment (9). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** Eyadkelleh/awesome-skills-security.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: NOASSERTION. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Security-testing patterns, injection checks, and LLM safety audits for authorized app hardening.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 044. NVIDIA/SkillSpector

- **URL:** <https://github.com/NVIDIA/SkillSpector>
- **Category:** 4. QA Testing, Security & Cloud Deployment (9). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** NVIDIA/SkillSpector.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: Apache-2.0. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Scans third-party `SKILL.md` packages for prompt injection and security vulnerabilities before installation.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 045. theinfosecguy/razin

- **URL:** <https://github.com/theinfosecguy/razin>
- **Category:** 4. QA Testing, Security & Cloud Deployment (9). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** theinfosecguy/razin.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Runs deterministic static security analysis on LLM agent skill files.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 046. google/skills

- **URL:** <https://github.com/google/skills>
- **Category:** 4. QA Testing, Security & Cloud Deployment (9). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** google/skills.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: Apache-2.0. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Official Google Cloud, Gemini, Well-Architected Framework, database, and app-hosting skills.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 047. cloudflare/agents-sdk

- **URL:** <https://github.com/cloudflare/agents-sdk>
- **Category:** 4. QA Testing, Security & Cloud Deployment (9). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** cloudflare/agents-sdk.
- **Exact path:** unresolved (GitHub API 404).
- **Specific finding:** The exact supplied repository path returned 404. Related source (not a replacement): https://github.com/cloudflare/agents, the Cloudflare Workers/Durable Objects SDK, not an agent-skill pack.
- **Purpose:** Equips agents to build and deploy stateful apps, Workers, storage, and MCP servers on Cloudflare.
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 048. microsoft/skills

- **URL:** <https://github.com/microsoft/skills>
- **Category:** 4. QA Testing, Security & Cloud Deployment (9). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** microsoft/skills.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Microsoft's open-source Agent Skills collection and evaluation tooling for enterprise cloud apps.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 049. vercel-labs/skills

- **URL:** <https://github.com/vercel-labs/skills>
- **Category:** 5. Cross-Agent Directories, CLIs & Linters (7). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** vercel-labs/skills.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Standard open CLI (`npx skills add/find/update`) supporting 75+ coding agents and `skills-lock.json` pinning.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 050. VoltAgent/claude-code-skills

- **URL:** <https://github.com/VoltAgent/claude-code-skills>
- **Category:** 5. Cross-Agent Directories, CLIs & Linters (7). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** VoltAgent/claude-code-skills.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Curates 1,000+ vetted skills from engineering teams (Vercel, Cloudflare, Google, Stripe, Anthropic) with cross-agent paths.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 051. sickn33/agentic-awesome-skills

- **URL:** <https://github.com/sickn33/agentic-awesome-skills>
- **Category:** 5. Cross-Agent Directories, CLIs & Linters (7). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** sickn33/agentic-awesome-skills.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Indexes 3,800+ reusable skills with AAS Core local catalog search and plan previews across major CLIs.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 052. heilcheng/awesome-agent-skills

- **URL:** <https://github.com/heilcheng/awesome-agent-skills>
- **Category:** 5. Cross-Agent Directories, CLIs & Linters (7). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** heilcheng/awesome-agent-skills.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Community-vetted index of real-world `SKILL.md` repositories with setup guides for 10+ agents.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 053. appssemble/awesome-skill-md

- **URL:** <https://github.com/appssemble/awesome-skill-md>
- **Category:** 5. Cross-Agent Directories, CLIs & Linters (7). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** appssemble/awesome-skill-md.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: NOASSERTION. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Lists 256 hand-vetted `SKILL.md` repositories across frameworks, official vendors, security, and engineering.
- **Visible licence/access evidence:** The page describes the project as open source
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 054. reaatech/agents-md-kit

- **URL:** <https://github.com/reaatech/agents-md-kit>
- **Category:** 5. Cross-Agent Directories, CLIs & Linters (7). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** reaatech/agents-md-kit.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** CLI linter, schema validator, and scaffolder for durable `AGENTS.md` and `SKILL.md` files.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 055. iamtatenda/skillclash

- **URL:** <https://github.com/iamtatenda/skillclash>
- **Category:** 5. Cross-Agent Directories, CLIs & Linters (7). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** iamtatenda/skillclash.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Specific finding:** GitHub licence metadata: MIT. This signal does not establish that every bundled skill, asset or imported subfolder has the same terms.
- **Purpose:** Statically analyzes `SKILL.md` files for routing collisions, token budget bloat, and cross-agent compatibility.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 056. Agent Skills Open Standard Spec

- **URL:** <https://agentskills.io>
- **Category:** 6. Bonus Specs & Directories (2). **Type:** open-source agent skill, plugin, toolkit, or repository. **Owner/domain:** agentskills.io.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Purpose:** Official specification and documentation for portable `SKILL.md` folders.
- **Research (licence-asset-rights):** Landing: https://agentskills.io/home. Agent Skills is an open folder format centered on a required SKILL.md file, with optional scripts, references, assets, and templates. The specification repository’s code is Apache-2.0 licensed and its documentation is CC-BY-4.0; Apache redistribution requires preserving applicable notices and does not grant tra
- **Visible licence/access evidence:** The page describes the project as open source
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 057. AgenticSkills Directory

- **URL:** <https://agenticskills.io>
- **Category:** 6. Bonus Specs & Directories (2). **Type:** agent-skills specification/standards site. **Owner/domain:** agenticskills.io.
- **Exact path:** reachable in the five-batch repository recheck (identity only; not runtime or security certification).
- **Purpose:** Searchable directory of community and official agent skills.
- **Research (paid-hosted-service):** AgenticSkills is a hosted, curated directory of agent skills, MCP servers, and workflows; its terms state that it does not host or distribute the listed skills, which remain on external platforms such as GitHub or npm. Listings are free to submit but selective, with paid featured placement available. The site forbids bulk scraping or redistribution
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential reusable skill, workflow, or agent-instruction reference for Forgekit; review permissions, scope, and quality before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

### 200 Dev/Design Tools, Starters, Icons, Playgrounds & Visual Assets (199 unique URLs)

#### 058. Bolt.diy

- **URL:** <https://github.com/stackblitz-labs/bolt.diy>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** open-source AI coding application or agent platform. **Owner/domain:** stackblitz-labs/bolt.diy.
- **Batch check:** destination page returned in the 10+7 follow-up batches.
- **Specific finding:** Live MIT project: open-source browser-based full-stack AI developer workspace, 22+ cloud/local model providers, code editor, terminal, git and deployment workflows. Requires Node.js >=22.12 and pnpm >=9.15.9; WebContainers API has separate commercial terms. Treat as a separate workspace/product, not a ForgeKit dependency. Repository metadata: MIT; pushed 2026-12-04.
- **Purpose:** Open-source AI app builder.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 059. OpenHands

- **URL:** <https://github.com/All-Hands-AI/OpenHands>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** open-source AI coding application or agent platform. **Owner/domain:** All-Hands-AI/OpenHands.
- **Batch check:** destination page returned in the 10+7 follow-up batches.
- **Specific finding:** Redirects to OpenHands/OpenHands. Live MIT self-hosted Agent Canvas supporting multiple agent backends, automations and local/remote/cloud execution. README warns that unsandboxed mode grants filesystem access; sandbox and network/session configuration need careful threat modelling. Separate product, not a drop-in ForgeKit extension. Repository metadata: MIT; canonical repository OpenHands/OpenHands; pushed 2026-12-19.
- **Purpose:** Open-source AI software developer.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 060. Continue.dev

- **URL:** <https://continue.dev>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary or hosted AI coding assistant. **Owner/domain:** continue.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Open-source IDE coding agent.
- **Research (high-priority):** Landing announces acquisition by Cursor; link to Cursor, not a redirect. Continue was a CLI, VS Code extension, and JetBrains plugin coding agent. Its repository and released code are Apache License 2.0, permitting commercial use and derivatives subject to license notices and conditions. The destination announces that Cursor acquired Continue in 20
- **Manual recheck:** Official page says Continue joined Cursor; it says its open-source codebase remains freely available as a foundation. Do not describe the current product as an independent actively maintained IDE without checking the exact repo and its maintenance history.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** High.

#### 061. Zed AI Code Editor

- **URL:** <https://zed.dev>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary or hosted AI coding assistant. **Owner/domain:** zed.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** High-performance code editor with integrated AI features.
- **Research (paid-hosted-service):** Zed is a high-performance, multiplayer code editor with integrated AI agents and edit predictions. Most source is GPL-3.0-or-later, while reusable components such as gpui are Apache 2.0; the distributed application and Zed-operated services also have Terms of Service. The editor is free without authentication or subscription. Personal users can bri
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 062. Windsurf AI IDE

- **URL:** <https://windsurf.com>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary or hosted AI coding assistant. **Owner/domain:** windsurf.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Agentic AI IDE.
- **Research (high-priority):** Landing: https://devin.ai/desktop. Windsurf now Devin Desktop. Windsurf was a proprietary agentic IDE, not an open-source product. On June 2, 2026, Cognition renamed it Devin Desktop and delivered the change through an over-the-air update. The same editor, extensions, keybindings, workflows, and LSPs remain available, with the Agent Command Center 
- **Manual recheck:** Windsurf was renamed Devin Desktop on 2 June 2026. Official download FAQ confirms it is the new name and existing IDE experience continues. Update the entry to 'Devin Desktop (formerly Windsurf)'.
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** High.

#### 063. Trae AI IDE

- **URL:** <https://trae.ai>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary or hosted AI coding assistant. **Owner/domain:** trae.ai.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** AI-powered IDE.
- **Research (paid-hosted-service):** Landing: https://www.trae.ai/. Trae is a proprietary AI coding platform offering an IDE, autocomplete, multi-agent features, and cloud tasks. The third-party software notice identifies included components such as Microsoft Public License software, but it does not license the Trae product itself as open source. The Free plan is $0 with auto mode onl
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 064. Kiro

- **URL:** <https://kiro.dev>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary or hosted AI coding assistant. **Owner/domain:** kiro.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Spec-driven AI IDE.
- **Research (licence-asset-rights):** Kiro is an agentic AI IDE and CLI that turns prompts into executable specifications and supports local, cloud, web, mobile, and Crew workflows. The IDE and CLI are proprietary AWS Content licensed under AWS agreements; the public GitHub repository is an issue and feedback tracker, not the product source. Kiro Crew is separately described as an open
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 065. Augment Code

- **URL:** <https://augmentcode.com>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary or hosted AI coding assistant. **Owner/domain:** augmentcode.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** AI coding assistant for large codebases.
- **Research (high-priority):** Landing: https://www.augmentcode.com/. Augment is a hosted agentic software-development platform for codebases, with Cosmos, Context Engine, CLI, MCP, and native tools. The service and underlying models are proprietary; the Augment CLI has a custom license requiring an active subscription and prohibiting redistribution, modification, and reverse en
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** High.

#### 066. Sourcegraph Cody

- **URL:** <https://sourcegraph.com/cody>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary or hosted AI coding assistant. **Owner/domain:** sourcegraph.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Context-aware AI coding assistant.
- **Research (high-priority):** Landing: https://sourcegraph.com/docs/cody. Sourcegraph Cody was an AI coding assistant available through Sourcegraph Enterprise, IDE integrations, the web app, and related code-host workflows. Sourcegraph ended Cody Free, Pro, and Starter inclusion on July 23, 2025. Sourcegraph announced on November 9, 2026 that all remaining Cody offerings, inclu
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** High.

#### 067. Tabnine

- **URL:** <https://tabnine.com>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary or hosted AI coding assistant. **Owner/domain:** tabnine.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** AI code completion and assistant.
- **Research (high-priority):** Landing: https://www.tricentis.com/products?utm_source=www.tabnine.com&utm_medium=referral&utm_campaign=redirect. Generic Tricentis product catalogue, not a Tabnine download. Tabnine is a proprietary AI coding assistant sold by seat as SaaS or, for Enterprise customers, private installation. Tricentis announced its acquisition of Tabnine on July 30
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** High.

#### 068. Amazon Q Developer

- **URL:** <https://aws.amazon.com/q/developer/>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary or hosted AI coding assistant. **Owner/domain:** aws.amazon.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** AWS AI developer assistant.
- **Research (high-priority):** Amazon Q Developer is AWS’s proprietary coding assistant, offered through IDE plugins, CLI, and AWS interfaces. The Free tier includes 50 agentic requests monthly and Java transformation for 1,000 lines; Pro costs $19 per user monthly and has higher limits, including 4,000 Java-transformation lines. AWS blocked new Free Builder ID and Pro signups f
- **Manual recheck:** AWS says Amazon Q Developer IDE plugin support ends 30 April 2027. Still supported on the 19 December 2026 audit date, but mark as scheduled end-of-support and include migration notice.
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** High.

#### 069. GitHub Copilot Workspace

- **URL:** <https://github.com/features/copilot>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary or hosted AI coding assistant. **Owner/domain:** features/copilot.
- **Batch check:** destination page returned in the 10+7 follow-up batches.
- **Specific finding:** Live GitHub Copilot product page describing agentic coding and a desktop app. Vendor service, pricing/plan and usage terms apply; not an open-source repo or neutral default.
- **Purpose:** AI-powered coding and workspace environment on GitHub.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 070. Replit Agent

- **URL:** <https://replit.com>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary or hosted AI coding assistant. **Owner/domain:** replit.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** In-browser AI app builder and IDE agent.
- **Research (paid-hosted-service):** Replit Agent is a hosted AI app-building and coding platform that can create, deploy, and host projects. Replit Core costs $20 monthly or $18 monthly annually and includes up to 30 hours of Free Mode chat, 60 Free Mode projects, and $20 toward more powerful models. Pro costs $100 monthly or $90 monthly annually and adds commercial-build positioning
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 071. Same.new

- **URL:** <https://same.new>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary design, prototyping, or design-system SaaS. **Owner/domain:** same.new.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** AI UI cloner and web builder.
- **Research (paid-hosted-service):** Same.new is a hosted AI application builder for websites and web applications, using Next.js by default with React, TypeScript or JavaScript, API routes, and integrations for databases, authentication, and payments. The free plan includes 500,000 tokens monthly. Paid plans list $10 for 2 million, $25 for 5 million, $50 for 10 million, and $100 for 
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** medium.

#### 072. Tempo Labs

- **URL:** <https://tempo.new>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary design, prototyping, or design-system SaaS. **Owner/domain:** tempo.new.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Visual React editor with AI.
- **Research (status-redirect-anomaly):** Landing: https://www.tempo.new/. Tempo calls itself a design-with-code canvas. Tempo is a proprietary design-with-code canvas and desktop tool that works with production code, including React and other framework components. Its current pricing lists a free tier with unlimited canvases, designs, MCP tool calls, and assets, plus 500 visual-regression
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 073. Onlook

- **URL:** <https://onlook.com>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary design, prototyping, or design-system SaaS. **Owner/domain:** onlook.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Open-source visual designer for React apps.
- **Research (licence-asset-rights):** Landing: https://www.onlook.com/. Onlook is a desktop, local-first visual editor for working on real code, including React projects, rather than merely a browser page builder. The repository’s core code is Apache License 2.0, with standard notice and attribution conditions; that licence does not automatically cover every repository asset. The deskt
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 074. Plasmic

- **URL:** <https://plasmic.app>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary design, prototyping, or design-system SaaS. **Owner/domain:** plasmic.app.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Visual React page builder.
- **Research (licence-asset-rights):** Landing: https://www.plasmic.app/. Plasmic is a visual builder for React and other web applications, with code integration, hosting, CMS, and third-party deployment options. The open-source repository is split: content outside platform/ is MIT-licensed, while platform/ is AGPLv3, so the claim is materially incomplete without identifying the compone
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 075. Builder.io Visual Copilot

- **URL:** <https://builder.io>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary design, prototyping, or design-system SaaS. **Owner/domain:** builder.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Design-to-code and visual CMS platform.
- **Research (high-priority):** Landing: https://www.builder.io/. Builder.io is a hosted visual-development platform that connects to existing applications and components, supports visual editing and code generation, and provides SDKs, hosting, databases, plugins, and AI agents. The public GitHub repository is MIT-licensed, but that covers the repository’s SDKs, examples, and plu
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** High.

#### 076. Locofy.ai

- **URL:** <https://locofy.ai>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary design, prototyping, or design-system SaaS. **Owner/domain:** locofy.ai.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Figma-to-code converter.
- **Research (misclassification-misdescription):** Landing: https://www.locofy.ai/. Locofy.ai converts designs from Figma and Penpot, and advertises outputs or workflows involving React, React Native, Angular, HTML, Flutter, Next.js, Vue, Gatsby, SwiftUI, and Compose. It provides a plugin, CLI, MCP integration, and URL-import workflow; the evidence does not establish an open-source core or a genera
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 077. Anima App

- **URL:** <https://animaapp.com>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary design, prototyping, or design-system SaaS. **Owner/domain:** animaapp.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Design-to-code platform.
- **Research (licence-asset-rights):** Landing: https://www.animaapp.com/. Anima is a hosted design-to-code service with a web app, Figma plugin, VS Code extension, API, SDK, and workflows for prompts, Figma designs, and website inputs. The evidence does not establish an open-source licence for the hosted product or SDK; the plugin and extension are governed by Anima’s proprietary licen
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 078. Relume

- **URL:** <https://relume.io>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary design, prototyping, or design-system SaaS. **Owner/domain:** relume.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** AI sitemap and wireframe builder.
- **Research (licence-asset-rights):** Landing: https://www.relume.ai/. Relume is a hosted AI website builder for marketing sites that generates briefs, sitemaps, wireframes, style guides, components, and publishable sites; it is not evidenced as an open-source product. Free access is $0 without a card, with limited AI usage, limited projects and pages, a restricted component library, a
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 079. Framer AI

- **URL:** <https://framer.com>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary design, prototyping, or design-system SaaS. **Owner/domain:** framer.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Visual web builder with AI generation.
- **Research (licence-asset-rights):** Landing: https://www.framer.com/. Framer is a hosted visual website builder with AI agents that generate or edit pages, CMS content and SEO work on an editable canvas. No open-source code licence is evidenced; the service is accessed under Framer’s subscription terms. The free plan includes 500 AI credits monthly, a Framer domain, 5 GB bandwidth an
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 080. Webflow AI

- **URL:** <https://webflow.com>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary design, prototyping, or design-system SaaS. **Owner/domain:** webflow.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** No-code web design and CMS platform with AI.
- **Research (paid-hosted-service):** Webflow is a hosted no-code website, CMS and AI platform. No open-source core licence is evidenced; downloadable software is governed by its accompanying licence or, absent one, a limited personal noncommercial licence. The free Starter plan provides a Webflow.io domain, limited CMS, two static pages, 1 GB bandwidth and 50 form submissions; publish
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 081. Dora

- **URL:** <https://dora.run>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary design, prototyping, or design-system SaaS. **Owner/domain:** not confirmed.
- **Page check:** unclear in the first pass; see manual review record where applicable.
- **Purpose:** 3D AI web builder.
- **Research (high-priority):** No live destination confirmed. Live DNS did not resolve; cached marketing site conflicts with shutdown reports. Dora was a hosted no-code builder for AI-assisted 3D and animated websites, not an open-source product; its terms covered the site, APIs, online services and downloadable content. Historical material described a free Starter tier, paid cu
- **Manual recheck:** Official Dora site carries a notice that the service will shut down on 1 May 2026; that date has passed by this review. Old Dora AI pages remain discoverable but do not establish the service is still operating. Treat the former website-builder service as retired.
- **Visible licence/access evidence:** Unknown because the page could not be verified.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Audit fetch returned no usable page content; retry or browser verification is needed.
- **Confidence:** Medium.

#### 082. Motiff

- **URL:** <https://motiff.com>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary design, prototyping, or design-system SaaS. **Owner/domain:** motiff.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** AI UI design tool.
- **Research (high-priority):** Motiff’s product page states that the design service has been discontinued. Its export notice allowed data export only through 31 October 2026. The older AI UI-generator marketing page and former prices are not evidence of current access. Continuing rights to previously exported files are unknown.
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** High.

#### 083. Galileo AI

- **URL:** <https://usegalileo.ai>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary design, prototyping, or design-system SaaS. **Owner/domain:** usegalileo.ai.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** AI UI generation tool.
- **Research (high-priority):** Landing: https://stitch.google.com/. Browser reached Google Stitch, not the independent Galileo AI site. The original Galileo AI was a hosted text-to-UI design tool that generated editable interfaces, not an open-source project. Google acquired it on May 20, 2025 and transitioned the product into Google Stitch; usegalileo.ai redirects to Stitch rat
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** Medium.

#### 084. Uizard Autodesigner

- **URL:** <https://uizard.io>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary design, prototyping, or design-system SaaS. **Owner/domain:** uizard.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** AI UI prototyping and wireframing tool.
- **Research (paid-hosted-service):** Uizard Autodesigner is a hosted, closed-source AI UI design and prototyping service that generates editable multi-screen projects from text, screenshots or wireframes. Its terms grant a limited, non-transferable, non-sublicensable licence for internal business operations; no open-source code licence is evidenced. The free plan includes three AI gen
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 085. Penpot

- **URL:** <https://penpot.app>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary design, prototyping, or design-system SaaS. **Owner/domain:** penpot.app.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Open-source UI design and prototyping tool.
- **Research (licence-asset-rights):** Penpot is an open-source browser design and prototyping platform that supports self-hosting and open standards including SVG, CSS, HTML, and JSON. The repository is licensed MPL 2.0, with notice and licence obligations and no trademark grant. Its self-hosted Professional offering is free, requires Linux, Docker knowledge, and self-management, and i
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 086. Lunacy

- **URL:** <https://icons8.com/lunacy>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary design, prototyping, or design-system SaaS. **Owner/domain:** icons8.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Free graphic and UI design tool.
- **Research (licence-asset-rights):** Lunacy is a proprietary desktop and browser vector design app for interfaces, graphics, and prototypes, with offline desktop use. The software is licensed under Icons8’s personal, non-transferable, non-exclusive EULA, not an open-source licence. Icons8 claims the app is free for personal and commercial use. Free built-in graphics are limited to low
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 087. Magician for Figma

- **URL:** <https://magician.design>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary design, prototyping, or design-system SaaS. **Owner/domain:** magician.design.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** AI design plugin for Figma.
- **Research (high-priority):** The address landed on fcmgo.org, a BETWIN188 gambling and APK-download page, not the Magician Figma plugin. Do not use this URL to acquire the plugin. The plugin’s present access, price and licence are unknown; this observation concerns the supplied domain, not every historical copy.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** High.

#### 088. Automator for Figma

- **URL:** <https://automator.design>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary design, prototyping, or design-system SaaS. **Owner/domain:** not confirmed.
- **Page check:** unclear in the first pass; see manual review record where applicable.
- **Purpose:** Workflow automation plugin for Figma.
- **Research (high-priority):** The address landed on a GoDaddy parked-domain page at /lander. It does not currently distribute the Figma workflow plugin. Current plugin availability, access price and licence are unknown from this address.
- **Manual recheck:** The homepage could not be independently read in this pass. The official Figma Community listing still identifies the Automator plugin and its version history records v122 on 15 Aug 2023; listing metadata says last updated about 3 years ago. A persistent listing does not prove the service is fully operational or maintained. Keep operational status unclear.
- **Visible licence/access evidence:** Unknown because the page could not be verified.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Audit fetch returned no usable page content; retry or browser verification is needed.
- **Confidence:** High.

#### 089. Tokens Studio for Figma

- **URL:** <https://tokens.studio>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary design, prototyping, or design-system SaaS. **Owner/domain:** tokens.studio.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Design token management plugin for Figma.
- **Research (licence-asset-rights):** Tokens Studio for Figma is a design-token plugin whose core repository is MIT-licensed and supports token definition, aliases, JSON storage, and synchronisation with providers such as GitHub. The free plugin and one-project free platform plan are distinct from paid hosted or team features. Paid plans add or unlock authoring features such as themes,
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 090. Style Dictionary

- **URL:** <https://styledictionary.com>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary design, prototyping, or design-system SaaS. **Owner/domain:** styledictionary.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Cross-platform design token build system.
- **Research (licence-asset-rights):** Style Dictionary is an open-source token build system and npm/Node module that exports design tokens to platforms and formats including iOS, Android, CSS, JavaScript, HTML, and Sketch files. The repository and current package evidence identify Apache License 2.0, which permits commercial use, modification, distribution, and sublicensing subject to 
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 091. Specify

- **URL:** <https://specifyapp.com>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary design, prototyping, or design-system SaaS. **Owner/domain:** not confirmed.
- **Page check:** unclear in the first pass; see manual review record where applicable.
- **Purpose:** Design data and token distribution platform.
- **Research (high-priority):** Browser connection/DNS failed; distinguish this from founder sunset notice. Specify was a hosted design-token and asset platform that translated designer-tool data into developer outputs and linked updates to codebases. Its Terms said Specify owned the Solution and granted a user licence; the parser repository is marked “Other,” not a clearly estab
- **Manual recheck:** Specify's official closure announcement, published 25 Oct 2024, says the hosted service would sunset on 15 Nov 2024. The homepage still carries historic marketing material and links to the goodbye announcement; page presence is not evidence that account, API, sync or hosted features remain operational. Treat as sunset/retired.
- **Visible licence/access evidence:** Unknown because the page could not be verified.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Audit fetch returned no usable page content; retry or browser verification is needed.
- **Confidence:** High.

#### 092. Supernova

- **URL:** <https://supernova.io>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary design, prototyping, or design-system SaaS. **Owner/domain:** supernova.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Design system management platform.
- **Research (paid-hosted-service):** Landing: https://www.supernova.io/. Supernova is a proprietary hosted design-system and knowledge-management platform, not open-source software; no public code licence is evidenced. The free Starter plan provides public documentation, 20 pages, three editors, and 1,000 monthly workspace credits. Pro is listed at $199/month with unlimited pages, pri
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 093. Zeroheight

- **URL:** <https://zeroheight.com>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** proprietary design, prototyping, or design-system SaaS. **Owner/domain:** zeroheight.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Design system documentation platform.
- **Research (paid-hosted-service):** zeroheight is a proprietary cloud design-system documentation and management service; the MIT licence evidenced applies only to its public code-examples repository, not the hosted product. Its free plan allows one editor, one styleguide, one token set, connected tools, AI documentation features, and an MCP server limited to 500 calls/month. Starter
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 094. Storybook

- **URL:** <https://storybook.js.org>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** open-source component, documentation, or frontend project. **Owner/domain:** storybook.js.org.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** UI component workshop and isolation environment.
- **Research (licence-asset-rights):** Storybook is an open-source frontend workshop for building, testing, documenting, and reviewing UI components and pages in isolation. The repository and licence file identify the core as MIT, permitting commercial use, modification, and redistribution subject to retaining notices. The product is primarily a self-run tool; no paid hosted tier or acc
- **Visible licence/access evidence:** The page describes the project as open source
- **ForgeKit relevance:** Useful technical reference for Forgekit implementation decisions; it is not itself an integration.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 095. Ladle

- **URL:** <https://ladle.dev>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** open-source component, documentation, or frontend project. **Owner/domain:** ladle.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Fast React component stories tool.
- **Research (licence-asset-rights):** Ladle is an MIT-licensed React component development, testing, and documentation environment distributed through the @ladle/react package. MIT permits commercial use, modification, and redistribution with licence and copyright notices. It runs locally through Vite and supports Component Story Format, controls, themes, accessibility, TypeScript, Flo
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Useful technical reference for Forgekit implementation decisions; it is not itself an integration.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 096. Histoire

- **URL:** <https://histoire.dev>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** open-source component, documentation, or frontend project. **Owner/domain:** histoire.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Interactive component stories for Vue/Svelte.
- **Research (licence-asset-rights):** Histoire is an MIT-licensed interactive component workbench powered by Vite for Vue, React, and Svelte. Its core supports stories, variants, editable props, isolated rendering, visual comparison, source examples, and Vitest-related testing; the evidence describes local tooling and does not establish a paid hosted service or access quota. The reposi
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Useful technical reference for Forgekit implementation decisions; it is not itself an integration.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 097. Chromatic

- **URL:** <https://chromatic.com>
- **Category:** 1. AI Coding Agents, Sandboxes & UI Generators (40). **Type:** open-source component, documentation, or frontend project. **Owner/domain:** chromatic.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Visual regression testing and Storybook hosting.
- **Research (paid-hosted-service):** Landing: https://www.chromatic.com/. Chromatic is a hosted visual testing and Storybook publishing service, not merely a testing library. Its chromatic-cli repository is MIT-licensed, but that does not make the hosted service free or open source. The free plan provides 5,000 billed snapshots monthly, Chrome testing, unlimited projects and users, an
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Useful technical reference for Forgekit implementation decisions; it is not itself an integration.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 098. T3 Stack

- **URL:** <https://create.t3.gg>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** open-source component, documentation, or frontend project. **Owner/domain:** create.t3.gg.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Full-stack Next.js, tRPC, and Tailwind starter.
- **Research (misclassification-misdescription):** Create T3 App is an MIT-licensed CLI scaffolder for generating modular full-stack Next.js applications. Its described stack can include Next.js, tRPC, Tailwind CSS, TypeScript, Prisma or Drizzle, and NextAuth.js, but each piece is optional; it is not an all-inclusive template or framework. The generated application is yours, but the tool provides n
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Useful technical reference for Forgekit implementation decisions; it is not itself an integration.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 099. Vitesse

- **URL:** <https://github.com/antfu-collective/vitesse>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** open-source component, documentation, or frontend project. **Owner/domain:** antfu-collective/vitesse.
- **Batch check:** destination page returned in the 10+7 follow-up batches.
- **Specific finding:** Live MIT Vue 3/Vite starter. Its own README says it was made during the early Vue3/Vite transition, expects slower updates and recommends Nuxt for newer projects. Retain as a Vue example only, not a technology-neutral default. Repository metadata: MIT; pushed 2026-10-06.
- **Purpose:** Opinionated Vite and Vue starter template.
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Useful technical reference for Forgekit implementation decisions; it is not itself an integration.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 100. Astro Themes Directory

- **URL:** <https://astro.build/themes/>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** documentation/knowledge-site framework or hosted documentation service. **Owner/domain:** astro.build.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Directory of Astro site and app starter themes.
- **Research (licence-asset-rights):** Astro Themes is a catalogue containing free and paid Astro themes, rather than one uniformly licensed product. The catalogue lists paid bundles with commercial and client-use permissions, but project limits vary by seller and plan: examples include one, five, ten, or unlimited projects. Paid themes cannot be resold, redistributed, or published as s
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 101. Starlight

- **URL:** <https://starlight.astro.build>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** documentation/knowledge-site framework or hosted documentation service. **Owner/domain:** starlight.astro.build.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Documentation theme built on Astro.
- **Research (licence-asset-rights):** Starlight is a free, MIT-licensed documentation website framework and theme built on Astro. Its documented core includes navigation, search, internationalization, SEO, typography, code highlighting, dark mode, and Markdown, Markdoc, and MDX support. It can be extended with Astro integrations and React, Vue, Svelte, or Solid components. The evidence
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 102. Fumadocs

- **URL:** <https://fumadocs.dev>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** documentation/knowledge-site framework or hosted documentation service. **Owner/domain:** fumadocs.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Documentation UI framework for Next.js.
- **Research (misclassification-misdescription):** Landing: https://www.fumadocs.dev/. Fumadocs is an MIT-licensed React documentation framework that also supports Astro with React, Vite-based frameworks, and multiple content sources. Its core handles search, content adapters, and Markdown extensions; Fumadocs UI supplies the default theme, while the CLI installs or copies UI components for customi
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 103. Nextra

- **URL:** <https://nextra.site>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** documentation/knowledge-site framework or hosted documentation service. **Owner/domain:** nextra.site.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Next.js documentation and blog framework.
- **Research (misclassification-misdescription):** Nextra is an MIT-licensed Next.js and MDX site-generation framework for documentation and blogs. It supports optimized links and images, internationalized page folders, hybrid rendering, Server and Client Components, and ISR. Nextra 4 added App Router support in 2025. The project is maintained primarily by Dimitri Postolov according to its About pa
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 104. Docusaurus

- **URL:** <https://docusaurus.io>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** documentation/knowledge-site framework or hosted documentation service. **Owner/domain:** docusaurus.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Static documentation site generator.
- **Research (licence-asset-rights):** Docusaurus is an open-source static-site generator that builds static HTML from Markdown or MDX and supports React components, documentation, blogs, versioning, localization, and search integrations. Its core repository is MIT-licensed, permitting commercial use, modification, distribution, and sale subject to retaining notices. Docusaurus itself i
- **Visible licence/access evidence:** The page describes the project as open source
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 105. VitePress

- **URL:** <https://vitepress.dev>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** documentation/knowledge-site framework or hosted documentation service. **Owner/domain:** vitepress.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Vite- and Vue-powered static documentation generator.
- **Research (licence-asset-rights):** VitePress is a Vite- and Vue-powered static-site generator that converts Markdown through a theme into deployable static HTML, with Vue customization, client-side navigation, plugins, and documentation features. The core repository is MIT-licensed, allowing commercial use, modification, distribution, and sale subject to preserving notices. It is a 
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 106. Mintlify

- **URL:** <https://mintlify.com>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** documentation/knowledge-site framework or hosted documentation service. **Owner/domain:** mintlify.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Modern developer documentation platform.
- **Research (paid-hosted-service):** Landing: https://www.mintlify.com/. Mintlify is a hosted documentation platform with Git synchronization, web editing, search, authentication, API playgrounds, MCP, and hosting. The vendor lists a perpetual Free plan with hosting, custom domain, five editors, and no AI credits; Starter is $150 monthly annually or $180 monthly, and Pro is $450 month
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 107. Scalar

- **URL:** <https://scalar.com>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** documentation/knowledge-site framework or hosted documentation service. **Owner/domain:** scalar.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** OpenAPI documentation and interactive API client.
- **Research (licence-asset-rights):** Scalar provides an open-source API client and API-reference tooling with OpenAPI support; its hosted product also offers documentation sites, access groups, SDKs, MCP servers, and developer portals. The core repository is MIT-licensed, while hosted features and plans have separate terms. The hosted Free plan is $0 for up to three APIs, one editor, 
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 108. Cmdk

- **URL:** <https://cmdk.paco.me>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** cmdk.paco.me.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Fast, composable command menu component for React.
- **Research (licence-asset-rights):** Landing: https://github.com/dip/cmdk. cmdk is an unstyled, composable React command-menu and accessible-combobox component. It renders and filters items, supports grouping, empty states, a dialog presentation, and customizable composition; the application supplies actions, loading, ranking, and styling. Its source is MIT-licensed, permitting commer
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 109. Kbar

- **URL:** <https://kbar.vercel.app>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** kbar.vercel.app.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Extensible Command+K interface for React.
- **Research (status-redirect-anomaly):** kbar is a React command palette for sites, offering extensible components, animations, keyboard navigation, shortcuts, nested actions, and custom rendering. Its source is MIT-licensed, allowing commercial and closed-source use, modification, and distribution subject to retaining the copyright and licence notice. Evidence records release 1.1.0 on De
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 110. React Hot Toast

- **URL:** <https://react-hot-toast.com>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** react-hot-toast.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Lightweight toast notifications for React.
- **Research (licence-asset-rights):** React Hot Toast is a React notification library distributed under the MIT License. Its repository and package evidence identify version 2.6.1 and peer support for React and React DOM 16 or newer. The project provides a package, Toaster component, toast APIs, promise support, accessibility features, headless hooks, and customizable styling; it is no
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** medium.

#### 111. TanStack Table

- **URL:** <https://tanstack.com/table>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** tanstack.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Headless UI for building data grids and tables.
- **Research (licence-asset-rights):** Landing: https://tanstack.com/table/latest. TanStack Table is a headless, framework-agnostic table and datagrid engine with adapters for multiple JavaScript frameworks. The core is MIT licensed. It supplies state and typed APIs for sorting, filtering, grouping, aggregation, pagination, selection, resizing, and related processing, but it does not pr
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 112. TanStack Form

- **URL:** <https://tanstack.com/form>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** tanstack.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Headless, type-safe form state management.
- **Research (licence-asset-rights):** Landing: https://tanstack.com/form/latest. TanStack Form is an MIT-licensed, headless form-state library for TypeScript and several JavaScript frameworks. It provides typed values, field state, synchronous and asynchronous validation, debouncing, nested fields, derived submit state, and extensible hooks while leaving inputs, markup, and styling to 
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 113. TanStack Virtual

- **URL:** <https://tanstack.com/virtual>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** tanstack.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Headless UI for virtualizing long scrollable lists.
- **Research (status-redirect-anomaly):** Landing: https://tanstack.com/virtual/latest. TanStack Virtual is an MIT-licensed, headless virtualization utility for JavaScript and TypeScript frameworks. It calculates visible ranges, supports vertical, horizontal, grid-like, measured, sticky, and window-scrolling scenarios, and supplies no markup or styles. The repository was active on 2026-12-
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 114. AG Grid

- **URL:** <https://ag-grid.com>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** ag-grid.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Enterprise-grade JavaScript data grid.
- **Research (high-priority):** Landing: https://www.ag-grid.com/. AG Grid is a JavaScript grid offered as a free MIT-licensed Community package and a separately licensed commercial Enterprise package. Community includes core grid features such as sorting, filtering, pagination, editing, custom components, and theming. Enterprise adds features including pivoting, aggregation, int
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** High.

#### 115. Glide Data Grid

- **URL:** <https://grid.glideapps.com>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** grid.glideapps.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Canvas-based high-performance React data grid.
- **Research (licence-asset-rights):** Glide Data Grid is a React canvas-based data-grid package distributed under the MIT License. It supports native scrolling, lazy cell rendering, TypeScript, accessibility, multiple cell types, and the vendor's claimed million-row scale and high update rates. The evidence describes the code package as fully free and usable commercially; it is not evi
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 116. React Hook Form

- **URL:** <https://react-hook-form.com>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** react-hook-form.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Performant React form library with minimal re-renders.
- **Research (licence-asset-rights):** React Hook Form is a React and React Native form-state and validation library distributed from npm. The repository and package are MIT-licensed, allowing commercial use, modification, and redistribution subject to retaining the copyright notice and license. Installation is through npm; evidence describes the package as public and dependency-free. T
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 117. Zod

- **URL:** <https://zod.dev>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** zod.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** TypeScript-first schema declaration and validation.
- **Research (licence-asset-rights):** Zod is a TypeScript-first runtime schema-validation library with static type inference, available for Node.js, browsers, and plain JavaScript. The repository and published package are MIT-licensed, permitting commercial use, modification, and redistribution subject to the license notice. Zod 4 is stable, and version 4.6.7 is evidenced as published 
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 118. AutoAnimate

- **URL:** <https://auto-animate.formkit.com>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** auto-animate.formkit.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Zero-config drop-in animation utility.
- **Research (licence-asset-rights):** AutoAnimate is a JavaScript animation utility for React, Vue, Solid, Svelte, Angular, Marko, Preact, and native JavaScript. The npm package and repository are MIT-licensed, so commercial use and redistribution are permitted subject to preserving the license notice. Installation is via package managers; no hosted runtime, pricing, account, or usage 
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 119. FormKit

- **URL:** <https://formkit.com>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** formkit.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Form building framework for Vue.
- **Research (high-priority):** FormKit is an MIT-licensed form framework whose evidenced open-source core supports native HTML inputs and is usable with Vue and React. FormKit Pro is a separate paid/closed-source product providing advanced inputs such as autocomplete, datepicker, repeater, and drag-and-drop. Pro inputs are free during development but require a project license ke
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** High.

#### 120. React DayPicker

- **URL:** <https://daypicker.dev>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** daypicker.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Customizable date picker component for React.
- **Research (licence-asset-rights):** React DayPicker is a customizable React component for calendars, date pickers, and date inputs. The core is MIT-licensed for commercial use, modification, and redistribution subject to the license notice. It supports single, multiple, range, and custom selections, localization, time zones, and several calendar systems; non-Gregorian calendars requi
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 121. FullCalendar

- **URL:** <https://fullcalendar.io>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** fullcalendar.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Full-sized JavaScript event calendar.
- **Research (high-priority):** FullCalendar Standard is a JavaScript drag-and-drop event calendar whose non-premium plugins and bundle are MIT-licensed, including commercial use, provided copyright headers are preserved. Premium plugins and the scheduler bundle are separate products: commercial users need a paid commercial license, while the evidenced non-commercial license is l
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** High.

#### 122. Swiper.js

- **URL:** <https://swiperjs.com>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** swiperjs.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Modern mobile touch slider library.
- **Research (licence-asset-rights):** Swiper is a JavaScript touch-slider and framework library, not a hosted service. The core package is MIT licensed, allowing commercial use subject to retaining the copyright and permission notice. It supports JavaScript, React, Vue, Web Components and other integrations, but the repository says it focuses on modern platforms and is not compatible w
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 123. Embla Carousel

- **URL:** <https://embla-carousel.com>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** embla-carousel.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Lightweight, dependency-free carousel library.
- **Research (licence-asset-rights):** Landing: https://www.embla-carousel.com/. Embla Carousel is a framework-agnostic, dependency-free JavaScript carousel library with fluid motion and swipe precision. The library is MIT licensed, permitting commercial use subject to including the copyright and permission notice. Its API and plugins provide extensibility, and documentation states that
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 124. Splide.js

- **URL:** <https://splidejs.com>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** splidejs.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Lightweight, accessible slider and carousel library.
- **Research (licence-asset-rights):** Splide is a TypeScript slider and carousel library with no runtime dependencies. The core library is MIT licensed, with documented features including multiple slides, thumbnails, nested sliders, vertical direction and extensions. Premium shader effects are separate sponsor-only material, not part of the freely licensed core: the evidence limits use
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 125. Driver.js

- **URL:** <https://driverjs.com>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** driverjs.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Product tours, onboarding highlights, and focus overlays.
- **Research (licence-asset-rights):** Driver.js is a dependency-free TypeScript/JavaScript library for product tours, highlights, hints and onboarding checklists. The core library is MIT licensed and the vendor states it is free for personal, commercial and client work without attribution; the MIT notice still applies. It supports major browsers, mobile devices and framework integratio
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 126. Shepherd.js

- **URL:** <https://shepherdjs.dev>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** shepherdjs.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Interactive app onboarding tour library.
- **Research (high-priority):** Landing: https://www.shepherdjs.dev/. Shepherd.js is an onboarding and product-tour library whose core is dual licensed under AGPL-3.0 and a commercial license. AGPL use is free for compatible open-source, personal, non-commercial and limited evaluation use, but commercial products, revenue-generating companies, customer-facing applications and com
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** High.

#### 127. Canvas Confetti

- **URL:** <https://github.com/catdad/canvas-confetti>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** catdad/canvas-confetti.
- **Batch check:** destination page returned in the 10+7 follow-up batches.
- **Specific finding:** Live browser confetti utility. GitHub metadata reports ISC licence and last push 25 October 2025. Optional UI embellishment; no core ForgeKit value and avoid encouraging unnecessary animation. Repository metadata: ISC; pushed 2025-10-25.
- **Purpose:** Performant confetti animation on HTML5 canvas.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 128. React Dropzone

- **URL:** <https://react-dropzone.js.org>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** react-dropzone.js.org.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** React hook for HTML5 drag-and-drop file uploads.
- **Research (licence-asset-rights):** React Dropzone is a React hook and component library for HTML5 file drag-and-drop zones; it does not perform server-side uploading itself. The package is MIT licensed, subject to preserving the license notice, and ships ESM, CommonJS and TypeScript types. Current package evidence lists version 20.2.3, published December 14, 2026, with React 18 or l
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 129. FilePond

- **URL:** <https://pqina.nl/filepond/>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** pqina.nl.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Smooth JavaScript file upload UI library.
- **Research (licence-asset-rights):** FilePond is a vanilla JavaScript file-upload library with framework adapters and plugins for sources, uploads, and image processing. The core package is MIT licensed, permitting commercial use, modification, distribution, and sale subject to the licence notice. The library is self-hosted; filepond.com supplies documentation, downloads, examples, an
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 130. Uppy

- **URL:** <https://uppy.io>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** uppy.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Modular open-source file uploader.
- **Research (licence-asset-rights):** Uppy is a modular, open-source browser file uploader under the MIT License. Its core has no paid edition and can connect to a self-hosted server, tus, S3-compatible storage, or Transloadit. Companion is an optional self-hosted server component for remote-provider imports; Transloadit managed uploads and processing are a separate commercial service,
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 131. Dnd Kit

- **URL:** <https://dndkit.com>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** dndkit.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Lightweight, accessible drag-and-drop toolkit for React.
- **Research (licence-asset-rights):** dnd-kit is a modern drag-and-drop toolkit whose repository describes a framework-agnostic core, DOM implementation, and adapters for React, Vue, Svelte, Solid, and TypeScript. The code is MIT licensed, allowing commercial use, modification, distribution, and sale subject to the licence notice. It is a client-side toolkit rather than a hosted produc
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 132. Pragmatic Drag and Drop

- **URL:** <https://atlassian.design/components/pragmatic-drag-and-drop/>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** atlassian.design.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Atlassian's framework-agnostic drag-and-drop engine.
- **Research (licence-asset-rights):** Landing: https://atlassian.design/components/pragmatic-drag-and-drop/about. Atlassian’s Pragmatic Drag and Drop is a low-level, framework-agnostic browser drag-and-drop toolchain usable with React, Svelte, Vue, Angular, and other view layers. The core package is Apache License 2.0, not MIT; commercial use and redistribution are permitted subject to
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 133. React Grid Layout

- **URL:** <https://github.com/react-grid-layout/react-grid-layout>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** react-grid-layout/react-grid-layout.
- **Batch check:** destination page returned in the 10+7 follow-up batches.
- **Specific finding:** Live MIT React-only draggable/resizable grid library with responsive breakpoints; latest repository activity was 17 December 2026. Useful only when a project has a React dashboard use case; not framework-neutral. Repository metadata: MIT; pushed 2026-12-17.
- **Purpose:** Draggable and resizable grid layout for React dashboards.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 134. Gridstack.js

- **URL:** <https://gridstackjs.com>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** gridstackjs.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Interactive drag-and-drop dashboard grid library.
- **Research (licence-asset-rights):** Gridstack.js is a pure TypeScript, dependency-free dashboard layout library with drag, resize, responsive columns, mobile support, and included Angular, React, and Vue wrappers. The code is MIT licensed, permitting commercial use, modification, distribution, and sale subject to the licence notice. It is a self-hosted library, not a hosted dashboard
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 135. Excalidraw

- **URL:** <https://excalidraw.com>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** excalidraw.com.
- **Page check:** accessible in the existing first-pass capture. **Source occurrences:** 2.
- **Purpose:** Hand-drawn style embeddable whiteboard and diagramming tool.
- **Research (licence-asset-rights):** Excalidraw is an open-source, MIT-licensed whiteboard editor and React component for hand-drawn diagrams, with an infinite canvas and local browser storage. The website’s Free plan is a hosted offering with one infinite scene, unlimited collaborators, 10 AI requests daily, and file or PNG/SVG export; cloud saving, folders, access management, PDF/PP
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 136. Tldraw

- **URL:** <https://tldraw.dev>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** tldraw.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Infinite canvas SDK for React.
- **Research (high-priority):** tldraw is an infinite-canvas React SDK and includes self-hostable multiplayer components using @tldraw/sync and Cloudflare Durable Objects. The SDK source and packages use the proprietary tldraw license, not an open-source licence. Development is free, but production requires an active trial, commercial, or non-commercial hobby licence key; commerc
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** High.

#### 137. React Flow

- **URL:** <https://reactflow.dev>
- **Category:** 2. Full-Stack Templates, Boilerplates & Micro-Libraries (40). **Type:** frontend UI, interaction, layout, or visualization library/tool. **Owner/domain:** reactflow.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Library for node-based UIs and interactive flowcharts.
- **Research (licence-asset-rights):** React Flow is a customizable React component library for node-based editors, interactive diagrams, and related UIs. The library is MIT-licensed, including rights to use, modify, distribute, sublicense, and sell it, subject to the MIT notice and disclaimer. React Flow Pro is a separate paid offering for examples, support, prioritized issues, and rel
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 138. Iconify

- **URL:** <https://iconify.design>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** iconify.design.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Unified framework providing 200,000+ open-source icons.
- **Research (misclassification-misdescription):** Iconify provides a framework and public or self-hosted API for loading, searching, and generating SVG or CSS for more than 300,000 icons from over 200 sets. Iconify code is generally MIT-licensed, with some older packages under Apache 2.0 or GPL 2.0, but those licences do not cover the icons. Each icon set has its own licence, attribution rules, co
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 139. Icônes

- **URL:** <https://icones.js.org>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** icones.js.org.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Instant icon explorer powered by Iconify.
- **Research (misclassification-misdescription):** Icônes is an MIT-licensed icon explorer powered by Iconify, with local fuzzy search, previews, SVG downloads, and code-copy features. The MIT licence applies to the explorer code, not automatically to the displayed icon artwork. Collections retain their individual licences, including Apache 2.0, MIT, CC BY 4.0, OFL, Unlicense, and MPL 2.0 examples;
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 140. Remix Icon

- **URL:** <https://remixicon.com>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** remixicon.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Open-source neutral-style system icon library.
- **Research (high-priority):** Remix Icon is a neutral-style system icon library whose icons are free for personal and commercial use. Since January 2026, the maintained library uses Remix Icon License v1.0 rather than Apache 2.0 for new users and subsequent versions; the first tagged release carrying it was v4.9.0 on 27 January 2026. The licence permits modification and product
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** High.

#### 141. Boxicons

- **URL:** <https://boxicons.com>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** boxicons.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Simple vector icons for web apps.
- **Research (misclassification-misdescription):** Boxicons supplies free and Pro icon assets plus MIT-licensed code packages. The free Boxicons v4 scope covers Basic and Filled Regular Normal icons and Brands, with unlimited personal and commercial use and no required credit; the free licence applies across SVG, PNG, fonts, packages, and plugins, subject to licence-preservation and trademark limit
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 142. Feather Icons

- **URL:** <https://feathericons.com>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** feathericons.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Clean, minimal open-source SVG icons.
- **Research (licence-asset-rights):** Feather is a collection of SVG icons and a JavaScript package, with APIs such as feather.icons[name].toSvg(). The repository and icons are licensed MIT. Commercial use, modification, distribution, sublicensing, and sale are permitted, subject to retaining the copyright and licence notice in copies or substantial portions. The evidence does not esta
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 143. Bootstrap Icons

- **URL:** <https://icons.getbootstrap.com>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** icons.getbootstrap.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Official open-source SVG icon library for Bootstrap.
- **Research (licence-asset-rights):** Bootstrap Icons is an open-source SVG icon library with more than 2,078 icons, distributed as individual SVGs, a sprite, web fonts, CSS, Sass, npm, Composer, and a release archive. The code and icon assets are MIT licensed. Commercial use, modification, and distribution are permitted, but copies or substantial portions must retain the copyright and
- **Visible licence/access evidence:** The page describes the project as open source
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 144. Ionicons

- **URL:** <https://ionic.io/ionicons>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** ionic.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Premium open-source icons for web and mobile apps.
- **Research (licence-asset-rights):** Ionicons is an MIT-licensed icon set with about 1,300 icons, SVG files, and a web component for web, iOS, Android, and desktop applications. The repository states that personal and commercial use is allowed; shipped source files must retain the MIT notice, while visible credit is not required. Brand icons remain trademarks of their respective owner
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 145. Octicons

- **URL:** <https://primer.style/foundations/icons>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** primer.style.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** GitHub's official UI icon set.
- **Research (licence-asset-rights):** Landing: https://primer.style/octicons/. Octicons is GitHub’s SVG icon set, with JavaScript, React, and Rails-related libraries and a current package evidence showing version 19.44.0 updated December 17, 2026. The repository and package are MIT licensed, permitting commercial use and modification subject to retaining notices. The evidence does not 
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** medium.

#### 146. Carbon Icons

- **URL:** <https://carbondesignsystem.com/elements/icons/library/>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** carbondesignsystem.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** IBM's Carbon Design System icon library.
- **Research (status-redirect-anomaly):** Landing: https://www.carbondesignsystem.com/building-blocks/foundations/icons/library. Proxy HTTP 502 at new IBM Carbon path; not proof of a dead site. Carbon is IBM’s open-source design system, including React and web components, Sass, tokens, icons, pictograms, and tooling. The Carbon repository and carbon-icons are Apache-2.0 licensed, allowing 
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 147. Fluent UI System Icons

- **URL:** <https://github.com/microsoft/fluentui-system-icons>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** microsoft/fluentui-system-icons.
- **Batch check:** destination page returned in the 10+7 follow-up batches.
- **Specific finding:** Live MIT icon asset collection maintained by Microsoft; repository was updated 18 December 2026. Useful as a discovery source; check individual asset provenance, icon style fit and trademark use before bundling. Repository metadata: MIT; pushed 2026-12-18.
- **Purpose:** Microsoft's open-source system icons.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 148. Material Symbols

- **URL:** <https://fonts.google.com/icons>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** fonts.google.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Google's variable Material Design icon library.
- **Research (licence-asset-rights):** Material Symbols is Google’s icon font collection of more than 2,500 glyphs, with styles and variable axes for fill, weight, grade, and optical size. The symbols are Apache-2.0 licensed and available through Google Fonts, a repository, downloadable font files, and self-hosting. Google states that Google Fonts are free and may be used commercially, 
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 149. Akar Icons

- **URL:** <https://akaricons.com>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** akaricons.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Rounded stroke icon pack.
- **Research (licence-asset-rights):** Akar Icons is a rounded SVG icon library, also distributed as React components through npm. The repository and package identify the core icons as MIT-licensed, permitting commercial use, modification, distribution, sublicensing, and sale, provided the copyright and license notices are retained. Evidence describes roughly 458 icons and supports SVG,
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 150. Circum Icons

- **URL:** <https://circumicons.com>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** circumicons.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Open-source icons following Google Material principles.
- **Research (licence-asset-rights):** Circum Icons is an open-source icon library following Google Material Design principles, with SVG assets and React, Vue, and Svelte integration. The repository identifies the core library as Mozilla Public License 2.0, so redistribution and modification require preserving applicable notices and complying with MPL file-level conditions; trademark ri
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 151. Css.gg

- **URL:** <https://css.gg>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** css.gg.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** 700+ pure CSS, SVG, and Figma UI icons.
- **Research (high-priority):** Css.gg provides CSS, SVG, and Figma icons; the package lists version 2.1.4 and describes more than 700 icons, while related GLYF*APP material claims additional glyphs. Versions before 2.1.2 were MIT, but the license changed at version 2.1.2 and later versions require attribution, preserve CSS.GG and glyf.app branding, and prohibit copying functiona
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** High.

#### 152. Eva Icons

- **URL:** <https://akveo.github.io/eva-icons/>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** akveo.github.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Pack of 480+ open-source UI icons.
- **Research (licence-asset-rights):** Landing: https://akveo.github.io/eva-icons/#/. Eva Icons is a pack of more than 480 UI icons with fill and outline styles, available in SVG, PNG, font, Sketch, and animated formats, with a CDN and desktop downloads described. The icon assets are MIT-licensed, allowing commercial use and modification while requiring the copyright and permission noti
- **Visible licence/access evidence:** The page describes the project as open source
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 153. Forge Icons

- **URL:** <https://forgeicons.vercel.app>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** forgeicons.vercel.app.
- **Page check:** not_found in the first-pass capture.
- **Purpose:** Open-source icon collection.
- **Research (high-priority):** Vercel returned 404 DEPLOYMENT_NOT_FOUND at this deployment. Not evidence that all copies of the art were withdrawn. Forge Icons is presented as a 300-plus SVG collection by TheForgesmith for commercial and non-commercial projects, with optional attribution. The destination observation records a Vercel 404 DEPLOYMENT_NOT_FOUND, so the cited site wa
- **Manual recheck:** The first extraction returned a page titled 'This page doesn’t exist' and marked the deployment not-found. A second independent browser read could not complete, so current deployment status could not be reconfirmed. No canonical upstream repository or replacement was established. Keep the observed not-found snapshot; do not infer permanent project or repository deletion.
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.  /  The requested destinati
- **Confidence:** High.

#### 154. Grommet Icons

- **URL:** <https://icons.grommet.io>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** icons.grommet.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** SVG icons for Grommet and React.
- **Research (licence-asset-rights):** Grommet Icons is an iconography package for Grommet and React, installable through npm and documented with hundreds of customizable SVG-based React icons; one site result lists 636 icons. The repository and package identify the core as Apache-2.0. Redistribution and modification are allowed subject to Apache notice, licence, and attribution require
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 155. Health Icons

- **URL:** <https://healthicons.org>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** healthicons.org.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Public-domain medical and health icons.
- **Research (licence-asset-rights):** Health Icons is an icon asset collection distributed in SVG and PNG formats, with JavaScript, React, Vue, and Svelte packages. The icons and packages are CC0 1.0/public domain, permitting commercial use, modification, redistribution, and no attribution. The website code is separate and MIT-licensed, requiring preservation of its notice when redistr
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 156. IconPark

- **URL:** <https://iconpark.oceanengine.com>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** iconpark.oceanengine.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** ByteDance's customizable multi-theme icon library.
- **Research (status-redirect-anomaly):** Landing: https://iconpark.oceanengine.com/home. IconPark is ByteDance’s open-source icon library and customization tooling, with more than 2,000 icons and React, Vue, and SVG components stated in repository evidence. The repository code is Apache-2.0, requiring license and attribution notices on redistribution; that license does not grant ByteDance
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 157. Jam Icons

- **URL:** <https://jam-icons.com>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** jam-icons.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** 890+ handcrafted SVG icons.
- **Research (status-redirect-anomaly):** Owner says goodbye; collection no longer maintained. Jam Icons was a collection of more than 890 SVG, JavaScript, and font icons, with the v2 package licensed MIT. MIT permits commercial use, but redistributed icon sets must retain the licence notice. The owner’s current destination says the project has not been maintained for several years and is 
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 158. Lineicons

- **URL:** <https://lineicons.com>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** lineicons.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Line-style UI icons for web and mobile.
- **Research (licence-asset-rights):** Lineicons is a line-style icon catalogue with a free Basic selection and a separate Pro library. Repository evidence describes the Basic release as MIT-licensed, commercially usable, and requiring no attribution; the hosted site states the free CDN exposes only a limited subset, while Pro adds the broader catalogue, formats, plugins, packages, and 
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 159. Majesticons

- **URL:** <https://majesticons.com>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** majesticons.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Line and solid UI icon set.
- **Research (licence-asset-rights):** Majesticons provides a free set of 760 MIT-licensed icons in line and solid styles, usable commercially without attribution; redistributing the files requires retaining the MIT licence text. The premium catalogue is a separate paid SVG/Figma product with 11,000+ icons, commercial use, lifetime updates, and per-user licensing. Premium terms prohibit
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 160. MingCute Icons

- **URL:** <https://mingcute.com>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** mingcute.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Carefully designed crisp open-source icons.
- **Research (licence-asset-rights):** Landing: https://www.mingcute.com/. MingCute’s public icon system contains 2,263 icons and 4,526 styled definitions in Core Regular and Core Filled, distributed through multiple framework packages, SVG, fonts, and related formats. The public collection is Apache-2.0, allowing commercial use and modification while requiring applicable notices on red
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 161. Mono Icons

- **URL:** <https://icons.mono.company>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** not confirmed.
- **Page check:** unclear in the first pass; see manual review record where applicable.
- **Purpose:** Simple, consistent open-source UI icons.
- **Research (status-redirect-anomaly):** No live destination confirmed. DNS lookup failed in the live check; cached page does not prove current hosting. Mono Icons is a 177-icon SVG and webfont set, with version 1.3.1 identified in the evidence. The repository license states MIT for the Mono Icon Font and software, requiring the notice in copies; it expressly excludes content created with
- **Manual recheck:** The homepage itself could not be independently read. The public mono-company/mono-icons repository remains discoverable and identifies the icon set as MIT licensed; npm lists mono-icons v1.3.1, MIT, last published about five years ago. The code/package remain available, but the homepage and maintenance state of the npm release are not established.
- **Visible licence/access evidence:** Unknown because the page could not be verified.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** Audit fetch returned no usable page content; retry or browser verification is needed.
- **Confidence:** medium.

#### 162. Myna UI Icons

- **URL:** <https://mynaui.com/icons>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** mynaui.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Clean UI icon pack for Tailwind/React projects.
- **Research (licence-asset-rights):** Myna UI Icons is an open-source icon collection with npm packages for web and React use, SVG copying, Figma, Icon Font, Raycast, sprites, and framework integrations. The repository license is MIT, requiring the notice in copies. The catalogue is described as 2,562 icons by Praveen Juge, with Default and Solid styles. The core icons are free under M
- **Visible licence/access evidence:** The page describes the project as open source
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 163. Octoicons Animated

- **URL:** <https://animatedicons.co>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** animatedicons.co.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Animated UI icons.
- **Research (licence-asset-rights):** AnimatedIcons is a hosted catalogue claiming more than 4,000 animated icons, downloadable as Lottie JSON, SVG, and PNG, with colour and other adjustments. Its stated licence permits personal and commercial use without attribution, but prohibits creating a similar or competing service and redistributing the icons as a standalone or bundled package. 
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 164. Pixelarticons

- **URL:** <https://pixelarticons.com>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** pixelarticons.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Retro pixel-art icon set.
- **Research (licence-asset-rights):** Pixelarticons is a pixel-art SVG set with React components, TypeScript types, and a webfont, drawn on a 24×24 grid in four styles. The free core contains 1,036 icons and is MIT licensed for personal and commercial use without attribution. The complete catalogue is stated as 5,708 icons and requires a one-time Pro licence from €99, with seat limits 
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 165. Radix System Icons

- **URL:** <https://www.radix-ui.com/icons>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** radix-ui.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Crisp 15×15 UI icons by WorkOS/Radix.
- **Research (licence-asset-rights):** Radix Icons is a 15×15 icon set attributed to the WorkOS team, with 342 icons evidenced by the catalogue page. SVG downloads, Figma, npm installation, individual React components, and copying into several framework formats are described. The repository and site state an MIT licence with copyright © 2022–present WorkOS, requiring the MIT notice in c
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 166. Sargam Icons

- **URL:** <https://sargamicons.com>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** sargamicons.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Open-source line and fill UI icons.
- **Research (licence-asset-rights):** Sargam Icons is a collection of more than 1,200 handcrafted SVG icons, including line, duotone, and fill variants, with React, Preact, Vue, Svelte, Solid, Astro, SVG, and CDN delivery evidenced. The repository and package identify version 1.6.7 and an MIT licence requiring the notice in copies. A separate catalogue describes 1,271 icons and paid Pr
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** medium.

#### 167. System UIcons

- **URL:** <https://systemuicons.com>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** systemuicons.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Unencumbered icons designed for product interfaces.
- **Research (licence-asset-rights):** Landing: https://www.systemuicons.com/. System UIcons is an icon collection for products and systems, with icons drawn on a 21×21 grid. The repository LICENSE dedicates the software and icon files to the public domain under The Unlicense, permitting copying, modification, commercial use, sale, and distribution without attribution. The evidence does
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 168. Teenyicons

- **URL:** <https://teenyicons.com>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** teenyicons.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Minimal 1px stroke icons.
- **Research (high-priority):** The supplied domain displays an unrelated Vietnamese 18BET gambling site. An open-source licence for the historical Teenyicons collection is not a licence for anything served by that site. Current access to the original assets through this URL is not verified.
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** High.

#### 169. Unicons

- **URL:** <https://iconscout.com/unicons>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** iconscout.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** IconScout's open-source icon library.
- **Research (licence-asset-rights):** Unicons is an IconScout collection, not simply an unrestricted open-source library. The repository’s Simple License permits digital commercial use and modification, while display, publication, or performance must retain the license terms; attribution is permitted without being required, though encouraged. Files may not be resold, republished as sep
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 170. Vuesax Icons

- **URL:** <https://vuesax.com>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** vuesax.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Icon set bundled with the Vuesax ecosystem.
- **Research (licence-asset-rights):** Vibecoding components/animations site, links to Iconsax separately; not a pack licence. The current Vuesax site is a components, sections, animations, backgrounds, and subscription service, and links to the separate Iconsax icon library; the evidence does not establish that Vuesax itself bundles an icon pack. Vuesax code and media are licensed, not
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 171. Weather Icons

- **URL:** <https://erikflowers.github.io/weather-icons/>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** erikflowers.github.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Weather-themed icon font and SVGs.
- **Research (status-redirect-anomaly):** Weather Icons provides 222 weather-themed font icons and CSS, with OTF and TTF files and API class mappings. Icon artwork is licensed under SIL OFL 1.1, code under MIT, and documentation under CC BY 3.0, so documentation use requires attribution. A repository issue states the project was no longer maintained as of December 11, 2021; current mainten
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 172. Flag Icons

- **URL:** <https://flagicons.lipis.dev>
- **Category:** 3. Open-Source Icon Packs & Micro-Assets (35). **Type:** icon library or icon asset site. **Owner/domain:** flagicons.lipis.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Curated collection of country flag SVGs.
- **Research (licence-asset-rights):** flag-icons is a curated collection of country-flag SVGs with CSS integration, offering 278 flags in 4:3 and 1:1 formats and ISO-based classes. The repository and package identify the project as MIT licensed. MIT permits commercial use, modification, and distribution, but redistributed copies must retain the copyright and permission notice. The evid
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 173. StackBlitz

- **URL:** <https://stackblitz.com>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** browser coding playground or developer challenge site. **Owner/domain:** stackblitz.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Instant browser-based IDE powered by WebContainers.
- **Research (licence-asset-rights):** StackBlitz is a hosted, browser-based IDE; its public core repository is MIT-licensed, but that licence does not cover the hosted service, WebContainer API, SDK, branding, or paid features. The free Personal plan includes public projects, a 1MB upload limit per project, and community support. Pro adds unlimited uploads and localhost/API access. Web
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 174. CodeSandbox

- **URL:** <https://codesandbox.io>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** browser coding playground or developer challenge site. **Owner/domain:** codesandbox.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Cloud dev environment and instant sandboxes.
- **Research (status-redirect-anomaly):** CodeSandbox provides browser sandboxes and VM-based cloud development environments, but its product position changed after joining Together AI. The open-source client is GPLv3 except specified Apache-2.0 packages; this does not make the hosted service or SDK freely licensed. Browser Sandboxes are free, while VM use consumes credits. The Free tier i
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 175. PlayCode

- **URL:** <https://playcode.io>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** browser coding playground or developer challenge site. **Owner/domain:** playcode.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Fast JavaScript/TypeScript sandbox.
- **Research (paid-hosted-service):** PlayCode is a hosted browser coding environment and, currently, an AI website and app builder. The current cloud product is proprietary; the public GPLv3 desktop repository is a deprecated legacy client and does not license the hosted platform. Free access includes static publishing on a PlayCode address with branding and eligibility-based trial AI
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 176. JSFiddle

- **URL:** <https://jsfiddle.net>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** browser coding playground or developer challenge site. **Owner/domain:** jsfiddle.net.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Quick HTML, CSS, and JS playground.
- **Research (paid-hosted-service):** JSFiddle is a hosted, proprietary browser playground for HTML, CSS, JavaScript, React, and Tailwind snippets, with instant execution, saving, forking, sharing, and embedding. No evidence establishes an open-source licence for the core service or a self-hosted edition; related GitHub repositories do not license the platform. The free service is adve
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 177. CSSBattle

- **URL:** <https://cssbattle.dev>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** browser coding playground or developer challenge site. **Owner/domain:** cssbattle.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** CSS code-golf game and practice arena.
- **Research (paid-hosted-service):** CSSBattle is a hosted HTML/CSS code-golf game in which users recreate target images, submit code, and compete through battles and leaderboards. It is free to play, but login is required to submit and receive scores. CSSBattle Plus costs $4.90 monthly or $59 yearly and adds historical targets, editor plugins, advanced statistics, solution search, an
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 178. Frontend Mentor

- **URL:** <https://frontendmentor.io>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** browser coding playground or developer challenge site. **Owner/domain:** frontendmentor.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Real-world UI coding challenges.
- **Research (licence-asset-rights):** Landing: https://www.frontendmentor.io/. Frontend Mentor provides real-world design and product coding challenges, with free and premium libraries. Free members receive one AI code review monthly and free challenge access; Pro adds premium challenges, Figma files, private solutions, custom domains, and broader review limits, with premium access var
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 179. iCodeThis

- **URL:** <https://icodethis.com>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** browser coding playground or developer challenge site. **Owner/domain:** icodethis.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Daily UI coding challenges.
- **Research (status-redirect-anomaly):** iCodeThis is a frontend practice platform with hundreds of coding challenges, an in-browser IDE, project submissions, portfolios, and a community. Evidence describes daily challenges using HTML, CSS, and JavaScript, while React and Vue support was only planned. Pro tiers introduced exclusive larger frontend challenges in April 2023; pricing and fre
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 180. DevChallenges

- **URL:** <https://devchallenges.io>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** browser coding playground or developer challenge site. **Owner/domain:** devchallenges.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Web development and UI practice projects.
- **Research (licence-asset-rights):** DevChallenges is a hosted learning platform offering curated real-life frontend and full-stack projects, an editor, downloadable resources, submissions, demos, and portfolio-building. Its public project-ideas repository is licensed Apache 2.0, but that license does not establish licensing for the hosted site, designs, or other assets. The site desc
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 181. CSS-Tricks Almanac

- **URL:** <https://css-tricks.com/almanac/>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** web development guide, reference, or testing/performance tool. **Owner/domain:** css-tricks.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Reference guide for CSS selectors and properties.
- **Research (licence-asset-rights):** CSS-Tricks Almanac is a hosted reference index covering CSS properties, pseudo-selectors, functions, and related explanations, demos, and links. Free site reading is permitted, but the site’s writing, Almanac entries, images, design, branding, and logos are owned or licensed separately from code. Code examples and demos may be used in personal or c
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Useful technical reference for Forgekit implementation decisions; it is not itself an integration.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 182. Modern CSS Solutions

- **URL:** <https://moderncss.dev>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** web development guide, reference, or testing/performance tool. **Owner/domain:** moderncss.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Guides for solving common layout issues with modern CSS.
- **Research (misclassification-misdescription):** Modern CSS Solutions is a series of in-depth tutorials by Stephanie Eckles addressing practical, cross-transferable solutions to common CSS problems. The related public GitHub repository contains the site’s HTML, JavaScript, Nunjucks, and SCSS, but evidence from another source says it declares no repository license; public visibility therefore does
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Useful technical reference for Forgekit implementation decisions; it is not itself an integration.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 183. SmolCSS

- **URL:** <https://smolcss.dev>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** web development guide, reference, or testing/performance tool. **Owner/domain:** smolcss.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Minimal modern CSS snippets and layouts.
- **Research (licence-asset-rights):** SmolCSS is a collection of minimal modern CSS layout and component snippets, including responsive Grid, Flexbox, centering, and document-style examples. It is presented as free and usable in projects, but the repository has a documented missing LICENSE file, so no specific code licence or commercial/reseller permission is evidenced. The collection 
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Useful technical reference for Forgekit implementation decisions; it is not itself an integration.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 184. 1-Line Layouts

- **URL:** <https://1linelayouts.glitch.me>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** web development guide, reference, or testing/performance tool. **Owner/domain:** 1linelayouts.glitch.me.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Ten modern CSS layout tricks in one line each.
- **Research (high-priority):** Landing: https://1linelayouts.com/. Glitch URL still redirects to the author’s 1-Line Layouts page, not a functioning Glitch host. 1-Line Layouts presents ten modern CSS layout and sizing techniques, with code examples, browser-support notes, and CodePen links. The supplied destination observation says its Glitch link redirects to the author’s page
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Useful technical reference for Forgekit implementation decisions; it is not itself an integration.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** High.

#### 185. Defensive CSS

- **URL:** <https://defensivecss.dev>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** web development guide, reference, or testing/performance tool. **Owner/domain:** defensivecss.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Practical CSS habits for resilient, future-proof UIs.
- **Research (misclassification-misdescription):** Defensive CSS is a website of practical CSS and UI-design guidance, including articles on flexbox wrapping, image distortion, long content, grid, scrolling, mobile hover, and related layout problems. The evidence describes it as an educational site, not a software package, hosted service, API, or catalogue. No code licence, site-content licence, pr
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Useful technical reference for Forgekit implementation decisions; it is not itself an integration.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 186. Every Layout

- **URL:** <https://every-layout.dev>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** web development guide, reference, or testing/performance tool. **Owner/domain:** every-layout.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Algorithmic CSS layout primitives and principles.
- **Research (licence-asset-rights):** Every Layout teaches composable, algorithmic CSS layout primitives and is offered as a paid third edition for $69, with free content also available. The purchase covers licensed content authored by Heydon Pickering and Andy Bell, not an open-source code licence. Its terms prohibit republishing and reselling the content and reserve the right to revo
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Useful technical reference for Forgekit implementation decisions; it is not itself an integration.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 187. Can I Use

- **URL:** <https://caniuse.com>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** web development guide, reference, or testing/performance tool. **Owner/domain:** caniuse.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Browser support tables for web technologies.
- **Research (licence-asset-rights):** Can I Use provides browser-support tables and related search and comparison tools for HTML and CSS features. The site is available free to use without sign-up according to the cited evidence, with advertising and an optional Patreon payment that hides ads rather than unlocking features. The support data is separately available as raw data under CC 
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Useful technical reference for Forgekit implementation decisions; it is not itself an integration.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 188. Baseline Web Status

- **URL:** <https://web.dev/baseline>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** web development guide, reference, or testing/performance tool. **Owner/domain:** web.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Cross-browser availability status for web features.
- **Research (licence-asset-rights):** Baseline Web Platform presents browser-availability and implementation-quality status for web-platform features. The evidence describes webstatus.dev as a dashboard with a documented API and data gathered from public sources, including Browser Compat Data, Web Platform Tests, and Web Features. The webstatus.dev repository and the Baseline status wi
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Useful technical reference for Forgekit implementation decisions; it is not itself an integration.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 189. Responsively App

- **URL:** <https://responsively.app>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** web development guide, reference, or testing/performance tool. **Owner/domain:** responsively.app.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Open-source multi-screen browser for responsive testing.
- **Research (licence-asset-rights):** Responsively App is a modified Electron browser for responsive development, with mirrored interactions, multi-device previews, inspectors, screenshots, hot reload, custom devices, and releases for macOS, Windows, and Linux. The repository is licensed AGPLv3; the website and its artwork remain subject to separate terms, including restrictions on sel
- **Visible licence/access evidence:** The page describes the project as open source
- **ForgeKit relevance:** Useful technical reference for Forgekit implementation decisions; it is not itself an integration.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 190. Polypane

- **URL:** <https://polypane.app>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** web development guide, reference, or testing/performance tool. **Owner/domain:** polypane.app.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Dev browser for responsive design, a11y, and QA.
- **Research (high-priority):** Polypane is a proprietary desktop browser for web development, including responsive previews, accessibility and QA tooling, automation, and hosted features associated with subscriptions. It is not open source and is licensed under paid terms rather than an OSS licence. The full version has a 14-day trial without a credit card; Individual pricing is
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Useful technical reference for Forgekit implementation decisions; it is not itself an integration.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** High.

#### 191. Sizzy

- **URL:** <https://sizzy.co>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** web development guide, reference, or testing/performance tool. **Owner/domain:** sizzy.co.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Browser for developers testing multiple viewports.
- **Research (status-redirect-anomaly):** Sizzy is a paid Chromium-based desktop browser for local website development, showing synchronized Chromium viewport previews, isolated sessions, debugging tools, workspaces, terminals, screenshots and related features. It is not a real-device cloud and does not reproduce Safari/WebKit or Firefox rendering. No code licence is evidenced for the prod
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Useful technical reference for Forgekit implementation decisions; it is not itself an integration.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 192. PageSpeed Insights

- **URL:** <https://pagespeed.web.dev>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** web development guide, reference, or testing/performance tool. **Owner/domain:** pagespeed.web.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Google's Core Web Vitals and performance auditor.
- **Research (misclassification-misdescription):** PageSpeed Insights is a Google web-page analysis service, not merely a Core Web Vitals checker. Its UI and API provide Lighthouse lab analysis plus Chrome UX Report field data, with performance, accessibility, best-practices and SEO suggestions across mobile and desktop. The API can be used without a key, although Google recommends a key for freque
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Useful technical reference for Forgekit implementation decisions; it is not itself an integration.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 193. WebPageTest

- **URL:** <https://webpagetest.org>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** web development guide, reference, or testing/performance tool. **Owner/domain:** not confirmed.
- **Page check:** unclear in the first pass; see manual review record where applicable.
- **Purpose:** Deep web performance waterfall and speed testing.
- **Research (status-redirect-anomaly):** Live TLS certificate had expired; no inference of product discontinuation. WebPageTest is a web-performance testing platform offering browser, device, location and network testing with deep diagnostics, including Core Web Vitals. The public service has a free Starter plan, while paid plans add features such as scheduled tests, alerts, API access, p
- **Manual recheck:** WebPageTest remains a live project. Catchpoint's official update says the new commercial service home is Catchpoint's WebPageTest page and webpagetest.org continues as the open-source/community hub. The current test console is also available at newdev.webpagetest.org and the official catchpoint/WebPageTest repository remains public. Treat the original extraction failure as a cr
- **Visible licence/access evidence:** Unknown because the page could not be verified.
- **ForgeKit relevance:** Useful technical reference for Forgekit implementation decisions; it is not itself an integration.
- **Caution:** Audit fetch returned no usable page content; retry or browser verification is needed.
- **Confidence:** high.

#### 194. Yellow Lab Tools

- **URL:** <https://yellowlab.tools>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** web development guide, reference, or testing/performance tool. **Owner/domain:** yellowlab.tools.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Automated frontend quality and bloat audit.
- **Research (status-redirect-anomaly):** Yellow Lab Tools analyzes a webpage in a headless browser for performance and front-end quality issues across HTML, CSS, JavaScript, images and fonts, with simulated phone, tablet and desktop testing. The core project, CLI, Node package, API and self-hosting option are evidenced as free and GPL-2.0, not permissively licensed. It focuses on page wei
- **Visible licence/access evidence:** The page describes the project as open source
- **ForgeKit relevance:** Useful technical reference for Forgekit implementation decisions; it is not itself an integration.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 195. Bundlephobia

- **URL:** <https://bundlephobia.com>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** web development guide, reference, or testing/performance tool. **Owner/domain:** bundlephobia.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Check the bundle size cost of adding an npm package.
- **Research (licence-asset-rights):** Bundlephobia is an open-source service for estimating the performance cost of adding an npm package, including package size, composition and exports; the repository also describes ES6, CSS and SCSS support. The code is MIT-licensed, allowing commercial use, modification and redistribution subject to the licence notice. The public service is evidenc
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Useful technical reference for Forgekit implementation decisions; it is not itself an integration.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 196. Packagephobia

- **URL:** <https://packagephobia.com>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** web development guide, reference, or testing/performance tool. **Owner/domain:** packagephobia.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Check the disk install size of an npm package.
- **Research (misclassification-misdescription):** Package Phobia reports npm package publish size and install size before installation. Install size includes the package and transitive dependencies, so it is not the same as the published archive or necessarily the final bundled browser payload. It records sizes over time and exposes a JSON API, including versioned queries; unnamed latest-package r
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Useful technical reference for Forgekit implementation decisions; it is not itself an integration.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** medium.

#### 197. npm trends

- **URL:** <https://npmtrends.com>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** web development guide, reference, or testing/performance tool. **Owner/domain:** npmtrends.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Compare npm package download counts over time.
- **Research (status-redirect-anomaly):** Vercel verification checkpoint; not evidence of shutdown. npm trends is a web tool for comparing npm package download counts over time, with bundle-size and GitHub-star information also shown. The current destination presented a Vercel verification checkpoint, so live access was not established. An unofficial monitor reported the site down for eigh
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Useful technical reference for Forgekit implementation decisions; it is not itself an integration.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 198. Best of JS

- **URL:** <https://bestofjs.org>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** web development guide, reference, or testing/performance tool. **Owner/domain:** bestofjs.org.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Curated rankings of trending JS/TS open-source projects.
- **Research (misclassification-misdescription):** Best of JS is a curated catalogue and trend site for open-source web-platform projects, including JavaScript, TypeScript, Node.js, Deno, Bun, HTML, CSS, and related tooling. Its curator selects and tags projects from newsletters, blogs, and reader suggestions, and snapshots GitHub stars daily; rankings therefore indicate attention, not quality, sec
- **Visible licence/access evidence:** The page describes the project as open source
- **ForgeKit relevance:** Useful technical reference for Forgekit implementation decisions; it is not itself an integration.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 199. State of JS

- **URL:** <https://stateofjs.com>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** web development guide, reference, or testing/performance tool. **Owner/domain:** stateofjs.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Annual developer survey on JavaScript ecosystem trends.
- **Research (misclassification-misdescription):** Landing: https://stateofjs.com/en-US. State of JavaScript is Devographics’ annual developer survey about JavaScript ecosystem trends. The 2026 survey ran November 5–December 5, 2026, collected 2,627 responses, and published results December 15, 2026. It is a snapshot of a specific respondent subset, not the entire ecosystem, and focuses on anticipa
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Useful technical reference for Forgekit implementation decisions; it is not itself an integration.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 200. State of CSS

- **URL:** <https://stateofcss.com>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** web development guide, reference, or testing/performance tool. **Owner/domain:** stateofcss.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Annual developer survey on CSS features and adoption.
- **Research (misclassification-misdescription):** Landing: https://stateofcss.com/en-US. State of CSS is Devographics’ annual survey about CSS trends, features, and tools. The 2026 survey ran May 15–June 29, 2026 and reports 4,902 respondents; the results page is evidenced as available. Survey participation was openly accessible and unfiltered, so results are not necessarily representative of all 
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Useful technical reference for Forgekit implementation decisions; it is not itself an integration.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 201. Ray.so

- **URL:** <https://ray.so>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** developer utility, diagramming, or code/image generation tool. **Owner/domain:** ray.so.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Create styled screenshots of code snippets.
- **Research (licence-asset-rights):** Ray.so is Raycast’s web application for turning pasted code into PNG or SVG images, with related icon, prompt, preset, quicklink, and snippet explorers in the repository. The public source repository is MIT-licensed, and a pricing record describes browser access as free forever with commercial use allowed. MIT notice obligations apply to software c
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 202. Carbon

- **URL:** <https://carbon.now.sh>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** developer utility, diagramming, or code/image generation tool. **Owner/domain:** carbon.now.sh.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Create and share code snippet images.
- **Research (paid-hosted-service):** Carbon is a hosted code-image generator and MIT-licensed open-source project for customizable code screenshots, sharing, saved snippets, and GitHub Gist support. The hosted site lists a free tier with PNG/SVG export, visual editing, custom backgrounds, Gist support, up to 1,000 saved snippets, and embeds; API access, saved custom themes or presets,
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 203. Snappify

- **URL:** <https://snappify.com>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** developer utility, diagramming, or code/image generation tool. **Owner/domain:** snappify.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Code explanation slides and visual snippets.
- **Research (paid-hosted-service):** Snappify is a hosted design tool for creating code-focused presentations, interactive slides, and videos. The public integration repository is MIT-licensed, but that does not establish an open-source licence for the hosted product or user-created assets. Pricing lists a $0 Free plan, with three snap-storage items, five synced snaps or folders with 
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 204. Chalk.ist

- **URL:** <https://chalk.ist>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** developer utility, diagramming, or code/image generation tool. **Owner/domain:** chalk.ist.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Code-to-image generator with clean themes.
- **Research (paid-hosted-service):** Chalk.ist is a browser tool that turns pasted source code into styled image visuals. Its repository and code are MIT-licensed, permitting reuse subject to MIT notices, but that licence covers the code rather than the hosted site’s branding or third-party content. The live interface evidences code input and preset saving. The hosted service’s commer
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 205. Mermaid Live Editor

- **URL:** <https://mermaid.live>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** developer utility, diagramming, or code/image generation tool. **Owner/domain:** mermaid.live.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Live preview editor for Mermaid diagrams-as-code.
- **Research (licence-asset-rights):** Landing: https://mermaid.live/edit. Mermaid Live Editor is a live browser editor for Mermaid diagrams, with real-time editing and preview, SVG saving, and shareable viewer or edit links. Its editor repository and published licence are MIT, including permission to use, modify, distribute, and sell copies subject to the notice and warranty terms. Thi
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 206. D2

- **URL:** <https://d2lang.com>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** developer utility, diagramming, or code/image generation tool. **Owner/domain:** d2lang.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Declarative diagramming language for software architecture.
- **Research (status-redirect-anomaly):** D2 is a declarative diagram-scripting language that turns text into diagrams. The core project is open source under MPL 2.0; the licence grants broad use, modification, distribution, and commercial rights, but imposes covered-software notice and licensing obligations and does not grant trademark rights. On September 5, 2026, the project stated that
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 207. Eraser.io

- **URL:** <https://eraser.io>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** developer utility, diagramming, or code/image generation tool. **Owner/domain:** eraser.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Technical documentation and AI diagramming (DiagramGPT).
- **Research (licence-asset-rights):** Landing: https://www.eraser.io/. Eraser is a hosted IT-architecture governance platform offering diagrams, models, reviews, and agents grounded in connected cloud, code, network, CMDB, and documentation sources. Its Free plan is $0 with three files, three AI credits, seven-day history, and unlimited guests; paid plans add higher limits, data source
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 208. Whimsical

- **URL:** <https://whimsical.com>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** developer utility, diagramming, or code/image generation tool. **Owner/domain:** whimsical.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Collaborative flowcharts, wireframes, and mind maps.
- **Research (licence-asset-rights):** Whimsical is a proprietary hosted collaboration service for whiteboards and documents, including flowcharts, wireframes, and mind maps; its code is not published under an open-source licence. The Free plan provides unlimited boards, documents, and guests but limits creation to 50 board objects and 50 document blocks per month and places watermarks 
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 209. Transform.tools

- **URL:** <https://transform.tools>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** developer utility, diagramming, or code/image generation tool. **Owner/domain:** transform.tools.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Polyglot web converter for JSON, SVG, TypeScript, and CSS.
- **Research (misclassification-misdescription):** Transform.tools is a browser-based polyglot converter covering routes such as CSS, JavaScript, TypeScript, JSX, Pug, GraphQL, Go structs, Rust, and OpenAPI schemas. The repository is MIT-licensed and can be self-hosted, with copyright and licence notices retained. Evidence supports hosted browser use without signup, but not every converter, process
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 210. Omatsuri

- **URL:** <https://omatsuri.app>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** developer utility, diagramming, or code/image generation tool. **Owner/domain:** omatsuri.app.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** 12 open-source browser utilities for frontend devs.
- **Research (licence-asset-rights):** Omatsuri is a progressive web application containing 12 frontend-focused browser utilities, including CSS generators, SVG compression, colour tools, and encoding utilities. Its source repository and software are MIT-licensed, permitting commercial use subject to preserving required notices. The project claims browser-side, offline-capable processin
- **Visible licence/access evidence:** The page describes the project as open source
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 211. 10015.io

- **URL:** <https://10015.io>
- **Category:** 4. Interactive Sandboxes, Playgrounds & Dev Utilities (40). **Type:** developer utility, diagramming, or code/image generation tool. **Owner/domain:** 10015.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** All-in-one online developer and design utility toolbox.
- **Research (misclassification-misdescription):** 10015.io is a hosted toolbox rather than an evidenced open-source product. Its site claims more than 570 online tools across text, images, PDFs, social media, and code, while another site snapshot lists 574 tools in 21 categories. Individual tools may have different handling, limits, and terms; some descriptions claim no signup and browser processi
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 212. Unsplash

- **URL:** <https://unsplash.com>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** stock image/media library. **Owner/domain:** unsplash.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** High-resolution free photography.
- **Research (licence-asset-rights):** Landing: verification challenge on unsplash.com. Browser received a security challenge, not a stock-page redirect or evidence of closure. Unsplash provides a hosted image-discovery service and high-definition user-uploaded images. Unsplash’s stated image licence permits free personal, commercial, and editorial use without required attribution, but 
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 213. Pexels

- **URL:** <https://pexels.com>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** stock image/media library. **Owner/domain:** pexels.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Free stock photos and videos.
- **Research (high-priority):** Landing: https://www.pexels.com/. Pexels offers hosted stock photos and videos under its Pexels licence, generally permitting free personal and commercial use without mandatory attribution, while prohibiting uses such as selling unaltered copies, redistribution on competing stock or wallpaper platforms, and implied endorsement. Depicted people, bra
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** High.

#### 214. Pixabay

- **URL:** <https://pixabay.com>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** stock image/media library. **Owner/domain:** pixabay.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Free photos, illustrations, vectors, and videos.
- **Research (licence-asset-rights):** Pixabay hosts photos, illustrations, vectors, videos, audio, GIFs, 3D models, and sound effects under its Content License, generally allowing free commercial and non-commercial use without attribution and permitting modification. Prohibited uses include selling or distributing standalone content and commercial merchandise using recognisable tradema
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 215. Kaboompics

- **URL:** <https://kaboompics.com>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** kaboompics.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Free lifestyle photography with color palettes.
- **Research (licence-asset-rights):** Kaboompics is a free stock-photo site, not an open-source code product. Its June 2025 terms say photos are owned by Karolina Grabowska and Standard-License photos may be used commercially worldwide without required attribution. The license does not grant rights in depicted trademarks, logos, artworks, private buildings, designs, or people; Editoria
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 216. Burst by Shopify

- **URL:** <https://www.shopify.com/stock-photos>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** shopify.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Free commercial stock photos for ecommerce and websites.
- **Research (licence-asset-rights):** Burst by Shopify is a hosted stock-photo library, not an open-source software product. Its photo license permits free commercial and noncommercial use, editing, distribution, and display without required attribution. The material limits are that licensed photos cannot be sold as digital photo files or otherwise offered for sale, cannot be compiled 
- **Manual recheck:** Shopify says Burst is in maintenance mode and is no longer accepting new photo submissions. Existing library/collections remain available, so classify as maintenance-mode rather than shut down.
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 217. Death to Stock

- **URL:** <https://deathtothestockphoto.com>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** deathtothestockphoto.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Curated editorial photography subscription.
- **Research (licence-asset-rights):** Landing: https://www.deathtothestockphoto.com/. Death to Stock is a hosted photography and video membership, not an open-source code product. Free downloads use a Limited Licence; paid Brand and Agency memberships use Standard terms, while selected assets can receive a separately purchased perpetual Extended Licence. Marketing use is covered, but o
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 218. Lummi

- **URL:** <https://lummi.ai>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** lummi.ai.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** AI-generated free stock photography.
- **Research (licence-asset-rights):** Landing: https://www.lummi.ai/. Lummi is a hosted visual library containing human- and AI-powered images, illustrations, and 3D assets; no code licence is evidenced. Its general image licence grants free, perpetual commercial and personal use, editing, copying, and sharing without attribution, but prohibits outright resale, claiming ownership, or b
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 219. Cosmos.so

- **URL:** <https://cosmos.so>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** not confirmed.
- **Page check:** unclear in the first pass; see manual review record where applicable.
- **Purpose:** Visual discovery and curation engine for designers.
- **Research (paid-hosted-service):** Landing: https://www.cosmos.so/. Cosmos.so is a hosted visual-discovery and collection service, not an open-source code product. Core use, including saving elements and collaboration, is free; Premium adds username claiming, early features, individual-image downloads, bulk export, and customizable grids. The service terms dated December 16, 2026 gi
- **Manual recheck:** The original domain redirects to www.cosmos.so, which currently loads and presents visual inspiration search, collections, collaboration and save-from-anywhere features. Classify as live with the www hostname as canonical.
- **Visible licence/access evidence:** Unknown because the page could not be verified.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** Audit fetch returned no usable page content; retry or browser verification is needed.
- **Confidence:** high.

#### 220. Are.na

- **URL:** <https://are.na>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** are.na.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Collaborative creative research channels and moodboards.
- **Research (misclassification-misdescription):** Landing: https://www.are.na/. Are.na is hosted software for saving, organizing, and collaboratively arranging images, text, links, and files into channels; it is not open-source code. Guest access is free, while Premium costs $70 yearly or $7 monthly and Plus costs $150 yearly; paid plans add unlimited blocks or heavier-use features. Its API suppor
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 221. Savee.it

- **URL:** <https://savee.it>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** savee.it.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Visual inspiration and moodboard platform.
- **Research (licence-asset-rights):** Landing: https://savee.com/. Savee is a hosted visual-inspiration platform, formerly savee.it, with accounts, boards, saves, search, collaboration, browser tools, and paid Pro, Portfolio, and Team plans. The service is proprietary; its terms grant only a limited, revocable licence to use the service. Saved images and videos generally belong to thir
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 222. Eagle App Community

- **URL:** <https://en.eagle.cool>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** en.eagle.cool.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Design asset organizer and community resources.
- **Research (licence-asset-rights):** Eagle is proprietary asset-management software for collecting and organizing images, screenshots, video, fonts, and design files, with a separate hosted community for user-posted Eaglepacks, links, and materials. The community does not itself grant commercial rights; original publishers retain material rights, and commercial use requires appropriat
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 223. Designspiration

- **URL:** <https://designspiration.com>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** designspiration.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Visual discovery tool for design inspiration.
- **Research (licence-asset-rights):** Designspiration is a hosted visual-discovery and collection service for images, art, photography, typography, links, notes, screenshots, and browser-extension saves. The service is proprietary and its user licence is limited, non-exclusive, non-transferable, and revocable. Free access includes saving inspiration, collections, and collaboration; the
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 224. Niice

- **URL:** <https://niice.co>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** niice.co.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Collaborative moodboards and design reviews.
- **Research (paid-hosted-service):** Landing: https://niice.com/. Niice is a hosted brand portal and collaborative asset-management service for creative teams, with libraries, boards, guidelines, collaboration, embeds, custom domains, and a customer API for bespoke integrations. It is proprietary; no open-source code licence is evidenced. Pricing is plan-based rather than generally fr
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 225. Milanote

- **URL:** <https://milanote.com>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** milanote.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Visual board tool for organizing creative projects.
- **Research (misclassification-misdescription):** Milanote is proprietary hosted software for organizing creative projects with boards containing notes, images, videos, sketches, links, and other cards. Its terms identify Milanote Pty Ltd and grant users only a limited, non-exclusive, revocable access licence; user content remains the user’s intellectual property, while necessary service use recei
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 226. Mixkit

- **URL:** <https://mixkit.co>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** mixkit.co.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Free stock video clips, music tracks, and sound effects.
- **Research (licence-asset-rights):** Mixkit is a hosted catalogue of videos, music, sound effects, templates, and art, with separate item-type licences rather than one blanket licence. Free-licensed stock video may be used commercially or non-commercially, modified, distributed, performed, and broadcast without required attribution; the licence is non-exclusive, worldwide, sublicensab
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 227. Coverr

- **URL:** <https://coverr.co>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** coverr.co.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Free hero background videos for websites.
- **Research (licence-asset-rights):** Coverr provides stock videos, images and music, with site downloads licensed for personal and commercial projects without required attribution. The 2026 license grants broad worldwide use, but forbids selling or distributing library files on their own. The free API is separate: commercial use is stated as allowed, but Demo apps require a visible “V
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 228. Mazwai

- **URL:** <https://mazwai.com>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** mazwai.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Curated HD stock video clips.
- **Research (high-priority):** Landing: https://www.magnific.com/videos. Lands on Magnific videos, no longer the standalone Mazwai catalogue. Mazwai no longer resolves to an independently observed Mazwai catalogue; the destination lands on Magnific’s video section. Historical Mazwai material used either CC BY 3.0, requiring attribution, or a Mazwai license that allowed commercia
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** High.

#### 229. Videvo

- **URL:** <https://videvo.net>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** videvo.net.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Free stock footage, motion graphics, and audio.
- **Research (high-priority):** Landing: https://www.magnific.com/videos. Lands on Magnific videos, not standalone Videvo. Videvo is no longer evidenced as a standalone destination: videvo.net redirects to Magnific’s video library, and its former Lite, Plus and Pro subscription pages are reported gone as of June 12, 2026. Historical Videvo files used Royalty-Free, Videvo Attribut
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** High.

#### 230. UISounds

- **URL:** <https://uisounds.prototypr.io>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** uisounds.prototypr.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Interface sound effects for web/app interactions.
- **Research (status-redirect-anomaly):** Cloudflare 522 origin timeout. Catalogue availability unresolved; not proven discontinued. UI Sounds is described historically as a reference library of interface sounds from popular apps, including branded sounds from services such as Twitter, Slack, Apple and Skype. The live destination produced a Cloudflare 522 origin timeout, so catalogue acces
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 231. Soundkit

- **URL:** <https://soundkit.io>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** soundkit.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Micro-interaction audio assets.
- **Research (high-priority):** The browser reached an unrelated health advertorial at rightdailynewsfeed.com, not a sound library. The price, availability and permitted commercial use of the historical sound pack cannot be verified at this URL.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** High.

#### 232. Freesound

- **URL:** <https://freesound.org>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** freesound.org.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Collaborative database of Creative Commons audio clips.
- **Research (licence-asset-rights):** Freesound is an active collaborative database; the observed page lists 745,469 free sounds on December 9, 2026. Asset rights are not uniformly open: contributors select CC0, CC BY 4.0 or CC BY-NC 4.0, so commercial use, attribution and redistribution depend on each sound’s licence. The API is separate from asset copyright: non-commercial API use is
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 233. Zapsplat

- **URL:** <https://zapsplat.com>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** zapsplat.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Free sound effects and royalty-free music library.
- **Research (licence-asset-rights):** Landing: https://www.zapsplat.com/. ZapSplat provides sound effects and music, including the vendor-claimed catalogue sizes. Copyright remains with ZapSplat or contributors; the downloads are licensed rather than public domain. Basic users may use files in unlimited personal, commercial, and broadcast projects worldwide and perpetually, but receive
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 234. Poly Haven

- **URL:** <https://polyhaven.com>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** polyhaven.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Free HDRIs, PBR textures, and 3D models.
- **Research (licence-asset-rights):** Poly Haven provides HDRIs, textures, and 3D models. The assets are released under CC0, permitting commercial use, modification, redistribution, and inclusion in products without attribution; users may not claim authorship or relicense them. The live API is separate: its code is AGPL, API access is vendor-stated free for commercial use, and applicat
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 235. AmbientCG

- **URL:** <https://ambientcg.com>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** ambientcg.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Public-domain PBR materials and textures.
- **Research (licence-asset-rights):** ambientCG provides materials, textures, HDRIs, models, and other asset types. Its downloadable assets and preview renders are stated to be CC0, allowing commercial copying, modification, distribution, and inclusion of raw files without attribution. The site also offers Patreon benefits such as early access or exclusive files; those benefits are not
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 236. 3DTextures.me

- **URL:** <https://3dtextures.me>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** 3dtextures.me.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Free seamless PBR textures for 3D scenes.
- **Research (licence-asset-rights):** 3DTextures.me offers seamless PBR materials for common 3D tools. The site’s license page states that its textures are CC0, including commercial use, redistribution, and no required credit; it says users must not claim authorship. Free textures are downloaded individually. Patreon extras include 4K versions, Substance Designer files, and a material-
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 237. Transparent Textures

- **URL:** <https://transparenttextures.com>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** transparenttextures.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Subtle transparent CSS background patterns.
- **Research (status-redirect-anomaly):** Transparent Textures is a functioning pattern-and-CSS generator offering selectable colors, patterns, downloads, and CSS. The creator states that the patterns are CC BY 3.0, so free use requires attribution; the site’s own current attribution wording and commercial/reseller terms are not evidenced. The creator also said on 11 September 2024 that th
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 238. Subtle Patterns (Toptal)

- **URL:** <https://www.toptal.com/designers/subtlepatterns/>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** toptal.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Repeatable subtle background patterns.
- **Research (licence-asset-rights):** Subtle Patterns, operated by Toptal, offers repeatable downloadable patterns and states that accepted entries are free under unspecified Creative Commons licensing. Its submission page does not identify a Creative Commons version or clearly state commercial, reseller, or attribution terms. A maintained third-party mirror identifies the pattern file
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 239. Grainy Gradients Playground

- **URL:** <https://css-tricks.com/grainy-gradients/>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** css-tricks.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** SVG noise and grainy CSS gradient guide/playground.
- **Research (licence-asset-rights):** The product is a CSS-Tricks article and an associated Grainy Gradient playground, using SVG filters and CSS gradients to create grainy effects. The article’s code examples are covered by the CSS-Tricks License, which permits personal and commercial project use without attribution. The article text, illustrations, and other site content remain copyr
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 240. Noise & Texture Generator

- **URL:** <https://noisetexturegenerator.com>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** noisetexturegenerator.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Generate custom PNG noise textures for UI backgrounds.
- **Research (misclassification-misdescription):** The product is a browser-based noise-texture generator that creates downloadable PNG patterns. The evidenced generator supports transparent noise, background color, and custom dimensions, with a recommendation of up to 200×200 pixels. A separate newer guide describes a different generator with 13 noise types, tiling, polar warp, color ramps, and 25
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 241. Cool Backgrounds

- **URL:** <https://coolbackgrounds.io>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** coolbackgrounds.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Generator for geometric, particle, and gradient backgrounds.
- **Research (licence-asset-rights):** Cool Backgrounds is a collection of web tools for generating or finding backgrounds, including dynamic-particle and other background tools. The supplied evidence does not establish a current code licence, image licence, commercial-use permission, attribution rule, or export limits for the site. An independent 2026 review specifically says explicit 
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 242. BGJar

- **URL:** <https://bgjar.com>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** bgjar.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Free customizable SVG background generator.
- **Research (licence-asset-rights):** BGJar is a customizable SVG background generator for websites, blogs, and apps. Its free plan permits personal and commercial use under CC BY 4.0 and requires attribution; Basic costs $5.99 lifetime for one project, while Pro costs $35.99 lifetime with unlimited projects and no attribution. Downloaded items may not be directly resold or provided as
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 243. SVGBackgrounds.com

- **URL:** <https://svgbackgrounds.com>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** svgbackgrounds.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Customizable repeating SVG background patterns.
- **Research (licence-asset-rights):** SVGBackgrounds.com provides customizable SVG and CSS backgrounds, icons, and related graphics. Free graphics may be used in personal and commercial projects but require attribution and may not be used in competing products or redistributed. Paid subscriptions provide premium graphics and no-attribution use, with plans evidenced at $10/month annual 
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 244. Trianglify.io

- **URL:** <https://trianglify.io>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** trianglify.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Low-poly geometric triangle pattern generator.
- **Research (high-priority):** Trianglify.io is a low-poly triangle-pattern generator, while Trianglify is the underlying JavaScript library. The library is GPLv3, so projects distributing or including it must use a compatible open-source licence unless a commercial licence is purchased. Generated image files are stated to belong to the user when the library is not distributed w
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** High.

#### 245. Particles.js

- **URL:** <https://vincentgarreau.com/particles.js/>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** vincentgarreau.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Lightweight JavaScript library for interactive particle backgrounds.
- **Research (licence-asset-rights):** Particles.js is a JavaScript particle-background library, version 2.0.0. Its code is MIT-licensed, allowing commercial use, modification, distribution, and closed-source integration, provided copyright and permission notices are retained. The evidence supports downloadable or self-hosted use and configuration with local image assets. No specific pa
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 246. tsParticles

- **URL:** <https://particles.js.org>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** media, texture, background, sound, or 3D asset library. **Owner/domain:** particles.js.org.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Modern TypeScript particle, confetti, and firework engine.
- **Research (licence-asset-rights):** tsParticles is a TypeScript particle engine with framework wrappers and separate packages for particles, confetti, fireworks, ribbons, presets, and bundles. The core project and engine are MIT-licensed, including commercial use subject to preserving notices. The evidence identifies the engine as the core dependency and documents slim, basic, all, a
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 247. Brandfetch

- **URL:** <https://brandfetch.com>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** brand, avatar, logo, or mock-data resource. **Owner/domain:** brandfetch.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Fetch official brand logos, colors, and fonts.
- **Research (licence-asset-rights):** Brandfetch is a commercial brand-data service covering logos, colors, fonts, and related brand records through a website, database services, plugins, and APIs. Its free plan claims 100 Brand API fetches, 1 million Logo API renders monthly, and 500,000 Brand Search API searches monthly; paid plans add larger quotas and paid overage. Logo API images 
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 248. Logosearch

- **URL:** <https://logosear.ch>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** brand, avatar, logo, or mock-data resource. **Owner/domain:** logosear.ch.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Search engine for company and brand logos.
- **Research (licence-asset-rights):** LogoSear.ch is a search engine indexing SVG logos and linking results to source repositories. The website source is AGPLv3, but the indexed logo files retain their separate source licenses and are not automatically reusable. Its FAQ requires checking each source for attribution and usage restrictions and prohibits hot-linking. Evidence describes ro
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 249. Seeklogo

- **URL:** <https://seeklogo.com>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** brand, avatar, logo, or mock-data resource. **Owner/domain:** seeklogo.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Vector logo and brand mark database.
- **Research (licence-asset-rights):** Seeklogo is a searchable catalogue offering PNG, SVG, AI, EPS, and CDR brand logos, logo templates, and related images. The site claims more than 700,000 listings and free downloads, while evidence also reports account limits, premium or paid options, and mixed third-party or Shutterstock content. Download access does not establish copyright or tra
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 250. VectorLogoZone

- **URL:** <https://vectorlogo.zone>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** brand, avatar, logo, or mock-data resource. **Owner/domain:** vectorlogo.zone.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Clean, consistently sized SVG tech logos.
- **Research (licence-asset-rights):** VectorLogoZone provides consistently sized, padded SVG brand logos and permits hotlinking or self-hosting according to its site. The website code is AGPLv3, but the logos generally remain property of their original owners; the site explicitly says use is at the user's risk. Its APIs are described as intended for light, non-commercial use with no up
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 251. Clearbit Logo API

- **URL:** <https://clearbit.com/logo>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** brand, avatar, logo, or mock-data resource. **Owner/domain:** clearbit.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Programmatic API for retrieving company logos by domain.
- **Research (high-priority):** The owner says the Clearbit Logo API is no longer available; the published discontinuation date was 1 December 2025. The surviving information page is not a working free logo endpoint. Historical access to a logo image was not permission to use the underlying trademark.
- **Manual recheck:** Clearbit's public Logo API was sunset in December 2025; the current page says it is no longer available for new users and the official changelog says the public logo.clearbit.com URL is no longer available after 8 December 2025. Mark the public API as retired; do not build against it.
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** High.

#### 252. DiceBear

- **URL:** <https://dicebear.com>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** brand, avatar, logo, or mock-data resource. **Owner/domain:** dicebear.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Open-source deterministic SVG avatar library.
- **Research (licence-asset-rights):** DiceBear is an open-source avatar generator with JavaScript, PHP, Python, Rust, Go, Dart, and C# libraries, a CLI, and a hosted HTTP API. DiceBear code and self-hosted API are MIT licensed and suitable for commercial use, while the hosted API is free only for non-commercial use. Avatar styles are separate assets: licenses vary by style, including C
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 253. Boring Avatars

- **URL:** <https://boringavatars.com>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** brand, avatar, logo, or mock-data resource. **Owner/domain:** boringavatars.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Tiny React library for custom SVG placeholder avatars.
- **Research (licence-asset-rights):** Boring Avatars is a React library that generates customizable SVG avatars from names or other strings. The library is MIT licensed, including commercial use, subject to retaining the copyright and permission notice. Its separate hosted API is subscription-based, domain-restricted through CORS, and offers Basic service up to 100,000 monthly requests
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 254. UI Faces

- **URL:** <https://uifaces.co>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** brand, avatar, logo, or mock-data resource. **Owner/domain:** uifaces.co.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Placeholder user avatars for mockups and prototypes.
- **Research (licence-asset-rights):** UI Faces provides AI-generated avatar images and a free website collection aimed at mockups and prototypes. Free images may be used for design and prototyping, including commercial client work, but may not be deployed in live public-facing applications. Paid collections grant a non-exclusive, non-transferable, perpetual commercial license for live 
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 255. Pravatar

- **URL:** <https://pravatar.cc>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** brand, avatar, logo, or mock-data resource. **Owner/domain:** pravatar.cc.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Fast placeholder avatar image URLs.
- **Research (licence-asset-rights):** Pravatar is a hosted image URL service serving a curated set of real human-face photographs, not generated avatars. Its site labels the images CC0, and the API requires no key; random, fixed-image, and stable-seed URLs are documented, with a maximum size of 1,000 pixels. Evidence identifies a pool of 70 photos and no filtering by gender, age, or re
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

#### 256. Mockaroo

- **URL:** <https://mockaroo.com>
- **Category:** 5. Stock Media, Textures, Sound Effects & Brand Assets (45). **Type:** brand, avatar, logo, or mock-data resource. **Owner/domain:** mockaroo.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Realistic mock JSON, CSV, and SQL test data generator.
- **Research (misclassification-misdescription):** Mockaroo is a hosted test-data generator producing JSON, CSV, SQL, and Excel, with browser generation up to 1,000 rows per file on its free plan. Free access includes all features but only 200 API requests per day; paid plans raise file and API limits, while Enterprise is deployable privately and supports unlimited data and users under a separate l
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit design/asset source; item-level licensing and attribution must be checked before shipping.
- **Caution:** A site landing page does not establish rights for every individual asset; verify item-level licence and attribution terms.
- **Confidence:** high.

### 50 Local AI, Motion, Accessibility, Quality & Architecture Resources (50 unique URLs)

#### 257. Transformers.js

- **URL:** <https://huggingface.co/docs/transformers.js>
- **Category:** 1. Local AI, WebGPU & Browser-Based ML (10). **Type:** AI runtime, graphics, animation, or creative coding library/service. **Owner/domain:** huggingface.co.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Run state-of-the-art machine learning models directly in the browser with no server required.
- **Research (licence-asset-rights):** Transformers.js is an Apache-2.0 JavaScript library, distributed through its repository and npm package. Its documented product runs supported pretrained models in browsers using ONNX Runtime, without requiring a server, and covers text, vision, audio, and multimodal tasks. The Apache licence applies to the library, not automatically to downloaded 
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 258. ONNX Runtime Web

- **URL:** <https://onnxruntime.ai/docs/tutorials/web/>
- **Category:** 1. Local AI, WebGPU & Browser-Based ML (10). **Type:** AI runtime, graphics, animation, or creative coding library/service. **Owner/domain:** onnxruntime.ai.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Execute ONNX AI models client-side using WebGPU and WebAssembly acceleration.
- **Research (licence-asset-rights):** ONNX Runtime Web is a Microsoft JavaScript library for running ONNX models in browsers and Node.js. The runtime is MIT-licensed, including broad rights to use, modify, distribute, and sell it subject to notice and warranty terms. It supports WebAssembly and WebGL, and the evidence describes CPU and GPU execution; WebGPU is not specifically establis
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 259. WebLLM

- **URL:** <https://webllm.mlc.ai/>
- **Category:** 1. Local AI, WebGPU & Browser-Based ML (10). **Type:** AI runtime, graphics, animation, or creative coding library/service. **Owner/domain:** webllm.mlc.ai.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** High-performance in-browser LLM inference engine powered by WebGPU.
- **Research (licence-asset-rights):** WebLLM is an Apache-2.0 npm package and browser inference engine using WebGPU to run open-source language models locally, with an OpenAI-compatible API. It is available through package managers and CDN delivery. Apache-2.0 covers the WebLLM software, not necessarily the bundled or downloaded model weights; the evidence identifies model ecosystems b
- **Visible licence/access evidence:** The page describes the project as open source
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 260. Ollama

- **URL:** <https://ollama.com/>
- **Category:** 1. Local AI, WebGPU & Browser-Based ML (10). **Type:** AI runtime, graphics, animation, or creative coding library/service. **Owner/domain:** ollama.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Run and manage open-weight LLMs locally on macOS, Linux, and Windows.
- **Research (paid-hosted-service):** Ollama is an MIT-licensed local model runner with installation paths for macOS, Windows, Linux, and Docker. Its local plan is stated as $0 with no subscription or service fees and three concurrent requests. Ollama also offers cloud models priced per token and paid plans with usage credits, larger models, concurrency, and team administration; those 
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 261. LM Studio

- **URL:** <https://lmstudio.ai/>
- **Category:** 1. Local AI, WebGPU & Browser-Based ML (10). **Type:** AI runtime, graphics, animation, or creative coding library/service. **Owner/domain:** lmstudio.ai.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Desktop app to discover, download, and serve local LLMs with an OpenAI-compatible API.
- **Research (licence-asset-rights):** LM Studio is a proprietary desktop application for discovering, downloading, and running local LLMs, with local engines including llama.cpp and MLX. The free plan includes local models, offline transcription, limited web search, and LM Link for up to five devices; Bionic+ and Pro add US-hosted inference, web features, higher limits, and other paid 
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 262. llama.cpp

- **URL:** <https://github.com/ggml-org/llama.cpp>
- **Category:** 1. Local AI, WebGPU & Browser-Based ML (10). **Type:** AI runtime, graphics, animation, or creative coding library/service. **Owner/domain:** ggml-org/llama.cpp.
- **Batch check:** destination page returned in the 10+7 follow-up batches.
- **Specific finding:** Live MIT local inference library/runtime with wide hardware support; actively updated 19 December 2026. Useful for optional local/private inference architecture guidance; model licences, hardware, quantization and operational cost remain separate decisions. Repository metadata: MIT; pushed 2026-12-19.
- **Purpose:** Lightweight C/C++ inference engine for running quantized LLMs locally.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 263. Wllama

- **URL:** <https://github.com/ngxson/wllama>
- **Category:** 1. Local AI, WebGPU & Browser-Based ML (10). **Type:** AI runtime, graphics, animation, or creative coding library/service. **Owner/domain:** ngxson/wllama.
- **Batch check:** destination page returned in the 10+7 follow-up batches.
- **Specific finding:** Live MIT WebAssembly binding for llama.cpp enabling in-browser LLM inference; active V4 release guidance surfaced during fetch. Useful as an optional browser-local AI example; bundle size, WebGPU/WASM support, device memory, model rights and performance need testing. Repository metadata: MIT; pushed 2026-12-18.
- **Purpose:** WebAssembly binding for `llama.cpp` enabling in-browser LLM execution.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 264. MediaPipe (Google AI Edge)

- **URL:** <https://ai.google.dev/edge/mediapipe/solutions/guide>
- **Category:** 1. Local AI, WebGPU & Browser-Based ML (10). **Type:** AI runtime, graphics, animation, or creative coding library/service. **Owner/domain:** ai.google.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** On-device vision, audio, and text ML pipelines for web and mobile.
- **Research (licence-asset-rights):** MediaPipe Tasks, part of Google AI Edge, is an Apache-2.0 SDK for on-device vision, text, audio, retrieval, and decision models across web, Android, iOS, macOS, Python, and Flutter, with CPU and GPU acceleration. The SDK has no inference bill, but some models have separate terms, explicitly including Gemma. Google’s documentation says inputs are pr
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 265. TensorFlow.js

- **URL:** <https://www.tensorflow.org/js>
- **Category:** 1. Local AI, WebGPU & Browser-Based ML (10). **Type:** AI runtime, graphics, animation, or creative coding library/service. **Owner/domain:** tensorflow.org.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Train and deploy ML models directly in JavaScript and the browser.
- **Research (licence-asset-rights):** TensorFlow.js is an open-source JavaScript library for training, running, converting, and retraining machine-learning models in browsers or Node.js, with WebGL acceleration and official pre-trained models. The repository is Apache-2.0, permitting commercial use, modification, and redistribution subject to licence and notice obligations. The evidenc
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 266. Model Context Protocol (MCP)

- **URL:** <https://modelcontextprotocol.io/>
- **Category:** 1. Local AI, WebGPU & Browser-Based ML (10). **Type:** AI runtime, graphics, animation, or creative coding library/service. **Owner/domain:** modelcontextprotocol.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Open standard for connecting AI agents to local tools, databases, and repositories.
- **Research (licence-asset-rights):** MCP is an open protocol and project for connecting AI hosts to external data sources, tools, and workflows through clients and servers, including local STDIO and remote HTTP transports. It is not a runtime, model, hosted service, or guarantee that a particular host supports every server. Licensing is transitional: new code and specifications are Ap
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 267. GSAP (GreenSock)

- **URL:** <https://gsap.com/>
- **Category:** 2. Animation, Creative Coding & Interactive Web (10). **Type:** AI runtime, graphics, animation, or creative coding library/service. **Owner/domain:** gsap.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Industry-standard JavaScript animation library for high-performance UI motion and scroll timelines.
- **Research (licence-asset-rights):** GSAP is a JavaScript animation library covering browser animation and plugins such as ScrollTrigger, SplitText, and MorphSVG. Webflow acquired GreenSock in fall 2024 and announced on 2025-04-29 that the entire toolset, including former Club plugins, became free for commercial use. It is not evidenced as OSI-open-source: the standard no-charge licen
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 268. Motion (formerly Framer Motion)

- **URL:** <https://motion.dev/>
- **Category:** 2. Animation, Creative Coding & Interactive Web (10). **Type:** AI runtime, graphics, animation, or creative coding library/service. **Owner/domain:** motion.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Production-ready animation library for React, JavaScript, and Vue.
- **Research (licence-asset-rights):** Motion, formerly Framer Motion, provides free JavaScript, React, and Vue animation packages for layout, scroll, gestures, timelines, and related effects. The core motion, motion/react, and motion-v packages are MIT-licensed and free; the separate Motion+ toolkit is paid, with Personal and Business licences. The 2026-11-24 changelog states that the 
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 269. Three.js

- **URL:** <https://threejs.org/>
- **Category:** 2. Animation, Creative Coding & Interactive Web (10). **Type:** AI runtime, graphics, animation, or creative coding library/service. **Owner/domain:** threejs.org.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Core JavaScript 3D library for WebGL/WebGPU graphics and interactive scenes.
- **Research (licence-asset-rights):** Three.js is a general-purpose, lightweight, cross-browser JavaScript 3D library. Current builds include WebGL and WebGPU renderers, while SVG and CSS3D renderers are available as addons. The core repository and npm package are MIT-licensed, allowing commercial use, modification, and redistribution with the required notice and disclaimer. The eviden
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 270. TresJS

- **URL:** <https://tresjs.org/>
- **Category:** 2. Animation, Creative Coding & Interactive Web (10). **Type:** AI runtime, graphics, animation, or creative coding library/service. **Owner/domain:** tresjs.org.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Declarative Three.js component library built for Vue ecosystems.
- **Research (licence-asset-rights):** TresJS is an open-source Vue 3 custom renderer and declarative component layer for Three.js. It lets developers represent Three.js objects with Vue components and composables, and the core package is distributed under the MIT licence. Using TresJS still requires Vue and Three.js; the evidence does not establish that every addon, showcase asset, exa
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 271. Threlte

- **URL:** <https://threlte.xyz/>
- **Category:** 2. Animation, Creative Coding & Interactive Web (10). **Type:** AI runtime, graphics, animation, or creative coding library/service. **Owner/domain:** threlte.xyz.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Three.js renderer and component framework designed for Svelte.
- **Research (licence-asset-rights):** Threlte is a Svelte 3D framework whose core provides a declarative, type-safe binding to Three.js. The repository and @threlte/core are MIT-licensed, permitting commercial use, modification, distribution, and sale subject to retaining notices and the licence. Integrations include Rapier physics, Theatre.js animation, GLTF tooling, and extras; their
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 272. Theatre.js

- **URL:** <https://www.theatrejs.com/>
- **Category:** 2. Animation, Creative Coding & Interactive Web (10). **Type:** AI runtime, graphics, animation, or creative coding library/service. **Owner/domain:** theatrejs.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Visual motion design editor and keyframe sequencer for the web.
- **Research (licence-asset-rights):** Theatre.js is an animation library with a visual motion-design editor that can be used programmatically or visually. @theatre/core is Apache-2.0 licensed and is the production runtime. @theatre/studio, the development editor, is AGPL-3.0; the project documentation says final bundles should include only core, so the AGPL studio is a material licence
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 273. Lenis

- **URL:** <https://lenis.darkroom.engineering/>
- **Category:** 2. Animation, Creative Coding & Interactive Web (10). **Type:** AI runtime, graphics, animation, or creative coding library/service. **Owner/domain:** lenis.darkroom.engineering.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Smooth scroll library engineered for modern editorial and interactive sites.
- **Research (licence-asset-rights):** Lenis is a lightweight JavaScript smooth-scroll library for modern browsers, including WebGL synchronisation, parallax, and related effects. The library is MIT-licensed, allowing commercial use, modification, distribution, and sale subject to preserving the licence notice. It is presented as free and open source; no hosted service, account, API key
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 274. LottieFiles

- **URL:** <https://lottiefiles.com/>
- **Category:** 2. Animation, Creative Coding & Interactive Web (10). **Type:** AI runtime, graphics, animation, or creative coding library/service. **Owner/domain:** lottiefiles.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Lightweight JSON/dotLottie vector animations for web and mobile interfaces.
- **Research (licence-asset-rights):** LottieFiles provides downloadable animation files and services, including Lottie and dotLottie-related content, but individual asset rights differ. Free public animations use the Lottie Simple License: commercial use, modification, and redistribution are allowed, but derivatives and redistributed files must retain the same terms and cannot be DRM-r
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 275. Rive

- **URL:** <https://rive.app/>
- **Category:** 2. Animation, Creative Coding & Interactive Web (10). **Type:** AI runtime, graphics, animation, or creative coding library/service. **Owner/domain:** rive.app.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Interactive state-machine animation tool with tiny, real-time web runtimes.
- **Research (licence-asset-rights):** Rive is an interactive animation engine and editor with state machines, scripting, data binding, and production .riv exports for web, mobile, games, and other runtimes. Its runtimes are MIT-licensed with no runtime fees, royalties, or revenue share. The free editor plan permits shipping but adds a Rive splash screen and limits publishing or pushing
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 276. p5.js

- **URL:** <https://p5js.org/>
- **Category:** 2. Animation, Creative Coding & Interactive Web (10). **Type:** AI runtime, graphics, animation, or creative coding library/service. **Owner/domain:** p5js.org.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Creative coding JavaScript library for generative art, audio-visuals, and sketches.
- **Research (licence-asset-rights):** p5.js is a client-side JavaScript library for accessible creative coding, supporting drawing, audio-visual work, interaction, and experiments. The library is LGPL-2.1, not MIT, so distribution and modification require following LGPL conditions. The p5.js website uses MIT except its Reference and Examples pages, which are CC BY-NC-SA 4.0 and therefo
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 277. WebAIM Contrast Checker

- **URL:** <https://webaim.org/resources/contrastchecker/>
- **Category:** 3. Accessibility, Typography & Color Systems (10). **Type:** accessibility, design-token, typography, or QA resource. **Owner/domain:** webaim.org.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Check WCAG AA/AAA foreground-to-background color contrast ratios.
- **Research (paid-hosted-service):** WebAIM Contrast Checker is a browser-based color-contrast calculator. The observed page accepts hexadecimal foreground and background values, optional alpha, and color-picker input, and reports WCAG AA and AAA results for normal text, large text, graphics, and interface components. WebAIM also provides a bookmarklet and describes a JSON API, but AP
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 278. APCA Contrast Calculator

- **URL:** <https://www.myndex.com/APCA/>
- **Category:** 3. Accessibility, Typography & Color Systems (10). **Type:** accessibility, design-token, typography, or QA resource. **Owner/domain:** not confirmed.
- **Page check:** unclear in the first pass; see manual review record where applicable.
- **Purpose:** Perceptual lightness contrast calculator designed for modern UI readability.
- **Research (licence-asset-rights):** APCA Contrast Calculator is a browser calculator using the APCA perceptual contrast algorithm, with color inputs, font-size and weight controls, polarity guidance, and related calculations. APCA is developmental and is not a WCAG 3 recommendation; “WCAG 3 Compliant” cannot be claimed. The repository uses a restrictive, time-barred beta/W3 cooperati
- **Manual recheck:** The original Myndex calculator URL is stale. The official Myndex SAPC-APCA documentation states the APCA tool is now at APCAcontrast.com; the official APCA tools catalogue identifies the APCA W3 tool as the canonical demonstration. Migration was announced in project discussions on 17 Apr 2025. A direct HTTP redirect from the old URL was not confirmed.
- **Visible licence/access evidence:** Unknown because the page could not be verified.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Audit fetch returned no usable page content; retry or browser verification is needed.
- **Confidence:** high.

#### 279. Radix Colors

- **URL:** <https://www.radix-ui.com/colors>
- **Category:** 3. Accessibility, Typography & Color Systems (10). **Type:** accessibility, design-token, typography, or QA resource. **Owner/domain:** radix-ui.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Accessible, harmonious 12-step color scales built for light and dark UIs.
- **Research (licence-asset-rights):** Radix Colors is a set of named 12-step color scales for UI backgrounds, components, borders, solid colors, and accessible text, including light and dark-oriented palettes. The colors package is MIT licensed, permitting commercial use, modification, distribution, sublicensing, and sale subject to retaining the copyright and licence notice. Radix Col
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 280. OKLCH Color Picker

- **URL:** <https://oklch.com/>
- **Category:** 3. Accessibility, Typography & Color Systems (10). **Type:** accessibility, design-token, typography, or QA resource. **Owner/domain:** oklch.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Perceptually uniform CSS color picker and gamut converter.
- **Research (licence-asset-rights):** OKLCH Color Picker is a browser color picker and converter for OKLCH and LCH, with HEX/RGB/HSL conversion, P3 fallback generation, CSS output, alpha, and device-gamut indications. The repository contains an MIT licence, although repository metadata reports its SPDX licence as “Other” or NOASSERTION, so the applicable distribution status should be v
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 281. Realtime Colors

- **URL:** <https://www.realtimecolors.com/>
- **Category:** 3. Accessibility, Typography & Color Systems (10). **Type:** accessibility, design-token, typography, or QA resource. **Owner/domain:** realtimecolors.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Preview custom color palettes and font pairings on a live landing page mockup.
- **Research (licence-asset-rights):** Realtime Colors is a browser tool that previews selected colors and fonts on a live website-style mockup and exports palettes. The vendor states that generated colors may be used commercially or non-commercially, while the site’s source code and specific materials are under CC BY-NC-ND; the repository likewise identifies that non-commercial, no-der
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 282. Fontshare

- **URL:** <https://www.fontshare.com/>
- **Category:** 3. Accessibility, Typography & Color Systems (10). **Type:** accessibility, design-token, typography, or QA resource. **Owner/domain:** fontshare.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Free, high-craft fonts curated by Indian Type Foundry.
- **Research (licence-asset-rights):** Fontshare is Indian Type Foundry’s catalogue and delivery site for free personal and commercial fonts, with optional API use and self-hosting. It contains two materially different licence classes: proprietary Closed Source fonts under ITF’s Free Font License, and Open Source fonts under SIL OFL 1.1. Closed Source fonts may not be redistributed, cli
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 283. Fontsource

- **URL:** <https://fontsource.org/>
- **Category:** 3. Accessibility, Typography & Color Systems (10). **Type:** accessibility, design-token, typography, or QA resource. **Owner/domain:** fontsource.org.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Self-host open-source Google Fonts as npm packages for better privacy and speed.
- **Research (licence-asset-rights):** Fontsource is an open-source repository and set of npm packages that bundle individual fonts for self-hosting in web applications. The repository is MIT-licensed, but the fonts retain their own licences: most use SIL OFL 1.1, some Apache 2, and Ubuntu fonts use the Ubuntu Font Licence. Font files require package-specific licence review. Self-hostin
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 284. Utopia Fluid Type

- **URL:** <https://utopia.fyi/>
- **Category:** 3. Accessibility, Typography & Color Systems (10). **Type:** accessibility, design-token, typography, or QA resource. **Owner/domain:** utopia.fyi.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Generate CSS `clamp()` fluid typography and responsive spacing scales.
- **Research (misclassification-misdescription):** Utopia is a design approach and set of calculators for fluid type and spacing, not a product, plugin, or framework. Its site generates CSS scales using interpolation between configured minimum and maximum viewport widths. The utopia-core npm library provides JavaScript or TypeScript calculations and is ISC-licensed, version 1.6.0 in the cited evide
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 285. The A11Y Project

- **URL:** <https://www.a11yproject.com/>
- **Category:** 3. Accessibility, Typography & Color Systems (10). **Type:** accessibility, design-token, typography, or QA resource. **Owner/domain:** a11yproject.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Community-driven web accessibility checklist, patterns, and guides.
- **Research (licence-asset-rights):** The A11Y Project is a community-driven accessibility information site with a WCAG-referenced checklist, articles, and resource directory. Its open-source website code is Apache-2.0-licensed, but the evidence does not establish that every article, image, or other site asset has identical licensing. The checklist covers many, not all, Level A and AA 
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 286. axe DevTools

- **URL:** <https://www.deque.com/axe/devtools/>
- **Category:** 3. Accessibility, Typography & Color Systems (10). **Type:** accessibility, design-token, typography, or QA resource. **Owner/domain:** deque.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Automated browser accessibility testing extension and rules engine.
- **Research (misclassification-misdescription):** axe-core is Deque’s open-source automated accessibility rules engine under MPL 2.0. Axe DevTools is a separate commercial product suite: the free browser extension performs automated, one-page-at-a-time testing, while Pro adds AI-assisted features, guided testing, advanced reporting, and collaboration; bundles add integrations such as CI/CD and API
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 287. Playwright

- **URL:** <https://playwright.dev/>
- **Category:** 4. Testing, Quality, Security & Performance (10). **Type:** developer testing, build, or web framework tool. **Owner/domain:** playwright.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Cross-browser end-to-end testing, visual snapshots, and automation framework.
- **Research (misclassification-misdescription):** Playwright is an Apache-2.0 open-source framework for web testing and automation. It drives Chromium, Firefox, and WebKit through one API and provides TypeScript, Python, .NET, and Java support, including an end-to-end test runner, assertions, tracing, parallelism, and reporting. The cited review states there is no paid Playwright edition; Azure Ap
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 288. Vitest

- **URL:** <https://vitest.dev/>
- **Category:** 4. Testing, Quality, Security & Performance (10). **Type:** developer testing, build, or web framework tool. **Owner/domain:** vitest.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Fast Vite-native unit and integration testing framework for JS/TS.
- **Research (misclassification-misdescription):** Vitest is a Vite-native JavaScript and TypeScript testing framework. Its core is MIT-licensed and supports Vite configuration reuse, Jest-compatible assertions and snapshots, coverage, mocking, browser mode, component testing, projects, and benchmarking. It can also run without Vite and supports backend code. The evidence identifies version 5.1.2 a
- **Visible licence/access evidence:** The page describes the project as open source
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 289. Biome

- **URL:** <https://biomejs.dev/>
- **Category:** 4. Testing, Quality, Security & Performance (10). **Type:** developer testing, build, or web framework tool. **Owner/domain:** biomejs.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** High-speed Rust-based linter and formatter replacing ESLint and Prettier.
- **Research (licence-asset-rights):** Biome is an installable Rust-based web toolchain providing formatter and linter functionality through CLI and LSP. The repository and package are dual-licensed MIT OR Apache-2.0, with required notices and Apache conditions where applicable. The core package is open source and usable locally; commercial or enterprise support is an additional service
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 290. Oxc (Oxidation Compiler)

- **URL:** <https://oxc.rs/>
- **Category:** 4. Testing, Quality, Security & Performance (10). **Type:** developer testing, build, or web framework tool. **Owner/domain:** oxc.rs.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Ultra-fast JavaScript/TypeScript parser, linter, and transformer toolchain.
- **Research (licence-asset-rights):** Oxc is an MIT-licensed Rust collection of JavaScript and TypeScript tools, including parser, linter, formatter, transformer, resolver, and minifier components. The evidence supports local open-source use through Rust crates and related tooling; no hosted service, pricing, or paid tier is evidenced. Vendor claims of 50–100× ESLint speed, 30× Prettie
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 291. Squoosh

- **URL:** <https://squoosh.app/>
- **Category:** 4. Testing, Quality, Security & Performance (10). **Type:** developer testing, build, or web framework tool. **Owner/domain:** squoosh.app.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Local browser-based image compressor and WebP/AVIF converter.
- **Research (status-redirect-anomaly):** Squoosh is a browser image-compression web app supporting numerous formats, including WebP and AVIF, with processing performed locally rather than uploading the image. The project is Apache-2.0 licensed. The evidence identifies Google Analytics collection of basic visitor data and before/after image sizes. Development reportedly stopped after Augus
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 292. SVGOMG

- **URL:** <https://svgomg.net/>
- **Category:** 4. Testing, Quality, Security & Performance (10). **Type:** developer testing, build, or web framework tool. **Owner/domain:** svgomg.net.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Interactive web UI for optimizing and stripping bloat from SVG files via SVGO.
- **Research (paid-hosted-service):** SVGOMG is an MIT-licensed web GUI for SVGO that exposes most or all SVGO configuration options and optimizes or minifies SVG files. The official hosted destination is jakearchibald.github.io/svgomg/. Evidence specifically says svgomg.net is an unconnected copy that added advertising and is not the official site. SVGOMG was updated to SVGO 4 by Sept
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 293. OWASP Top 10

- **URL:** <https://owasp.org/www-project-top-ten/>
- **Category:** 4. Testing, Quality, Security & Performance (10). **Type:** developer testing, build, or web framework tool. **Owner/domain:** owasp.org.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Standard awareness reference for the most critical web application security risks.
- **Research (misclassification-misdescription):** OWASP Top 10 is a security-awareness reference for major web-application risks, not a complete security audit or vulnerability scanner. The current released edition is Top 10:2025; 2021 is superseded and 2017 is historic. The repository material is CC BY-SA 4.0, requiring attribution and share-alike for adaptations. The document provides shared ris
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 294. Mozilla Observatory

- **URL:** <https://observatory.mozilla.org/>
- **Category:** 4. Testing, Quality, Security & Performance (10). **Type:** developer testing, build, or web framework tool. **Owner/domain:** observatory.mozilla.org.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Audit HTTP security headers, CSP policies, and TLS configurations.
- **Research (status-redirect-anomaly):** Landing: https://developer.mozilla.org/en-US/observatory. The current HTTP Observatory is an MDN-hosted service and MPL-2.0-licensed codebase that scans websites for security-relevant headers and reports scores and grades. It does not test many important areas, including outdated software, SQL injection, vulnerable CMS plugins, or password handling
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 295. Socket.dev

- **URL:** <https://socket.dev/>
- **Category:** 4. Testing, Quality, Security & Performance (10). **Type:** developer testing, build, or web framework tool. **Owner/domain:** socket.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Supply-chain security scanner that detects suspicious behavior in npm/PyPI packages.
- **Research (paid-hosted-service):** Socket is a hosted supply-chain security service that scans packages and updates across major registries for malicious behavior and provides dependency-search insights. The Free plan is $0 but limits usage to 1,000 scans per month, 500 API requests per hour, and 2 attack-coverage units; Team and Business add higher quotas and features. Self-hosted 
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 296. Lighthouse

- **URL:** <https://developer.chrome.com/docs/lighthouse>
- **Category:** 4. Testing, Quality, Security & Performance (10). **Type:** developer testing, build, or web framework tool. **Owner/domain:** developer.chrome.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Open-source automated auditing tool for performance, SEO, and accessibility.
- **Research (licence-asset-rights):** Lighthouse is an open-source automated auditing tool for web-page performance, accessibility, SEO, progressive web apps, and related categories. The core repository is Apache License 2.0, with attribution and other license conditions applying to redistribution. It runs in Chrome DevTools, the command line, or as a Node module, including pages requi
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 297. Svelte

- **URL:** <https://svelte.dev/>
- **Category:** 5. Architecture, Frameworks, APIs & Hosting (10). **Type:** developer testing, build, or web framework tool. **Owner/domain:** svelte.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Compiler-based frontend framework for fast, minimal reactive web apps.
- **Research (licence-asset-rights):** Svelte is a compiler for building web applications: declarative components are compiled into JavaScript that updates the DOM, with a shared runtime. The core Svelte software is free and MIT-licensed, requiring preservation of the copyright and permission notice and providing no warranty. Svelte 5’s runtime is larger than Svelte 4’s, although the do
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 298. SvelteKit

- **URL:** <https://svelte.dev/docs/kit/introduction>
- **Category:** 5. Architecture, Frameworks, APIs & Hosting (10). **Type:** developer testing, build, or web framework tool. **Owner/domain:** svelte.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Full-stack application framework built around Svelte and Vite.
- **Research (licence-asset-rights):** SvelteKit is an MIT-licensed full-stack framework for developing applications with Svelte. Evidence identifies file-based routing, server-side rendering, data loading, and adapter-based deployment, with packages for Node, static output, Cloudflare, Netlify, Vercel, and other targets. The repository is active and not archived; its API metadata recor
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 299. Vite

- **URL:** <https://vite.dev/>
- **Category:** 5. Architecture, Frameworks, APIs & Hosting (10). **Type:** developer testing, build, or web framework tool. **Owner/domain:** vite.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Next-generation frontend build tool with instant HMR and Rollup/Rolldown bundling.
- **Research (status-redirect-anomaly):** Vite is an MIT-licensed build tool comprising a development server with fast HMR and a production build command using Rolldown, with plugin and JavaScript APIs. The core project is free and open source; no paid core tier is evidenced. On 4 June 2026, Vite reported that VoidZero joined Cloudflare, while stating that Vite remained MIT-licensed, vendo
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 300. Hono

- **URL:** <https://hono.dev/>
- **Category:** 5. Architecture, Frameworks, APIs & Hosting (10). **Type:** developer testing, build, or web framework tool. **Owner/domain:** hono.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Ultrafast, lightweight web framework for Cloudflare Workers, Deno, Bun, and Node.
- **Research (licence-asset-rights):** Hono is a small web framework built on Web Standards and documented for Cloudflare Workers, Fastly Compute, Deno, Bun, Vercel, Netlify, AWS Lambda, Lambda@Edge, and Node.js. The core repository is MIT-licensed, and the README states that Hono has zero dependencies; the tiny preset is under 12 kB. Runtime compatibility is documented as a project cla
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 301. Cloudflare Workers Docs

- **URL:** <https://developers.cloudflare.com/workers/>
- **Category:** 5. Architecture, Frameworks, APIs & Hosting (10). **Type:** developer platform, API, or repository/documentation utility. **Owner/domain:** developers.cloudflare.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Serverless edge compute platform for deploying APIs and full-stack apps globally.
- **Research (high-priority):** Cloudflare Workers is a serverless platform for deploying and scaling applications on Cloudflare’s network, including APIs and full-stack applications. Workers is a hosted service, not an OSS product; the evidence does not state a Workers code licence. The Free plan has limited usage, while the Paid plan starts at $5 per account per month plus over
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** High.

#### 302. Cloudflare Pages

- **URL:** <https://developers.cloudflare.com/pages/>
- **Category:** 5. Architecture, Frameworks, APIs & Hosting (10). **Type:** developer platform, API, or repository/documentation utility. **Owner/domain:** developers.cloudflare.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Fast JAMstack static and full-stack hosting with automatic Git previews.
- **Research (status-redirect-anomaly):** Cloudflare Pages hosts static and full-stack applications, with Git integration, Direct Upload, builds, previews, Functions, redirects, and rollbacks evidenced. Static-asset requests are free and unlimited on free and paid plans, but Pages Functions are billed as Workers usage and share Workers quotas. Free Pages permits 500 builds per month and on
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 303. Hoppscotch

- **URL:** <https://hoppscotch.io/>
- **Category:** 5. Architecture, Frameworks, APIs & Hosting (10). **Type:** developer platform, API, or repository/documentation utility. **Owner/domain:** hoppscotch.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Open-source, lightweight browser-based API testing client.
- **Research (licence-asset-rights):** Hoppscotch is an open-source API development ecosystem with web, desktop, CLI, offline, cloud, and self-hosting options. The Community Edition is MIT-licensed and may be used commercially; the repository and licence evidence support that claim. Hosted Hoppscotch Cloud has a free plan for core REST, GraphQL, realtime testing, collections, environmen
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 304. Bruno

- **URL:** <https://www.usebruno.com/>
- **Category:** 5. Architecture, Frameworks, APIs & Hosting (10). **Type:** developer platform, API, or repository/documentation utility. **Owner/domain:** usebruno.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Fast, Git-friendly open-source API client storing collections as plain text.
- **Research (licence-asset-rights):** Bruno is a local, offline API client whose collections are stored as human-readable OpenCollection YAML files in a filesystem, suitable for Git and other version control. The unpaid desktop application and repository are MIT-licensed, subject to retaining the licence notice. Paid application portions and related services are governed by Bruno’s Ter
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 305. Repomix

- **URL:** <https://repomix.com/>
- **Category:** 5. Architecture, Frameworks, APIs & Hosting (10). **Type:** developer platform, API, or repository/documentation utility. **Owner/domain:** repomix.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Pack an entire repository into a single AI-friendly Markdown or XML file for LLM context.
- **Research (licence-asset-rights):** Repomix is an MIT-licensed tool that packs repository contents into one AI-oriented file, with include and ignore patterns, Git-ignore handling, token counting, optional Tree-sitter compression, and a security scan that can omit credential-like files. The CLI requires Node.js 22 or later; parser support varies by language. The tool does not itself 
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 306. Gitingest

- **URL:** <https://gitingest.com/>
- **Category:** 5. Architecture, Frameworks, APIs & Hosting (10). **Type:** developer platform, API, or repository/documentation utility. **Owner/domain:** gitingest.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Convert any public GitHub repo into a prompt-ready text digest for AI tools.
- **Research (misclassification-misdescription):** Gitingest is an MIT-licensed tool and hosted workflow that turns a Git repository or local directory into a prompt-oriented text digest, including structure, extracted size, and token count. The hosted service accepts a repository URL and may use a personal access token for cloning; the vendor claims tokens are used once, not stored, and repositori
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

### 100 Additional Essential Engineering, AI & SaaS Infrastructure Resources (100 unique URLs)

#### 307. Tailwind CSS

- **URL:** <https://tailwindcss.com/>
- **Category:** 1. UI Component Libraries, Headless Primitives & Styling (20). **Type:** open-source CSS, UI, styling, or component library. **Owner/domain:** tailwindcss.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Utility-first CSS framework for rapidly building custom user interfaces.
- **Research (status-redirect-anomaly):** Tailwind CSS is a utility-first CSS framework whose classes are composed directly in markup. The core repository and npm package are MIT licensed, permitting commercial use subject to retaining notices. The evidence does not establish a hosted Tailwind service, pricing, or access limits for the core. On September 9, 2026, Tailwind Labs said it was 
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 308. shadcn/ui

- **URL:** <https://ui.shadcn.com/>
- **Category:** 1. UI Component Libraries, Headless Primitives & Styling (20). **Type:** open-source CSS, UI, styling, or component library. **Owner/domain:** ui.shadcn.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Copy-pasteable, accessible React components built on Radix UI and Tailwind CSS.
- **Research (licence-asset-rights):** shadcn/ui is open code and a distribution platform for copying customizable components into an application, not a conventional installed component library. The repository is MIT licensed, allowing commercial modification and redistribution subject to the license notice. The evidence supports accessible, composable components, but does not independe
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 309. Radix UI

- **URL:** <https://www.radix-ui.com/>
- **Category:** 1. UI Component Libraries, Headless Primitives & Styling (20). **Type:** open-source CSS, UI, styling, or component library. **Owner/domain:** radix-ui.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Unstyled, accessible headless UI primitives for React.
- **Research (licence-asset-rights):** Radix Primitives is an open-source, low-level React component library providing unstyled, accessible primitives such as dialogs, menus, popovers, and sliders. Its repository, npm package, and license evidence identify MIT licensing, allowing commercial use subject to license notices. Radix Themes is a separate styled component offering; the evidenc
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 310. Base UI

- **URL:** <https://base-ui.com/>
- **Category:** 1. UI Component Libraries, Headless Primitives & Styling (20). **Type:** open-source CSS, UI, styling, or component library. **Owner/domain:** base-ui.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Unstyled React component primitives crafted by the creators of Radix, Floating UI, and Material UI.
- **Research (licence-asset-rights):** Base UI is an unstyled React component library and hooks package for accessible interfaces, with styling left to the application. The project and @base-ui/react package are MIT licensed, and the site specifically states that commercial use is permitted. It works with Tailwind, CSS Modules, CSS-in-JS, plain CSS, and other styling approaches accordin
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 311. React Aria

- **URL:** <https://react-spectrum.adobe.com/react-aria/>
- **Category:** 1. UI Component Libraries, Headless Primitives & Styling (20). **Type:** open-source CSS, UI, styling, or component library. **Owner/domain:** react-spectrum.adobe.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Adobe's library of accessible, internationalized React hooks and components.
- **Research (licence-asset-rights):** React Aria is Adobe’s library of unstyled React hooks and components for accessibility, adaptive interaction, and internationalization; the site claims more than 50 components. The React Spectrum repository is Apache License 2.0, requiring applicable notices and preserving trademark restrictions while permitting commercial use. React Aria is part o
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 312. Ark UI

- **URL:** <https://ark-ui.com/>
- **Category:** 1. UI Component Libraries, Headless Primitives & Styling (20). **Type:** open-source CSS, UI, styling, or component library. **Owner/domain:** ark-ui.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Headless, state-machine-powered UI components for React, Vue, and Solid.
- **Research (licence-asset-rights):** Ark UI is an open-source headless component library built on Zag.js state machines, supporting React, Solid, Vue, and Svelte with more than 40 or 45 components according to project materials. The core repository and framework package are MIT licensed for commercial use subject to license notices. Ark Plus is separate paid content offering premium e
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 313. Headless UI

- **URL:** <https://headlessui.com/>
- **Category:** 1. UI Component Libraries, Headless Primitives & Styling (20). **Type:** open-source CSS, UI, styling, or component library. **Owner/domain:** headlessui.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Completely unstyled, accessible UI components designed to pair with Tailwind CSS.
- **Research (licence-asset-rights):** Headless UI is a React and Vue component library providing unstyled accessible interface components intended to integrate with Tailwind CSS. The repository and its displayed LICENSE are MIT, permitting commercial use, modification, distribution, sublicensing, and sale, subject to retaining the copyright and licence notice. It is source code rather 
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 314. DaisyUI

- **URL:** <https://daisyui.com/>
- **Category:** 1. UI Component Libraries, Headless Primitives & Styling (20). **Type:** open-source CSS, UI, styling, or component library. **Owner/domain:** daisyui.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Semantic component class plugin for Tailwind CSS with built-in themes.
- **Research (licence-asset-rights):** DaisyUI is a Tailwind CSS plugin that adds semantic component classes such as btn, card, and toggle, with pure CSS and no JavaScript dependency; its site also advertises built-in themes. The repository and LICENSE identify the software as MIT, allowing commercial use, modification, distribution, sublicensing, and sale subject to retaining the licen
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 315. Mantine

- **URL:** <https://mantine.dev/>
- **Category:** 1. UI Component Libraries, Headless Primitives & Styling (20). **Type:** open-source CSS, UI, styling, or component library. **Owner/domain:** mantine.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Full-featured React component and hooks library with dark mode and TypeScript support.
- **Research (licence-asset-rights):** Mantine is a React component and hooks library, with the site claiming more than 120 customizable components and 70 hooks. The repository and packages are MIT-licensed; documentation states that all @mantine/* packages may be used commercially or noncommercially, with or without attribution. The project is distributed as source packages, not a host
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 316. Chakra UI

- **URL:** <https://chakra-ui.com/>
- **Category:** 1. UI Component Libraries, Headless Primitives & Styling (20). **Type:** open-source CSS, UI, styling, or component library. **Owner/domain:** chakra-ui.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Modular, accessible component library for building React applications.
- **Research (licence-asset-rights):** Chakra UI is a React component system for web applications and design systems, with accessible components and stated Next.js RSC support. The repository, @chakra-ui/react package, and displayed LICENSE identify the core as MIT-licensed, allowing commercial use and modification subject to the MIT notice. It is installed as a package rather than cons
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 317. Park UI

- **URL:** <https://park-ui.com/>
- **Category:** 1. UI Component Libraries, Headless Primitives & Styling (20). **Type:** open-source CSS, UI, styling, or component library. **Owner/domain:** not confirmed.
- **Page check:** unclear in the first pass; see manual review record where applicable.
- **Purpose:** Styled component library built on Ark UI and Panda CSS / Tailwind.
- **Research (status-redirect-anomaly):** Park UI is a styled, accessible component system and code-distribution platform built with Ark UI and Panda CSS, exposing component source code for copying and customization across multiple JavaScript frameworks. Its repository and project pages state MIT licensing. Park UI officially joined the Chakra UI GitHub organization on November 27, 2025; t
- **Manual recheck:** The root page could not be fetched by the browser in this pass, but official introduction/about pages remain discoverable. The official site describes an open-code component system built with Ark UI and Panda CSS, MIT licensed; its blog says Park UI joined the Chakra UI organization on 27 Nov 2025. Treat the resource as active/reorganized, not retired.
- **Visible licence/access evidence:** Unknown because the page could not be verified.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Audit fetch returned no usable page content; retry or browser verification is needed.
- **Confidence:** high.

#### 318. Magic UI

- **URL:** <https://magicui.design/>
- **Category:** 1. UI Component Libraries, Headless Primitives & Styling (20). **Type:** open-source CSS, UI, styling, or component library. **Owner/domain:** magicui.design.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Animated landing page components and effects for React and Tailwind CSS.
- **Research (high-priority):** Magic UI provides React, TypeScript, Tailwind CSS, and Motion animated components and effects, with the site and repository describing 150+ free open-source components. The repository and LICENSE.md identify that library code as MIT-licensed. Separately, Magic UI Pro and paid templates have additional terms: commercial use is permitted, but redistr
- **Visible licence/access evidence:** The page describes the project as open source
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** High.

#### 319. Aceternity UI

- **URL:** <https://ui.aceternity.com/>
- **Category:** 1. UI Component Libraries, Headless Primitives & Styling (20). **Type:** open-source CSS, UI, styling, or component library. **Owner/domain:** ui.aceternity.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Copy-pasteable animated UI components for modern web apps.
- **Research (licence-asset-rights):** Aceternity UI is a React/Next.js copy-paste library using Tailwind CSS and Motion. The free core has 100+ components and is stated to be free for personal and commercial projects. Paid All-Access adds premium blocks, templates, landing pages, interactions, updates and agent/MCP access; listed pricing includes a $169 one-year licence, $199 lifetime 
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 320. Tremor

- **URL:** <https://tremor.so/>
- **Category:** 1. UI Component Libraries, Headless Primitives & Styling (20). **Type:** open-source CSS, UI, styling, or component library. **Owner/domain:** tremor.so.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** React components specifically designed for dashboards, charts, and KPIs.
- **Research (status-redirect-anomaly):** Tremor provides copy-paste React dashboard and chart components built on Tailwind CSS and Radix, plus an importable package. The repository and package are Apache 2.0, requiring licence and attribution notices when redistributed. Vercel announced its acquisition on January 22, 2025 and said Tremor Blocks would become free under MIT. The npm package
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 321. Melt UI

- **URL:** <https://melt-ui.com/>
- **Category:** 1. UI Component Libraries, Headless Primitives & Styling (20). **Type:** open-source CSS, UI, styling, or component library. **Owner/domain:** melt-ui.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Open-source headless component builders for Svelte.
- **Research (licence-asset-rights):** Melt UI is an open-source Svelte library of headless, accessible, unstyled component builders rather than finished styled components. The core repository and @melt-ui/svelte package are MIT licensed, allowing commercial use, modification and distribution provided the copyright and licence notice is retained. Documentation describes the project as e
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 322. Bits UI

- **URL:** <https://bits-ui.com/>
- **Category:** 1. UI Component Libraries, Headless Primitives & Styling (20). **Type:** open-source CSS, UI, styling, or component library. **Owner/domain:** bits-ui.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Headless, accessible UI components tailored for Svelte 5.
- **Research (misclassification-misdescription):** Bits UI is a headless, flexible and unstyled component library for Svelte, with accessibility-oriented primitives rather than styled ready-made components. The repository and published package are MIT licensed, permitting commercial use, modification and redistribution subject to retaining the copyright and licence notice. Package version 2.24.2 wa
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 323. Reka UI

- **URL:** <https://reka-ui.com/>
- **Category:** 1. UI Component Libraries, Headless Primitives & Styling (20). **Type:** open-source CSS, UI, styling, or component library. **Owner/domain:** reka-ui.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Unstyled, accessible UI component primitives for Vue.
- **Research (misclassification-misdescription):** Reka UI is an open-source Vue library of unstyled primitive components for accessible design systems and web applications. The repository and package are MIT licensed, allowing commercial use, modification and redistribution subject to the licence notice. It was previously Radix Vue and provides examples and use cases, with evidence of 40+ primitiv
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 324. UnoCSS

- **URL:** <https://unocss.dev/>
- **Category:** 1. UI Component Libraries, Headless Primitives & Styling (20). **Type:** open-source CSS, UI, styling, or component library. **Owner/domain:** unocss.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Instant on-demand atomic CSS engine with extreme customization.
- **Research (licence-asset-rights):** UnoCSS is an on-demand atomic CSS engine whose core is unopinionated: utilities come from presets or locally defined rules, with integrations for tools including Vite, Webpack, PostCSS, CLI and VS Code. The project and package are MIT licensed, including the usual notice-preservation requirement. Claims such as approximately 6 KB compressed and fiv
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 325. Panda CSS

- **URL:** <https://panda-css.com/>
- **Category:** 1. UI Component Libraries, Headless Primitives & Styling (20). **Type:** open-source CSS, UI, styling, or component library. **Owner/domain:** panda-css.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Build-time, type-safe CSS-in-JS engine with design token support.
- **Research (licence-asset-rights):** Panda CSS is a build-time, type-safe CSS-in-JS and design-system toolkit that generates static CSS, with recipes, variants, tokens, and framework integrations. The repository and @pandacss/dev package are MIT licensed. It is a local npm development package, not a hosted styling service, and the evidence gives no hosted pricing or access limits. Pan
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 326. Lightning CSS

- **URL:** <https://lightningcss.dev/>
- **Category:** 1. UI Component Libraries, Headless Primitives & Styling (20). **Type:** open-source CSS, UI, styling, or component library. **Owner/domain:** lightningcss.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Extremely fast Rust-based CSS parser, transformer, bundler, and minifier.
- **Research (licence-asset-rights):** Lightning CSS is a Rust parser, transformer, bundler, and minifier usable as a JavaScript or Rust library, standalone CLI, or build-tool plugin; Parcel includes it by default. The code is MPL-2.0, so redistribution and modifications carry the licence’s notice and covered-file obligations; it is not permissively MIT licensed. The stated “over 100x” 
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit implementation building block or reference; verify compatibility and licence before adoption.
- **Caution:** Landing-page evidence may omit version, licence, security, or operational details.
- **Confidence:** high.

#### 327. Vercel AI SDK

- **URL:** <https://sdk.vercel.ai/>
- **Category:** 2. AI SDKs, Agent Frameworks, Evals & Vector DBs (20). **Type:** AI agent framework, model gateway, observability, vector, or browser service. **Owner/domain:** sdk.vercel.ai.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** TypeScript toolkit for building streaming AI chat, generative UI, and agent workflows.
- **Research (status-redirect-anomaly):** Landing: https://ai-sdk.dev/. Vercel AI SDK is a TypeScript library for model calls, streaming, structured output, tools, agent loops, and framework integrations. Its source licence is Apache-2.0, although repository metadata reports “Other” and NOASSERTION, so the checked-out licence should be verified before redistribution. The library is free an
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 328. LangGraph

- **URL:** <https://www.langchain.com/langgraph>
- **Category:** 2. AI SDKs, Agent Frameworks, Evals & Vector DBs (20). **Type:** AI agent framework, model gateway, observability, vector, or browser service. **Owner/domain:** langchain.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Framework for building stateful, multi-actor AI agent graphs with persistence.
- **Research (paid-hosted-service):** LangGraph is a low-level framework for long-running, stateful agent workflows and is MIT licensed. The library can be self-hosted, but deployment through LangSmith Agent Server is a separate hosted product available on Plus and Enterprise plans. Evidence lists Plus at $39 per seat monthly plus usage, Developer at $0 with up to 5,000 base traces mon
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 329. CrewAI

- **URL:** <https://www.crewai.com/>
- **Category:** 2. AI SDKs, Agent Frameworks, Evals & Vector DBs (20). **Type:** AI agent framework, model gateway, observability, vector, or browser service. **Owner/domain:** crewai.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Framework for orchestrating role-playing, collaborative autonomous AI agents.
- **Research (paid-hosted-service):** CrewAI is an MIT-licensed Python framework for role-based collaborative agents and event-driven Flows. The OSS framework is distinct from the CrewAI Platform, visual editor, cloud deployment, governance, and other hosted capabilities. The platform’s Free plan includes a visual editor, AI copilot, GitHub integration, and 50 workflow executions month
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 330. PydanticAI

- **URL:** <https://ai.pydantic.dev/>
- **Category:** 2. AI SDKs, Agent Frameworks, Evals & Vector DBs (20). **Type:** AI agent framework, model gateway, observability, vector, or browser service. **Owner/domain:** ai.pydantic.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Type-safe Python agent framework built around Pydantic structured validation.
- **Research (paid-hosted-service):** Pydantic AI is a MIT-licensed Python agent and LLM framework with typed validation, structured outputs, tools, and provider integrations. It runs in the customer’s process; evidence expressly says there is no Pydantic-hosted agent runtime. Logfire and AI Gateway are separate hosted services: Logfire has a free tier with 10 million monthly spans, lo
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 331. Mastra

- **URL:** <https://mastra.ai/>
- **Category:** 2. AI SDKs, Agent Frameworks, Evals & Vector DBs (20). **Type:** AI agent framework, model gateway, observability, vector, or browser service. **Owner/domain:** mastra.ai.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** TypeScript framework for building AI agents, workflows, RAG pipelines, and evals.
- **Research (licence-asset-rights):** Mastra is an open-source TypeScript framework for agents and workflows, including memory, tools, MCP, and observability. The core code outside directories named `ee/` is Apache-2.0. Enterprise-specific code in `ee/` requires the Mastra Enterprise License for production, although it works without that license in development and testing. Mastra Cloud
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 332. LiteLLM

- **URL:** <https://docs.litellm.ai/>
- **Category:** 2. AI SDKs, Agent Frameworks, Evals & Vector DBs (20). **Type:** AI agent framework, model gateway, observability, vector, or browser service. **Owner/domain:** docs.litellm.ai.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Unified OpenAI-compatible gateway and SDK calling 100+ LLM providers.
- **Research (licence-asset-rights):** LiteLLM is a Python SDK and self-hosted AI Gateway exposing an OpenAI-compatible interface to more than 100 providers, with routing, budgets, keys, logging, and fallbacks. Code outside `litellm/enterprise/` is MIT licensed and can be used in production without a license fee. Enterprise code and features add SSO, SCIM, OIDC/JWT authentication, audit
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 333. OpenRouter

- **URL:** <https://openrouter.ai/>
- **Category:** 2. AI SDKs, Agent Frameworks, Evals & Vector DBs (20). **Type:** AI agent framework, model gateway, observability, vector, or browser service. **Owner/domain:** openrouter.ai.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Unified API router for accessing and comparing top commercial and open-weight LLMs.
- **Research (status-redirect-anomaly):** OpenRouter is a hosted, unified API and chat service routing requests across more than 700 models and providers. It is not evidenced as an open-source model catalogue or free production service. Free access includes 25-plus free models, but free models are limited to 50 requests per day and 20 requests per minute and are described as unsuitable for
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 334. Hugging Face Hub

- **URL:** <https://huggingface.co/>
- **Category:** 2. AI SDKs, Agent Frameworks, Evals & Vector DBs (20). **Type:** AI agent framework, model gateway, observability, vector, or browser service. **Owner/domain:** huggingface.co.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Central open-source repository for ML models, datasets, and Spaces demos.
- **Research (paid-hosted-service):** Hugging Face Hub is a hosted repository and collaboration platform for models, datasets, and Spaces applications, with Git versioning, storage buckets, and deployment-related services. The Hub is not itself a blanket open-source licence for uploaded assets: each model, dataset, application, and its included content has its own licence and terms, wh
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 335. Langfuse

- **URL:** <https://langfuse.com/>
- **Category:** 2. AI SDKs, Agent Frameworks, Evals & Vector DBs (20). **Type:** AI agent framework, model gateway, observability, vector, or browser service. **Owner/domain:** langfuse.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Open-source LLM engineering platform for tracing, prompt management, and evals.
- **Research (licence-asset-rights):** Langfuse is an observability, evaluation, prompt-management, and dataset platform available self-hosted or as Langfuse Cloud. Core product features and APIs outside specified enterprise directories are MIT licensed, with unlimited self-hosted use under that licence. Self-hosted enterprise modules, including SCIM, audit logging, data-retention polic
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 336. Promptfoo

- **URL:** <https://www.promptfoo.dev/>
- **Category:** 2. AI SDKs, Agent Frameworks, Evals & Vector DBs (20). **Type:** AI agent framework, model gateway, observability, vector, or browser service. **Owner/domain:** promptfoo.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** CLI and library for testing, red-teaming, and evaluating LLM prompts and agents.
- **Research (status-redirect-anomaly):** Promptfoo is an MIT-licensed CLI and library for evaluating, red-teaming, vulnerability-scanning, and testing prompts, agents, and RAG applications. Community use is free, local, or self-hosted and includes providers and integrations, but red teaming is limited to 10,000 probes per month; inference for dynamic generation and grading may still incur
- **Visible licence/access evidence:** The page describes the project as open source
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 337. Braintrust

- **URL:** <https://www.braintrust.dev/>
- **Category:** 2. AI SDKs, Agent Frameworks, Evals & Vector DBs (20). **Type:** AI agent framework, model gateway, observability, vector, or browser service. **Owner/domain:** braintrust.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** End-to-end platform for AI evaluations, prompt playgrounds, and logging.
- **Research (paid-hosted-service):** Braintrust is a hosted AI observability and evaluation platform for traces, logs, evals, datasets, playgrounds, and experiments; the vendor describes it as helping identify issues in agent traces and turn patterns into evaluations. Its JavaScript/TypeScript SDK repository is Apache-2.0, but that does not make the hosted platform open source. Starte
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 338. Helicone

- **URL:** <https://www.helicone.ai/>
- **Category:** 2. AI SDKs, Agent Frameworks, Evals & Vector DBs (20). **Type:** AI agent framework, model gateway, observability, vector, or browser service. **Owner/domain:** helicone.ai.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Open-source LLM observability, caching, and cost-tracking proxy.
- **Research (high-priority):** Helicone is an open-source LLM observability platform and AI gateway with self-hosting support. The repository and stated software licence are Apache-2.0, while hosted plans are separately priced: Hobby includes 10,000 requests/month and 1 GB storage; Pro is $79/month; Team is $799/month; Enterprise offers custom terms and on-prem deployment. Mintl
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** High.

#### 339. Qdrant

- **URL:** <https://qdrant.tech/>
- **Category:** 2. AI SDKs, Agent Frameworks, Evals & Vector DBs (20). **Type:** AI agent framework, model gateway, observability, vector, or browser service. **Owner/domain:** qdrant.tech.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** High-performance Rust-based vector similarity search engine for RAG and AI.
- **Research (licence-asset-rights):** Qdrant is a Rust-based vector similarity search engine and vector database. The core repository is Apache-2.0, permitting commercial use and redistribution subject to licence and attribution conditions. Qdrant Cloud is a separate managed service using the same engine, with a free single-node tier limited to 0.5 vCPU, 1 GB RAM, and 4 GB disk; paid S
- **Visible licence/access evidence:** The page describes the project as open source
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 340. Pinecone

- **URL:** <https://www.pinecone.io/>
- **Category:** 2. AI SDKs, Agent Frameworks, Evals & Vector DBs (20). **Type:** AI agent framework, model gateway, observability, vector, or browser service. **Owner/domain:** pinecone.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Managed serverless vector database for production AI search.
- **Research (licence-asset-rights):** Pinecone is a proprietary managed vector database, not an open-source database. Its official TypeScript client is Apache-2.0, but that licence covers the client code rather than the hosted database or Pinecone platform. Starter is free for small applications with included usage; Builder is $20/month; Standard is for production use with a $50 monthl
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 341. Chroma

- **URL:** <https://www.trychroma.com/>
- **Category:** 2. AI SDKs, Agent Frameworks, Evals & Vector DBs (20). **Type:** AI agent framework, model gateway, observability, vector, or browser service. **Owner/domain:** trychroma.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Open-source AI-native embedding database for local and cloud apps.
- **Research (status-redirect-anomaly):** Chroma is open-source search infrastructure supporting vector, full-text, regex, and metadata search. The core code is Apache-2.0 and can run locally through Python, npm, or Docker. Chroma Cloud is a separate usage-priced hosted service, with charges for writes, reads, forks, and storage rather than an unlimited free tier. Its shutdown is material:
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 342. pgvector

- **URL:** <https://github.com/pgvector/pgvector>
- **Category:** 2. AI SDKs, Agent Frameworks, Evals & Vector DBs (20). **Type:** AI agent framework, model gateway, observability, vector, or browser service. **Owner/domain:** pgvector/pgvector.
- **Batch check:** destination page returned in the 10+7 follow-up batches.
- **Specific finding:** Live PostgreSQL extension for exact/approximate vector similarity, with ongoing repository activity on 18 December 2026. GitHub API returned NOASSERTION for licence metadata in this snapshot; inspect the actual root licence before use. Optional database architecture choice only. Repository metadata: NOASSERTION in GitHub API; pushed 2026-12-18.
- **Purpose:** Open-source vector similarity search extension for PostgreSQL.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 343. Firecrawl

- **URL:** <https://www.firecrawl.dev/>
- **Category:** 2. AI SDKs, Agent Frameworks, Evals & Vector DBs (20). **Type:** AI agent framework, model gateway, observability, vector, or browser service. **Owner/domain:** firecrawl.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** API that crawls websites and converts them into clean, LLM-ready Markdown.
- **Research (licence-asset-rights):** Firecrawl provides crawling, scraping, search, browser interaction, and extraction through an API, with output including Markdown and structured data. The self-hosted server, local code, and SDK repository are AGPL-3.0; hosted API access is governed separately by Firecrawl’s service terms. The free hosted plan includes 1,000 credits/month, equivale
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 344. E2B

- **URL:** <https://e2b.dev/>
- **Category:** 2. AI SDKs, Agent Frameworks, Evals & Vector DBs (20). **Type:** AI agent framework, model gateway, observability, vector, or browser service. **Owner/domain:** e2b.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Open-source secure cloud sandboxes for running AI-generated code.
- **Research (high-priority):** E2B provides cloud-hosted isolated microVM sandboxes for AI-generated code, with SDK, CLI, and API access. The runtime, control plane, and related repositories are claimed as Apache-2.0, and E2B states the stack can be self-hosted or deployed through Embed. Hosted use is not simply unlimited free access: Hobby is free with a one-time $100 credit, o
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** High.

#### 345. Browserbase

- **URL:** <https://www.browserbase.com/>
- **Category:** 2. AI SDKs, Agent Frameworks, Evals & Vector DBs (20). **Type:** AI agent framework, model gateway, observability, vector, or browser service. **Owner/domain:** browserbase.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Managed headless browser infrastructure for AI web agents and automation.
- **Research (paid-hosted-service):** Browserbase is a managed browser-agent platform providing hosted browsers plus Search, Fetch, proxies, and model-related features. The hosted infrastructure is closed source; the cited Browserbase MCP server is Apache-2.0, which does not license the hosted service. Free access includes three concurrent browsers, one browser hour, three agent runs, 
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 346. Stagehand

- **URL:** <https://github.com/browserbase/stagehand>
- **Category:** 2. AI SDKs, Agent Frameworks, Evals & Vector DBs (20). **Type:** AI agent framework, model gateway, observability, vector, or browser service. **Owner/domain:** browserbase/stagehand.
- **Batch check:** destination page returned in the 10+7 follow-up batches.
- **Specific finding:** Live MIT TypeScript browser-agent SDK for extracting data and interacting with websites. README demonstrates persistent browser profiles/cookies; treat saved sessions, authentication state and page data as sensitive and require a dedicated browser threat model before automation. Repository metadata: MIT; pushed 2026-12-19.
- **Purpose:** AI web browsing framework combining Playwright with natural-language actions.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 347. Supabase

- **URL:** <https://supabase.com/>
- **Category:** 3. Databases, Auth, Payments & SaaS Infrastructure (20). **Type:** hosted backend, database, auth, payments, or developer infrastructure service. **Owner/domain:** supabase.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Open-source Postgres backend platform with auth, realtime, storage, and edge functions.
- **Research (licence-asset-rights):** Supabase is a Postgres-based backend platform offering hosted database, authentication, APIs, realtime, functions, and file storage. The cited Supabase repository is Apache-2.0, but that does not make the hosted service or all integrated components freely redistributable. Free hosted projects pause after one week of inactivity and are limited to tw
- **Visible licence/access evidence:** The page describes the project as open source
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 348. Neon

- **URL:** <https://neon.tech/>
- **Category:** 3. Databases, Auth, Payments & SaaS Infrastructure (20). **Type:** hosted backend, database, auth, payments, or developer infrastructure service. **Owner/domain:** neon.tech.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Serverless PostgreSQL with instant database branching and autoscaling.
- **Research (status-redirect-anomaly):** Neon provides managed serverless Postgres with separated storage and compute, scale-to-zero behavior, and database branching. Its cited repository is Apache-2.0, while hosted Neon remains a managed service with plan-specific quotas and pricing. The Free plan lists 100 projects, 100 compute-hours per project monthly, 1 GB storage, and 5 GB egress pe
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 349. Turso

- **URL:** <https://turso.tech/>
- **Category:** 3. Databases, Auth, Payments & SaaS Infrastructure (20). **Type:** hosted backend, database, auth, payments, or developer infrastructure service. **Owner/domain:** turso.tech.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Edge-hosted, ultra-low-latency SQLite database built on libSQL.
- **Research (status-redirect-anomaly):** Turso is an SQLite-compatible database rewritten in Rust, supporting embedded, remote, replicated, and synchronized deployments. The cited Turso repository is MIT-licensed, permitting commercial use subject to retaining the copyright and license notice; that license applies to the code, not automatically to Turso Cloud access. The managed free plan
- **Visible licence/access evidence:** The page describes the project as open source
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 350. Convex

- **URL:** <https://www.convex.dev/>
- **Category:** 3. Databases, Auth, Payments & SaaS Infrastructure (20). **Type:** hosted backend, database, auth, payments, or developer infrastructure service. **Owner/domain:** convex.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Reactive, TypeScript-first backend-as-a-service with realtime sync.
- **Research (licence-asset-rights):** Convex is a TypeScript-oriented reactive backend with database, server functions, workflow, synchronization, search, and storage features. Its backend is source-available under FSL-1.1-Apache-2.0, not unrestricted Apache-2.0: competing with the hosted Convex Cloud is excluded, although the license supplies an Apache-2.0 grant after its stated terms
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 351. Upstash

- **URL:** <https://upstash.com/>
- **Category:** 3. Databases, Auth, Payments & SaaS Infrastructure (20). **Type:** hosted backend, database, auth, payments, or developer infrastructure service. **Owner/domain:** upstash.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Serverless Redis, Kafka, and QStash built for edge and serverless runtimes.
- **Research (paid-hosted-service):** Upstash provides hosted serverless Redis, with Vector, Search, and QStash also presented on its platform page; the evidence does not separately verify Kafka. The hosted Redis free tier is vendor-stated at 250 MB, 10 GB monthly bandwidth, and 500,000 commands, while paid usage is metered. Exceeding limits can rate-limit traffic or writes, and auto-u
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 352. Drizzle ORM

- **URL:** <https://orm.drizzle.team/>
- **Category:** 3. Databases, Auth, Payments & SaaS Infrastructure (20). **Type:** hosted backend, database, auth, payments, or developer infrastructure service. **Owner/domain:** orm.drizzle.team.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Lightweight, headless TypeScript ORM with SQL-like syntax and zero dependencies.
- **Research (status-redirect-anomaly):** Drizzle ORM is a TypeScript ORM supporting PostgreSQL, MySQL, and SQLite databases, and its repository describes approximately 7.4 KB minified and gzipped with zero runtime dependencies. The core repository is Apache-2.0 licensed, with attribution, licence, and modification-notice conditions on redistribution. Drizzle Studio and OneDollarStats are 
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 353. Prisma

- **URL:** <https://www.prisma.io/>
- **Category:** 3. Databases, Auth, Payments & SaaS Infrastructure (20). **Type:** hosted backend, database, auth, payments, or developer infrastructure service. **Owner/domain:** prisma.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Next-generation Node.js and TypeScript ORM with schema migrations.
- **Research (licence-asset-rights):** Prisma ORM is an Apache-2.0-licensed open-source TypeScript ORM, and its repository documents schema-based database tooling and human-readable queries. Prisma Postgres and Prisma Compute are separate hosted services with a free tier subject to hard limits; the cited free Postgres tier includes 200,000 monthly operations, 2 GB storage, and 50 databa
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 354. Kysely

- **URL:** <https://kysely.dev/>
- **Category:** 3. Databases, Auth, Payments & SaaS Infrastructure (20). **Type:** hosted backend, database, auth, payments, or developer infrastructure service. **Owner/domain:** kysely.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Type-safe SQL query builder for TypeScript.
- **Research (licence-asset-rights):** Kysely is a type-safe TypeScript SQL query builder, not an ORM, and evidence states it runs in Node, Deno, Bun, Workers, and browsers with zero runtime dependencies. The core project is MIT licensed and described by its maintainers as completely free to use. The evidence identifies no hosted service, paid tier, or separate commercial add-on. The or
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 355. Better Auth

- **URL:** <https://www.better-auth.com/>
- **Category:** 3. Databases, Auth, Payments & SaaS Infrastructure (20). **Type:** hosted backend, database, auth, payments, or developer infrastructure service. **Owner/domain:** better-auth.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Comprehensive, framework-agnostic TypeScript authentication library.
- **Research (status-redirect-anomaly):** Better Auth is a framework-agnostic TypeScript authentication and authorization framework with plugins and features including passkeys, magic links, API keys, JWTs, two-factor authentication, and OAuth. The core project is MIT licensed and free open source. Its separate hosted infrastructure adds dashboard, audit logs, security detections, and rela
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 356. Clerk

- **URL:** <https://clerk.com/>
- **Category:** 3. Databases, Auth, Payments & SaaS Infrastructure (20). **Type:** hosted backend, database, auth, payments, or developer infrastructure service. **Owner/domain:** clerk.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Drop-in user authentication, organizations, and billing UI components.
- **Research (paid-hosted-service):** Clerk provides hosted authentication with prebuilt sign-up, sign-in, profile, organization, and related user-layer components; its JavaScript SDK repository is MIT licensed, but that licence does not cover the hosted Clerk service or its commercial terms. The Hobby plan is vendor-stated at 50,000 monthly retained users per application, with feature
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 357. Auth.js

- **URL:** <https://authjs.dev/>
- **Category:** 3. Databases, Auth, Payments & SaaS Infrastructure (20). **Type:** hosted backend, database, auth, payments, or developer infrastructure service. **Owner/domain:** authjs.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Open-source authentication library for Next.js, SvelteKit, and web frameworks.
- **Research (status-redirect-anomaly):** Auth.js is an open-source authentication package family for JavaScript frameworks, with documented Next.js, SvelteKit, Express, and Qwik integrations. The repository is ISC-licensed, permitting commercial use, modification, and distribution with the copyright notice retained; it is provided without warranty. Auth.js joined Better Auth in September 
- **Visible licence/access evidence:** The page describes the project as open source
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 358. Stripe Docs

- **URL:** <https://stripe.com/docs>
- **Category:** 3. Databases, Auth, Payments & SaaS Infrastructure (20). **Type:** hosted backend, database, auth, payments, or developer infrastructure service. **Owner/domain:** stripe.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Global payment processing, subscriptions, and billing APIs.
- **Research (paid-hosted-service):** Stripe Docs documents Stripe’s hosted payment, invoicing, subscription, usage-based billing, and in-person products and their APIs. Stripe’s official SDKs are separate client libraries; the cited Stripe CLI is Apache-2.0-licensed, but no general license for Stripe’s hosted services or all SDKs is evidenced. Pricing is product-specific: domestic car
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 359. Polar

- **URL:** <https://polar.sh/>
- **Category:** 3. Databases, Auth, Payments & SaaS Infrastructure (20). **Type:** hosted backend, database, auth, payments, or developer infrastructure service. **Owner/domain:** polar.sh.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Merchant-of-record monetization platform tailored for developers and SaaS.
- **Research (paid-hosted-service):** Polar is a hosted billing platform and Merchant of Record for software and AI companies, covering payments, subscriptions, usage-based billing, sales tax, and benefits such as license keys, downloads, repository access, and Discord roles. The open-source Polar repository is Apache-2.0-licensed, with attribution and license-notice obligations and no
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 360. Lemon Squeezy

- **URL:** <https://www.lemonsqueezy.com/>
- **Category:** 3. Databases, Auth, Payments & SaaS Infrastructure (20). **Type:** hosted backend, database, auth, payments, or developer infrastructure service. **Owner/domain:** lemonsqueezy.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** All-in-one merchant of record for selling digital products and SaaS globally.
- **Research (high-priority):** Lemon Squeezy was a hosted Merchant of Record for digital products, SaaS, subscriptions, memberships, courses, and downloads, historically priced at 5% plus $0.50 per transaction with no ecommerce monthly fee. It is winding down: new sign-ups closed November 16, 2026, existing stores are scheduled to stop processing March 31, 2027, and extensions w
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** High.

#### 361. Resend

- **URL:** <https://resend.com/>
- **Category:** 3. Databases, Auth, Payments & SaaS Infrastructure (20). **Type:** hosted backend, database, auth, payments, or developer infrastructure service. **Owner/domain:** resend.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Modern transactional email API built for developers.
- **Research (paid-hosted-service):** Resend is a hosted email API for programmatic transactional and marketing email, including domain verification, API keys, webhooks, and delivery monitoring. Its resend-node SDK is MIT-licensed; that does not license the Resend hosted service. The free plan includes 3,000 transactional emails per month but is limited to 100 per UTC day, with up to t
- **Visible licence/access evidence:** The page describes the project as open source
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 362. React Email

- **URL:** <https://react.email/>
- **Category:** 3. Databases, Auth, Payments & SaaS Infrastructure (20). **Type:** hosted backend, database, auth, payments, or developer infrastructure service. **Owner/domain:** react.email.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Build responsive HTML emails using React and TypeScript components.
- **Research (licence-asset-rights):** React Email is an open-source collection of unstyled React, Tailwind, and TypeScript components for generating email HTML, with local development and export tooling. The repository and package are MIT-licensed, allowing commercial use, modification, distribution, sublicensing, and sale, subject to retaining the copyright and license notice; the sof
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 363. Inngest

- **URL:** <https://www.inngest.com/>
- **Category:** 3. Databases, Auth, Payments & SaaS Infrastructure (20). **Type:** hosted backend, database, auth, payments, or developer infrastructure service. **Owner/domain:** inngest.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Durable background jobs, event-driven queues, and step workflows.
- **Research (licence-asset-rights):** Inngest provides durable step-function and workflow orchestration, including queues, scheduling, concurrency, throttling, prioritization, and self-hosting. The SDK and platform are described as open source, but the server and CLI use SSPL with delayed Apache 2.0 publication after three years under the January 7, 2026 licensing change. Cloud is sepa
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 364. Trigger.dev

- **URL:** <https://trigger.dev/>
- **Category:** 3. Databases, Auth, Payments & SaaS Infrastructure (20). **Type:** hosted backend, database, auth, payments, or developer infrastructure service. **Owner/domain:** trigger.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Open-source background jobs platform with no serverless timeouts.
- **Research (high-priority):** Trigger.dev is a TypeScript platform for durable AI agents and workflows with retries, queues, waits, tracing, elastic scaling, and vendor-described no execution timeout. Its core is Apache-2.0 licensed and self-hostable; the Apache license requires preservation of notices and grants commercial use, but not trademark rights. Cloud Free includes $5 
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** High.

#### 365. UploadThing

- **URL:** <https://uploadthing.com/>
- **Category:** 3. Databases, Auth, Payments & SaaS Infrastructure (20). **Type:** hosted backend, database, auth, payments, or developer infrastructure service. **Owner/domain:** uploadthing.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Type-safe file uploads built specifically for full-stack TypeScript apps.
- **Research (licence-asset-rights):** UploadThing supplies TypeScript-oriented upload SDKs, components, hooks, and a hosted file-management service. The repository and SDKs are MIT licensed, including commercial use with license and copyright notices. The hosted service is separately governed by terms granting only a personal, non-assignable service license and requiring a license to p
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 366. Cloudflare R2

- **URL:** <https://developers.cloudflare.com/r2/>
- **Category:** 3. Databases, Auth, Payments & SaaS Infrastructure (20). **Type:** hosted backend, database, auth, payments, or developer infrastructure service. **Owner/domain:** developers.cloudflare.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** S3-compatible object storage with zero egress fees.
- **Research (status-redirect-anomaly):** Cloudflare R2 is object storage documented as supporting S3-compatible use and no egress charges for any storage class. It is a hosted service, not an open-source asset, and still charges for storage and Class A and B operations; Infrequent Access adds retrieval fees. The free tier applies only to Standard storage. Cloudflare announced on December 
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 367. TanStack Query

- **URL:** <https://tanstack.com/query>
- **Category:** 4. State Management, Data Fetching, Observability & Analytics (20). **Type:** frontend state, analytics, feature-management, or observability service/library. **Owner/domain:** tanstack.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Powerful asynchronous state management, caching, and data fetching.
- **Research (licence-asset-rights):** TanStack Query is a TypeScript/JavaScript server-state library with caching, refetching, deduplication, pagination, mutations, background updates, and framework integrations for React, Solid, Svelte, and Vue. The repository and query packages are MIT licensed, allowing commercial use, modification, distribution, and sublicensing subject to preservi
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 368. TanStack Router

- **URL:** <https://tanstack.com/router>
- **Category:** 4. State Management, Data Fetching, Observability & Analytics (20). **Type:** frontend state, analytics, feature-management, or observability service/library. **Owner/domain:** tanstack.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Fully type-safe routing library for React and Solid.
- **Research (licence-asset-rights):** TanStack Router is a client-first, server-capable router with typed routes, parameters, loaders, search-state validation, caching, prefetching, nested layouts, and error boundaries. The repository is MIT licensed, permitting commercial use, modification, distribution, and sublicensing subject to preserving notices. It is a library, not a hosted rou
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 369. tRPC

- **URL:** <https://trpc.io/>
- **Category:** 4. State Management, Data Fetching, Observability & Analytics (20). **Type:** frontend state, analytics, feature-management, or observability service/library. **Owner/domain:** trpc.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** End-to-end typesafe APIs without code generation or schemas.
- **Research (licence-asset-rights):** tRPC is an open-source TypeScript library for building and consuming end-to-end type-safe APIs without schemas or code generation. The repository and evidenced packages are MIT-licensed, permitting use, modification, and distribution with the notice retained. The core library is software, not a hosted API or required paid service. A secondary sourc
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 370. Zustand

- **URL:** <https://zustand-demo.pmnd.rs/>
- **Category:** 4. State Management, Data Fetching, Observability & Analytics (20). **Type:** frontend state, analytics, feature-management, or observability service/library. **Owner/domain:** zustand-demo.pmnd.rs.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Small, fast, and scalable bearbones state management for React.
- **Research (licence-asset-rights):** Zustand is a small React state-management library using hooks and simplified flux principles. The repository is MIT-licensed, so the core code may be used, modified, and distributed with the licence notice retained. It is installed as a package and is not a hosted service or API. Documentation identifies optional devtools, persistence, Redux-style 
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 371. Jotai

- **URL:** <https://jotai.org/>
- **Category:** 4. State Management, Data Fetching, Observability & Analytics (20). **Type:** frontend state, analytics, feature-management, or observability service/library. **Owner/domain:** jotai.org.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Primitive and flexible atomic state management for React.
- **Research (licence-asset-rights):** Jotai is an MIT-licensed React state-management library with an atomic model, a small core API, and utilities and extensions. The core package is distributed through npm and is not a hosted service or API. Official documentation says it supports React 18 and later, while the repository evidence identifies the current v3 line and a store usable outs
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 372. XState

- **URL:** <https://stately.ai/docs/xstate>
- **Category:** 4. State Management, Data Fetching, Observability & Analytics (20). **Type:** frontend state, analytics, feature-management, or observability service/library. **Owner/domain:** stately.ai.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** JavaScript/TypeScript finite state machines and actor-model orchestration.
- **Research (licence-asset-rights):** XState is an MIT-licensed JavaScript and TypeScript library for event-driven state machines, statecharts, actors, and application orchestration. The npm package is open-source software and does not require Stately Studio. Stately Studio is a separate hosted visual platform: its free tier provides public projects and machines, while private projects
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 373. Valtio

- **URL:** <https://valtio.dev/>
- **Category:** 4. State Management, Data Fetching, Observability & Analytics (20). **Type:** frontend state, analytics, feature-management, or observability service/library. **Owner/domain:** valtio.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Proxy-based state management making React state simple and mutable-feeling.
- **Research (licence-asset-rights):** Valtio is an MIT-licensed JavaScript and TypeScript library that turns objects into self-aware proxies, supporting mutable-feeling state in React and vanilla JavaScript. The core package is distributed through npm and is not a hosted service or API. Valtio v2 requires React 18 or later for its React integration, although vanilla use is supported. T
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 374. nuqs

- **URL:** <https://nuqs.47ng.com/>
- **Category:** 4. State Management, Data Fetching, Observability & Analytics (20). **Type:** frontend state, analytics, feature-management, or observability service/library. **Owner/domain:** nuqs.47ng.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Type-safe URL search params state manager for React and Next.js.
- **Research (status-redirect-anomaly):** Landing: https://nuqs.dev/. nuqs is an MIT-licensed React library that stores typed application state in URL query parameters. Its evidence covers Next.js, plain React, Remix, React Router, TanStack Router, and custom-router adapters, with built-in parsers and server-cache support. The package is client or application code, not a hosted API or paid
- **Visible licence/access evidence:** The page describes the project as open source
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 375. Sentry

- **URL:** <https://sentry.io/>
- **Category:** 4. State Management, Data Fetching, Observability & Analytics (20). **Type:** frontend state, analytics, feature-management, or observability service/library. **Owner/domain:** sentry.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Real-time application error tracking, tracing, and session replay.
- **Research (licence-asset-rights):** Sentry is a debugging platform for error monitoring and performance monitoring, with tracing and related telemetry capabilities. Its self-hosted repository uses the Functional Source License 1.1 with an Apache 2.0 future license; this is not OSI-approved and restricts competing commercial uses during the two-year period. SDKs are generally MIT-lice
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 376. PostHog

- **URL:** <https://posthog.com/>
- **Category:** 4. State Management, Data Fetching, Observability & Analytics (20). **Type:** frontend state, analytics, feature-management, or observability service/library. **Owner/domain:** posthog.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Open-source product analytics, session replay, feature flags, and A/B testing.
- **Research (licence-asset-rights):** PostHog provides analytics, session replay, feature flags, experiments, error tracking and related products through PostHog Cloud and self-hosting. Repository content outside ee/ is MIT-licensed, while ee/ has a separate license and third-party components retain their original licenses. Cloud use is governed by PostHog’s Terms, including free and p
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 377. Plausible Analytics

- **URL:** <https://plausible.io/>
- **Category:** 4. State Management, Data Fetching, Observability & Analytics (20). **Type:** frontend state, analytics, feature-management, or observability service/library. **Owner/domain:** plausible.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Lightweight, privacy-friendly, cookie-free web analytics.
- **Research (licence-asset-rights):** Plausible is privacy-focused web analytics marketed as cookie-free and without personal-data collection. Community Edition is free to self-host under AGPLv3, with infrastructure, backups, maintenance and uptime left to the operator; self-hosting is community-supported. Plausible Cloud is a subscription service with a 30-day no-card trial. Features 
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 378. Umami

- **URL:** <https://umami.is/>
- **Category:** 4. State Management, Data Fetching, Observability & Analytics (20). **Type:** frontend state, analytics, feature-management, or observability service/library. **Owner/domain:** umami.is.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Simple, fast, open-source self-hostable web analytics.
- **Research (licence-asset-rights):** Umami is a privacy-first web and product analytics platform supporting traffic, campaigns, events, funnels, journeys, retention, revenue, session replay and heatmaps. The self-hosted repository is MIT-licensed and free to run, subject to its software license and operating requirements. Umami Cloud is separately governed by site terms and pricing: H
- **Visible licence/access evidence:** The page describes the project as open source
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 379. OpenTelemetry

- **URL:** <https://opentelemetry.io/>
- **Category:** 4. State Management, Data Fetching, Observability & Analytics (20). **Type:** frontend state, analytics, feature-management, or observability service/library. **Owner/domain:** opentelemetry.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Vendor-neutral open standard for collecting logs, metrics, and traces.
- **Research (misclassification-misdescription):** OpenTelemetry is an open-source, vendor-neutral observability framework and toolkit for generating, collecting and exporting traces, metrics and logs through APIs, SDKs, agents and collectors. The Collector repository is Apache 2.0-licensed. OpenTelemetry is not an observability backend, storage system or visualization product; those must be suppli
- **Visible licence/access evidence:** The page describes the project as open source
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 380. Axiom

- **URL:** <https://axiom.co/>
- **Category:** 4. State Management, Data Fetching, Observability & Analytics (20). **Type:** frontend state, analytics, feature-management, or observability service/library. **Owner/domain:** axiom.co.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** High-volume serverless log management and event analytics.
- **Research (status-redirect-anomaly):** Axiom is a managed, schema-less event store and machine-data platform for logs and event analytics, with serverless and high-volume positioning. Personal is free permanently without a card, but limited to 500 GB monthly loading compute, 10 GB-hours query compute, 25 GB storage and 30-day retention. Axiom Cloud costs $25 monthly plus usage, with inc
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 381. Better Stack

- **URL:** <https://betterstack.com/>
- **Category:** 4. State Management, Data Fetching, Observability & Analytics (20). **Type:** frontend state, analytics, feature-management, or observability service/library. **Owner/domain:** betterstack.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Uptime monitoring, incident management, status pages, and log aggregation.
- **Research (paid-hosted-service):** Better Stack is a hosted platform combining uptime monitoring, on-call and incident management, status pages, logs, metrics, traces, errors, RUM, session replay, and related observability services. The evidence identifies it as subscription software, not an open-source product licence. It advertises free personal use and a 60-day guarantee for most
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 382. Checkly

- **URL:** <https://www.checklyhq.com/>
- **Category:** 4. State Management, Data Fetching, Observability & Analytics (20). **Type:** frontend state, analytics, feature-management, or observability service/library. **Owner/domain:** checklyhq.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Synthetic API and Playwright browser monitoring as code.
- **Research (paid-hosted-service):** Checkly provides hosted synthetic monitoring using API checks and browser checks built around Playwright, with monitoring-as-code through its JavaScript/TypeScript CLI and support for cloud or private locations. The CLI is Apache-2.0 licensed; the hosted service is governed by Checkly’s terms and is not thereby open source. The free Hobby plan incl
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 383. Grafana

- **URL:** <https://grafana.com/>
- **Category:** 4. State Management, Data Fetching, Observability & Analytics (20). **Type:** frontend state, analytics, feature-management, or observability service/library. **Owner/domain:** grafana.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Open-source observability dashboards for metrics, logs, and traces.
- **Research (licence-asset-rights):** Grafana is an observability and visualization product for metrics, logs, and traces, with self-hosted Grafana OSS distributed under AGPL-3.0-only. Grafana OSS is free to download, but users supply servers, databases, staffing, upgrades, and operations. Grafana Cloud is a separate managed service with a free, usage-limited tier, paid Pro usage-based
- **Visible licence/access evidence:** The page describes the project as open source
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 384. Dub.co

- **URL:** <https://dub.co/>
- **Category:** 4. State Management, Data Fetching, Observability & Analytics (20). **Type:** frontend state, analytics, feature-management, or observability service/library. **Owner/domain:** dub.co.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Open-source link attribution, short links, and conversion tracking platform.
- **Research (licence-asset-rights):** Dub is a link-attribution platform for short links, conversion tracking, and affiliate or partner programs, available as hosted Dub Links and Dub Partners and as self-hosted software. The repository is predominantly AGPLv3, but specified enterprise directories use a separate licence and third-party components retain their original licences. Self-ho
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 385. Statsig

- **URL:** <https://www.statsig.com/>
- **Category:** 4. State Management, Data Fetching, Observability & Analytics (20). **Type:** frontend state, analytics, feature-management, or observability service/library. **Owner/domain:** statsig.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Feature flagging, experimentation, and product analytics platform.
- **Research (status-redirect-anomaly):** Statsig provides feature flags and configuration, experimentation, product and web analytics, session replay, and related product-development tooling. Its server-core repository is ISC licensed, but the hosted Statsig services remain proprietary and its terms restrict modification, reverse engineering, and redistribution. The Developer plan include
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 386. Unleash

- **URL:** <https://www.getunleash.io/>
- **Category:** 4. State Management, Data Fetching, Observability & Analytics (20). **Type:** frontend state, analytics, feature-management, or observability service/library. **Owner/domain:** getunleash.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Open-source enterprise feature management and progressive rollout platform.
- **Research (licence-asset-rights):** Unleash provides feature management, progressive rollout, experimentation, and FeatureOps through self-hosted or cloud deployment. Unleash OSS is free to self-host; the server source and unleash-server package are AGPLv3 from version 8.0.0, while earlier versions were Apache-2.0 and official Docker images are Apache-2.0. OSS has a core feature set 
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 387. Bun

- **URL:** <https://bun.sh/>
- **Category:** 5. CLI Tools, Git, Build Systems & Core Reference Docs (20). **Type:** developer tool, CLI, runtime, platform, or reference site. **Owner/domain:** bun.sh.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** All-in-one ultra-fast JavaScript runtime, bundler, test runner, and package manager.
- **Research (licence-asset-rights):** Bun is an all-in-one JavaScript and TypeScript toolkit providing a runtime, package manager, test runner, and bundler in one executable. Bun itself is MIT-licensed. Its statically linked JavaScriptCore and WebKit components are LGPL-2 licensed, creating relinking and object-file obligations for distributed binaries. The project was acquired by Anth
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 388. Deno

- **URL:** <https://deno.com/>
- **Category:** 5. CLI Tools, Git, Build Systems & Core Reference Docs (20). **Type:** developer tool, CLI, runtime, platform, or reference site. **Owner/domain:** deno.com.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Secure, batteries-included TypeScript and JavaScript runtime with built-in tooling.
- **Research (high-priority):** Deno is an MIT-licensed JavaScript, TypeScript, and WebAssembly runtime with secure defaults and built-in package management, testing, formatting, linting, task, type-checking, and coverage tools. Deno Deploy is a separate hosted product: listed plans are Free, Pro at $20/month, Builder at $200/month, and Enterprise custom, with usage limits and ov
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** High.

#### 389. pnpm

- **URL:** <https://pnpm.io/>
- **Category:** 5. CLI Tools, Git, Build Systems & Core Reference Docs (20). **Type:** developer tool, CLI, runtime, platform, or reference site. **Owner/domain:** pnpm.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Fast, disk-space-efficient Node.js package manager with strict dependency resolution.
- **Research (licence-asset-rights):** pnpm is an MIT-licensed Node.js package manager using a content-addressable store, linked node_modules, strict package access, and a lockfile for deterministic resolution. The project advertises speed and disk savings, but “up to 2x faster” is a project claim rather than a universal result. The repository metadata separately states that the pnpr/ d
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 390. Turborepo

- **URL:** <https://turbo.build/repo>
- **Category:** 5. CLI Tools, Git, Build Systems & Core Reference Docs (20). **Type:** developer tool, CLI, runtime, platform, or reference site. **Owner/domain:** turbo.build.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** High-performance build system and remote caching for JS/TS monorepos.
- **Research (licence-asset-rights):** Turborepo is a build system for JavaScript and TypeScript repositories, including monorepos and single-package workspaces. The core repository is MIT-licensed. Version 2.0, released June 4, 2024, states that licensing was upgraded to MIT and added a long-term-support policy. The evidence identifies telemetry collection and an opt-out, but does not 
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 391. Nx

- **URL:** <https://nx.dev/>
- **Category:** 5. CLI Tools, Git, Build Systems & Core Reference Docs (20). **Type:** developer tool, CLI, runtime, platform, or reference site. **Owner/domain:** nx.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Smart, extensible monorepo build system and CI orchestration platform.
- **Research (paid-hosted-service):** Nx is an MIT-licensed monorepo tool for TypeScript and polyglot codebases with affected-task execution, caching, extensibility, and integrated CI. Nx Core provides local caching; Nx Cloud adds shared remote caching and hosted CI. Nx Cloud’s free offering includes up to $30 of usage, while the listed pay-as-you-go plan starts at $99/month. Hosted CI
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 392. Mise

- **URL:** <https://mise.jdx.dev/>
- **Category:** 5. CLI Tools, Git, Build Systems & Core Reference Docs (20). **Type:** developer tool, CLI, runtime, platform, or reference site. **Owner/domain:** mise.jdx.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Polyglot dev tool version manager, environment manager, and task runner.
- **Research (misclassification-misdescription):** mise is a free, MIT-licensed CLI that installs and selects development tools, loads environment variables, and runs project tasks from mise.toml across shells, editors, and CI. It can also bootstrap packages, dotfiles, and services. The registry covers more than 1,000 tools and can use GitHub releases, Aqua, Cargo, npm, and PyPI backends, but tool 
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 393. Starship

- **URL:** <https://starship.rs/>
- **Category:** 5. CLI Tools, Git, Build Systems & Core Reference Docs (20). **Type:** developer tool, CLI, runtime, platform, or reference site. **Owner/domain:** starship.rs.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Minimal, blazing-fast, customizable cross-shell terminal prompt.
- **Research (licence-asset-rights):** Starship is an open-source cross-shell prompt implemented in Rust, with documented support for many shells and operating systems. The repository and package metadata identify the code as ISC-licensed; the ISC text permits use, copying, modification, and distribution with the notice retained, without warranty. Installation requires a Nerd Font, whic
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 394. Ghostty

- **URL:** <https://ghostty.org/>
- **Category:** 5. CLI Tools, Git, Build Systems & Core Reference Docs (20). **Type:** developer tool, CLI, runtime, platform, or reference site. **Owner/domain:** ghostty.org.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Fast, native, GPU-accelerated cross-platform terminal emulator.
- **Research (status-redirect-anomaly):** Ghostty is a native, GPU-accelerated, cross-platform terminal emulator, and its repository also exposes libghostty for embedding terminal functionality. The code is MIT-licensed, permitting commercial use, modification, distribution, and sublicensing subject to the notice and warranty disclaimer. The download page lists version 1.4.0, with macOS re
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 395. Warp Terminal

- **URL:** <https://www.warp.dev/>
- **Category:** 5. CLI Tools, Git, Build Systems & Core Reference Docs (20). **Type:** developer tool, CLI, runtime, platform, or reference site. **Owner/domain:** warp.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Modern Rust-based terminal with AI command search and block-based output.
- **Research (high-priority):** Warp is an open-source Rust agentic development environment combining a terminal, editor, agents, and UI framework. Most repository code is AGPLv3, while the warpui and warpui_core crates are MIT-licensed. Warp separately offers hosted cloud features and self-hosting; the cited free plan includes core terminal features, limited cloud-agent access, 
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** High.

#### 396. Lazygit

- **URL:** <https://github.com/jesseduffield/lazygit>
- **Category:** 5. CLI Tools, Git, Build Systems & Core Reference Docs (20). **Type:** developer tool, CLI, runtime, platform, or reference site. **Owner/domain:** jesseduffield/lazygit.
- **Batch check:** destination page returned in the 10+7 follow-up batches.
- **Specific finding:** Live MIT terminal UI for Git commands, active in December 2026. Optional developer productivity aid, not a required tool or ForgeKit runtime component. Repository metadata: MIT; pushed 2026-12-19.
- **Purpose:** Fast terminal UI for interactive Git staging, rebasing, and branch management.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 397. GitHub CLI (`gh`)

- **URL:** <https://cli.github.com/>
- **Category:** 5. CLI Tools, Git, Build Systems & Core Reference Docs (20). **Type:** developer tool, CLI, runtime, platform, or reference site. **Owner/domain:** cli.github.com.
- **Batch check:** destination page returned in the 10+7 follow-up batches.
- **Specific finding:** Live official GitHub CLI site; describes gh as free and open source with workflows for issues, PRs, checks, releases and repositories. Optional GitHub-specific CLI; do not make it a prerequisite for the agent-neutral guide.
- **Purpose:** Official CLI for managing GitHub PRs, issues, releases, and Actions from the terminal.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 398. ripgrep (`rg`)

- **URL:** <https://github.com/BurntSushi/ripgrep>
- **Category:** 5. CLI Tools, Git, Build Systems & Core Reference Docs (20). **Type:** developer tool, CLI, runtime, platform, or reference site. **Owner/domain:** BurntSushi/ripgrep.
- **Batch check:** destination page returned in the 10+7 follow-up batches.
- **Specific finding:** Live, actively maintained fast recursive search tool; README says dual-licensed MIT OR Unlicense, while GitHub API reports Unlicense metadata. Record both signals and verify the root licence text rather than relying on API metadata alone. Repository metadata: GitHub API says Unlicense; README says MIT OR Unlicense; pushed 2026-11-24.
- **Purpose:** Blazing-fast recursive regex code search tool that respects `.gitignore`.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 399. fd

- **URL:** <https://github.com/sharkdp/fd>
- **Category:** 5. CLI Tools, Git, Build Systems & Core Reference Docs (20). **Type:** developer tool, CLI, runtime, platform, or reference site. **Owner/domain:** sharkdp/fd.
- **Batch check:** destination page returned in the 10+7 follow-up batches.
- **Specific finding:** Live Apache-2.0 CLI for intuitive filesystem search, active in December 2026. Optional local development aid; not required by ForgeKit. Repository metadata: Apache-2.0; pushed 2026-12-13.
- **Purpose:** Simple, fast, user-friendly alternative to the Unix `find` command.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 400. fzf

- **URL:** <https://github.com/junegunn/fzf>
- **Category:** 5. CLI Tools, Git, Build Systems & Core Reference Docs (20). **Type:** developer tool, CLI, runtime, platform, or reference site. **Owner/domain:** junegunn/fzf.
- **Batch check:** destination page returned in the 10+7 follow-up batches.
- **Specific finding:** Live MIT fuzzy finder/terminal toolkit, actively maintained in December 2026. Optional developer productivity aid; not required by ForgeKit. Repository metadata: MIT; pushed 2026-12-19.
- **Purpose:** General-purpose command-line fuzzy finder for files, history, and processes.
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Third-party repository content and dependencies should be reviewed before enabling an agent to use it.
- **Confidence:** high.

#### 401. jq

- **URL:** <https://jqlang.org/>
- **Category:** 5. CLI Tools, Git, Build Systems & Core Reference Docs (20). **Type:** developer tool, CLI, runtime, platform, or reference site. **Owner/domain:** jqlang.org.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Lightweight and flexible command-line JSON processor.
- **Research (licence-asset-rights):** jq is a portable C command-line JSON processor with zero runtime dependencies and standalone binaries for Linux, macOS, and Windows. Its code is MIT-licensed; documentation is CC BY 3.0, requiring attribution, a license link, and change indication while allowing commercial reuse and adaptation. The distribution also includes decNumber code under an
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 402. MDN Web Docs

- **URL:** <https://developer.mozilla.org/>
- **Category:** 5. CLI Tools, Git, Build Systems & Core Reference Docs (20). **Type:** developer tool, CLI, runtime, platform, or reference site. **Owner/domain:** developer.mozilla.org.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Authoritative documentation for HTML, CSS, JavaScript, and Web APIs.
- **Research (licence-asset-rights):** MDN Web Docs provides documentation for HTML, CSS, JavaScript, and Web APIs, with a free core site and a separate MDN Plus subscription offering premium features such as Updates, Collections, and Offline access. Unless otherwise indicated, prose is CC BY-SA 2.5 or later and requires attribution to Mozilla Contributors with share-alike treatment; co
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 403. web.dev

- **URL:** <https://web.dev/>
- **Category:** 5. CLI Tools, Git, Build Systems & Core Reference Docs (20). **Type:** developer tool, CLI, runtime, platform, or reference site. **Owner/domain:** web.dev.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Google's engineering guides on modern web performance, accessibility, and PWAs.
- **Research (status-redirect-anomaly):** web.dev is a Google Chrome Developer Relations guidance site covering web performance, accessibility, security, and related development topics. The cited repository is archived and read-only, with migration to a new platform and no further pull-request merges; this is a maintenance change dated in the repository evidence, while the infrastructure m
- **Visible licence/access evidence:** MIT licence/license is stated or linked on the page
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 404. DevDocs

- **URL:** <https://devdocs.io/>
- **Category:** 5. CLI Tools, Git, Build Systems & Core Reference Docs (20). **Type:** developer tool, CLI, runtime, platform, or reference site. **Owner/domain:** devdocs.io.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Fast, offline-capable unified search interface across 100+ API documentations.
- **Research (licence-asset-rights):** DevDocs is a free, open-source API documentation browser combining many documentation sets with search and offline support; the hosted version is recommended and the repository says it works offline. Its software is licensed under MPL 2.0, with attribution and trademark restrictions in the copyright notice. The documentation content itself may carr
- **Visible licence/access evidence:** The page describes the project as open source
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 405. Roadmap.sh

- **URL:** <https://roadmap.sh/>
- **Category:** 5. CLI Tools, Git, Build Systems & Core Reference Docs (20). **Type:** developer tool, CLI, runtime, platform, or reference site. **Owner/domain:** roadmap.sh.
- **Page check:** accessible in the existing first-pass capture.
- **Purpose:** Community-created interactive learning roadmaps for software engineering roles.
- **Research (licence-asset-rights):** Roadmap.sh provides community-curated role- and skill-based roadmaps, study plans, resources, interactive progress tracking, and contributions. The repository’s stated licence says its text, images, project files, and image content are protected by copyright and generally limited to personal use; republication or redistribution requires prior conse
- **Visible licence/access evidence:** Not stated on the audited page.
- **ForgeKit relevance:** Potential Forgekit integration or infrastructure dependency; API, account, cost, privacy, and vendor-policy review is required.
- **Caution:** Account requirements, quotas, pricing, privacy terms, or vendor policy may apply.
- **Confidence:** high.

#### 406. Patterns.dev

- **URL:** <https://www.patterns.dev/>
- **Category:** 5. CLI Tools, Git, Build Systems & Core Reference Docs (20). **Type:** web development patterns/reference site. **Owner/domain:** not confirmed.
- **Page check:** unclear in the first pass; see manual review record where applicable.
- **Purpose:** Free online book on modern design, rendering, and performance patterns for web apps.
- **Research (licence-asset-rights):** Patterns.dev is a free online resource and book covering JavaScript, React, Vue, design, rendering, and performance patterns, with practical examples and animations. Free access to the site does not establish unrestricted reuse. The cited licence evidence identifies the book material as CC BY-NC 4.0: attribution, licence linking, and change indicat
- **Manual recheck:** Patterns.dev remains available as a free JavaScript, React, Vue, design, rendering and performance pattern resource. It now also exposes a separate AI skills catalogue listing 58 skills across JS, React and Vue. Keep the original as a live learning reference; assess any individual skill separately before adoption.
- **Visible licence/access evidence:** Unknown because the page could not be verified.
- **ForgeKit relevance:** Useful technical reference for Forgekit implementation decisions; it is not itself an integration.
- **Caution:** Audit fetch returned no usable page content; retry or browser verification is needed.
- **Confidence:** high.

## Historical references carried forward from the 16 December 2026 archive

### 7. Dated reference-catalogue review — 12 December 2026

This heading is retained as a stable compatibility anchor for existing internal links. The underlying dated notes remain in the [16 December reference archive](evidence/2026-12-16/REFERENCE-SOURCES-ARCHIVE-2026-12-16.md); the current resource assessment is maintained in this catalogue.

### 9. Owner-requested resource review — 16 December 2026

Stable compatibility anchor for the former BuildLadder and owner-shared resource review. The dated evidence remains in the [16 December reference archive](evidence/2026-12-16/REFERENCE-SOURCES-ARCHIVE-2026-12-16.md).

### Ratchet — candidate optional rule linter and hook utility

Stable compatibility anchor for the original Ratchet evaluation. See the dated [reference archive](evidence/2026-12-16/REFERENCE-SOURCES-ARCHIVE-2026-12-16.md) and the current non-adoption decision in the [repository roadmap](REPOSITORY-ROADMAP.md).

### Ratchet read-only pilot result — 16 December 2026

Stable compatibility anchor for the historical read-only pilot result. The source notes and limits remain in the [16 December reference archive](evidence/2026-12-16/REFERENCE-SOURCES-ARCHIVE-2026-12-16.md).

The entries below are 190 unique external URLs found only in the earlier reference archive. These have now been rechecked in 20 sequential batches (10 URLs per batch, with the final batch containing the remaining entries). Two formatting variants in the archived Markdown normalise to existing canonical URLs and are counted once. The page-fetch result is a reachability observation, not a guarantee of current product health, licence scope or suitability.

### General software and open-source discovery (4)

- **GitHub - sindresorhus/awesome: 😎 Awesome lists about all kinds of interesting topics [NOTE: Pull requests are temporarily disabled until I have a chance to catch up with the existing ones]** — <https://github.com/sindresorhus/awesome>. **Recheck:** page record returned. Evidence: BranchesTags ## Latest commit ## History 1,209 Commits ## Folders and files ## Repository files navigation Check out my macOS app ## Supercharge Elevate your Mac experien.
- **GitHub - awesome-selfhosted/awesome-selfhosted: A list of Free Software network services and web applications which can be hosted on your own servers** — <https://github.com/awesome-selfhosted/awesome-selfhosted>. **Recheck:** page record returned. Evidence: BranchesTags ## Latest commit ## History 7,178 Commits ## Folders and files | Name | | Name | Last commit message | Last commit date | | --- | --- | --- | --- | --- | ## .
- **GitHub - punkpeye/awesome-mcp-servers: A collection of MCP servers.** — <https://github.com/punkpeye/awesome-mcp-servers>. **Recheck:** page record returned. Evidence: Skip to content Navigation Menu Sign in Products Platform GitHub Repository hosting, code review, and collaboration Copilot AI coding agent for tasks, projects, and autom.
- **GitHub - RitOnchain/awesome-free-ai-apis: Curated factory of every free AI API : 89 verified providers, 458 free models & upto 200,000 free requests a month.** — <https://github.com/RitOnchain/awesome-free-ai-apis>. **Recheck:** page record returned. Evidence: BranchesTags ## Latest commit ## History 1 Commit ## Folders and files ## Repository files navigation **🔑 Providers** · **🧠 Models** · **🤖 Claude Code** · **🚀 Quickst.

### AI agents and software engineering workflows (5)

- **5 Best GitHub Repositories for AI Agent Skills - KDnuggets** — <https://www.kdnuggets.com/5-best-github-repositories-for-ai-agent-skills>. **Recheck:** page record returned. Evidence: # 5 Best GitHub Repositories for AI Agent Skills Explore five popular AI agent skill collections that help coding agents plan, test, debug, review, and build better softw.
- **Top AI GitHub Repositories in 2026** — <https://blog.bytebytego.com/p/top-ai-github-repositories-in-2026>. **Recheck:** page record returned. Evidence: ## Give any AI agent access to Google search with SerpApi (Sponsored) Agents are smarter when they can search the web - but with SerpApi, you don’t need to reinvent the w.
- **GitHub - yamadashy/repomix: 📦 Repomix is a powerful tool that packs your entire repository into a single, AI-friendly file. Perfect for when you need to feed your codebase to Large Language Models (LLMs) or other AI tools like Claude, ChatGPT, DeepSeek, Perplexity, Gemini, Gemma, Llama, Grok, and more.** — <https://github.com/yamadashy/repomix>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation Special thanks to: ### CodeRabbit | AI Code Reviews Cut code review time & bugs in half, instantly. --- **Pack your codebase i.
- **GitHub - JuliusBrussee/caveman: why use many token when few token do trick. Skill + local proxy for coding agents: shorter answers, smaller tool output, every original recoverable.** — <https://github.com/juliusbrussee/caveman>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation ## New: Caveman Code. Free. **21% less than Codex per solved task on Terminal-Bench 4.** Same model on both sides. | | | | ---.
- **GitHub - morluto/rea: Reverse engineer anything, Reimagine everything. RE anything from app behavior down to native binaries.   Discord:                  https://discord.gg/reatools** — <https://github.com/morluto/rea>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation # REA: Reverse Engineer Anything **See a feature you like. Understand how it works, down to the binary level.** Ask your codin.

### Browser, web research and API resources (2)

- **GitHub - browser-use/browser-use: Stealth browser infrastructure for AI agents. 90.5% through bot walls on Stealth Bench V2, #1 of 7.** — <https://github.com/browser-use/browser-use>. **Recheck:** page record returned. Evidence: BranchesTags ## Latest commit ## History 11,170 Commits ## Folders and files ## Repository files navigation --- **Browser Use is stealth browser infrastructure for AI age.
- **SerpApi: Google Search API** — <https://serpapi.com/>. **Recheck:** page record returned. Evidence: * APIs * Integrations * Features * Pricing * Use Cases * Team * Careers * FAQ * Contact Us Sign In Register ##### Pricing Choose the plan that suits you best. * Standard .

### Framework-specific discovery (optional only) (1)

- **A collection of web projects made with Svelte – Websites, Components, Frameworks, Apps and more!** — <https://madewithsvelte.com/>. **Recheck:** page record returned. Evidence: * SveltePlot Plotting Framework 2.053 * Runed Collection of Utilities based on Svelte Runes 10.214 * shadcn-svelte UI Component Library 20.412 7.947 8 bawkterm Desktop Cl.

### 2. MCP service endpoints referenced in the ForgeKit setup (3)

- **Context7 remote MCP OAuth endpoint for library/framework documentation retrieval.** — <https://mcp.context7.com/mcp/oauth>. **Recheck:** no usable page record returned. Evidence: No usable page record returned by fetch.. No result is not evidence of a dead endpoint; this includes remote MCP/API URLs that are not ordinary webpages. Direct fetch returned no ordinary page record; verify the endpoint through the provider's official client documentation, not a browser-page test.
- **GitHub's documented read-only remote MCP endpoint example for Copilot cloud agent repository configuration.** — <https://api.githubcopilot.com/mcp/readonly>. **Recheck:** no usable page record returned. Evidence: No usable page record returned by fetch.. No result is not evidence of a dead endpoint; this includes remote MCP/API URLs that are not ordinary webpages. Direct fetch returned no ordinary page record; verify the endpoint through the provider's official client documentation, not a browser-page test.
- **Cloudflare's own MCP servers** — <https://mcp.cloudflare.com/mcp>. **Recheck:** page record returned. Resolved destination: <https://developers.cloudflare.com/agents/model-context-protocol/cloudflare/servers-for-cloudflare/>. Evidence: # Cloudflare's own MCP servers Cloudflare runs a catalog of managed remote MCP servers which you can connect to using OAuth on clients like Claude ↗︎, Windsurf ↗︎, our ow.

### 3. Official documentation for verifying integrations and services (6)

- **Set Up OAuth - Context7 MCP** — <https://context7.com/docs/howto/oauth>. **Recheck:** page record returned. Evidence: Note OAuth is only available for remote HTTP connections. For local MCP connections using stdio transport, use API key authentication instead. Context7 MCP server support.
- **MCP Clients - Context7 MCP** — <https://context7.com/docs/resources/all-clients>. **Recheck:** page record returned. Evidence: Context7 supports all MCP clients. Below are configuration examples for popular clients. If your client isn’t listed, check its documentation for MCP server installation..
- **Model Context Protocol (MCP) - GitHub Docs** — <https://docs.github.com/en/copilot/concepts/customizations/mcp>. **Recheck:** page record returned. Evidence: # Model Context Protocol (MCP) Connect Copilot to external tools and data through Model Context Protocol (MCP) servers. ## In this article ## Overview of Model Context Pr.
- **Configure MCP servers for your repository - GitHub Docs** — <https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/configure-mcp-servers>. **Recheck:** page record returned. Evidence: ## Prerequisite Before setting up MCP servers for your repository, read Model Context Protocol (MCP). ## Introduction As a repository administrator, you can configure MCP.
- **Cloudflare's own MCP servers** — <https://developers.cloudflare.com/agents/model-context-protocol/cloudflare/servers-for-cloudflare/>. **Recheck:** page record returned. Evidence: # Cloudflare's own MCP servers Cloudflare runs a catalog of managed remote MCP servers which you can connect to using OAuth on clients like Claude ↗︎, Windsurf ↗︎, our ow.
- **Google Search Engine Results API - SerpApi** — <https://serpapi.com/search-api>. **Recheck:** page record returned. Evidence: # Google Search Engine Results API Our Google Search API allows you to scrape results from the Google search page. The API endpoint is ``` https://serpapi.com/search?engi.

### 6. Additional official references used for the ForgeKit CI audit (4)

- **SHA-256 Git repositories are now in public preview** — <https://blog.github.com/changelog/2026-12-03-sha-256-git-repositories-are-now-in-public-preview/>. **Recheck:** page record returned. Evidence: Back to changelog Release December 3, 20261 minute read # SHA-256 Git repositories are now in public preview Support for Git repositories that use SHA-256 is now availabl.
- **REST API endpoints for repositories - GitHub Docs** — <https://docs.github.com/en/rest/repos/repos#get-the-hash-algorithm-for-a-repository>. **Recheck:** page record returned. Evidence: # REST API endpoints for repositories Use the REST API to manage repositories on GitHub. ## List organization repositories Lists repositories for the specified organizati.
- **GitHub - actions/checkout: Action for checking out a repo** — <https://github.com/actions/checkout>. **Recheck:** page record returned. Evidence: Use this GitHub action with your project Add this Action to an existing workflow or create a new one View on Marketplace BranchesTags ## Repository files navigation # Che.
- **GitHub - actions/setup-python: Set up your GitHub Actions workflow with a specific version of Python** — <https://github.com/actions/setup-python>. **Recheck:** page record returned. Evidence: Use this GitHub action with your project Add this Action to an existing workflow or create a new one View on Marketplace BranchesTags ## Latest commit ## History 537 Comm.

### MCP endpoints and official documentation (1)

- **GitHub Copilot MCP documentation** — <https://api.githubcopilot.com/mcp/>. **Recheck:** no usable page record returned. Evidence: No usable page record returned by fetch.. No result is not evidence of a dead endpoint; this includes remote MCP/API URLs that are not ordinary webpages. Direct fetch returned no ordinary page record; verify the endpoint through the provider's official client documentation, not a browser-page test.

### Cross-agent formats, skills and portability (9)

- **GitHub - agentsmd/agents.md: AGENTS.md — a simple, open format for guiding coding agents** — <https://github.com/agentsmd/agents.md>. **Recheck:** page record returned. Evidence: BranchesTags ## Latest commit ## History 38 Commits ## Folders and files ## Repository files navigation # AGENTS.md AGENTS.md is a simple, open format for guiding coding .
- **AGENTS.md** — <https://agents.md>. **Recheck:** page record returned. Evidence: ## Why AGENTS.md? README.md files are for humans: quick starts, project descriptions, and contribution guidelines. AGENTS.md complements this by containing the extra, som.
- **GitHub - agentskills/agentskills: Specification and documentation for Agent Skills** — <https://github.com/agentskills/agentskills>. **Recheck:** page record returned. Evidence: BranchesTags ## Latest commit ## History 147 Commits ## Folders and files | Name | | Name | Last commit message | Last commit date | | --- | --- | --- | --- | --- | ## Re.
- **agentskills/docs/LICENSE at main · agentskills/agentskills** — <https://github.com/agentskills/agentskills/blob/main/docs/LICENSE>. **Recheck:** page record returned. Evidence: ## Repository navigation ## Expand file tree / Copy path # LICENSE More file actions 395 lines (305 loc) · 18.2 KB / Copy path # LICENSE ## File metadata and controls 395.
- **GitHub - mgechev/skills-best-practices: Write professional-grade skills for agents, validate them using LLMs, and maintain a lean context window.** — <https://github.com/mgechev/skills-best-practices>. **Recheck:** page record returned. Evidence: BranchesTags ## Latest commit ## History 8 Commits ## Folders and files | Name | | Name | Last commit message | Last commit date | | --- | --- | --- | --- | --- | ## Repo.
- **skills/LICENSE at main · vercel-labs/skills** — <https://github.com/vercel-labs/skills/blob/main/LICENSE>. **Recheck:** page record returned. Evidence: Skip to content Navigation Menu Sign in Products Platform GitHub Repository hosting, code review, and collaboration Copilot AI coding agent for tasks, projects, and autom.
- **GitHub - VoltAgent/claude-code-skills: Claude Code skills: a curated collection of 1000+ agent skills from official dev teams and the community, compatible with Claude Code, Codex, Gemini CLI, Cursor, and more.** — <https://github.com/VoltAgent/awesome-agent-skills>. **Recheck:** page record returned. Resolved destination: <https://github.com/VoltAgent/claude-code-skills>. Evidence: BranchesTags ## Latest commit ## History 1,441 Commits ## Folders and files | Name | | Name | Last commit message | Last commit date | | --- | --- | --- | --- | --- | ## .
- **claude-code-skills/LICENSE at main · VoltAgent/claude-code-skills** — <https://github.com/VoltAgent/awesome-agent-skills/blob/main/LICENSE>. **Recheck:** page record returned. Resolved destination: <https://github.com/VoltAgent/claude-code-skills/blob/main/LICENSE>. Evidence: Skip to content Navigation Menu Sign in Products Platform GitHub Repository hosting, code review, and collaboration Copilot AI coding agent for tasks, projects, and autom.
- **Agentic Awesome Skills | AI Skills & AAS Core** — <https://aaskills.tech/>. **Recheck:** page record returned. Evidence: # Agentic Awesome Skills ## About Agentic Awesome Skills Agentic Awesome Skills (AAS), formerly Antigravity Awesome Skills, is an open-source library of reusable SKILL.md.

### Research, documentation and context packing (9)

- **GitHub - upstash/context7: Context7 Platform -- Up-to-date docs for AI agents** — <https://github.com/upstash/context7>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation # Context7 - Up-to-date Docs for AI Agents ## ❌ Without Context7 LLMs rely on outdated or generic information about the librar.
- **Context7 - Up-to-date docs for AI agents** — <https://context7.com>. **Recheck:** page record returned. Evidence: ## Explore all Libraries. Find Exactly What You Need. Powered by Upstash Redis Search | Name | Source | Benchmark | Snippets | Update | Trust | | --- | --- | --- | --- | .
- **Repomix | Pack your codebase into AI-friendly formats** — <https://repomix.com>. **Recheck:** page record returned. Evidence: ## AI-Optimized Formats your codebase in a way that's easy for AI to understand and process. Pack your codebase into AI-friendly formats We're honored! Repomix has been n.
- **GitHub - assafelovic/gpt-researcher: An autonomous agent that conducts deep research on any data using any LLM providers** — <https://github.com/assafelovic/gpt-researcher>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation #### English | 中文 | 日本語 | 한국어 | Русский | العربية # 🔎 GPT Researcher **GPT Researcher is the first open deep research agent d.
- **GPT Researcher - Autonomous AI Research Agent** — <https://gptr.dev>. **Recheck:** page record returned. Evidence: Planner ## A research team in a single call A planner splits your question, researchers work through it in parallel, and only the passages that matter reach the writer. R.
- **GitHub - DavidAnson/markdownlint: A Node.js style checker and lint tool for Markdown/CommonMark files.** — <https://github.com/DavidAnson/markdownlint>. **Recheck:** page record returned. Evidence: BranchesTags ## Latest commit ## History 2,745 Commits ## Folders and files ## Repository files navigation # markdownlint > A Node.js style checker and lint tool for Mark.
- **GitHub - lycheeverse/lychee: ⚡ Fast, async, stream-based link checker written in Rust. Finds broken URLs and mail addresses inside Markdown, HTML, reStructuredText, websites and more!** — <https://github.com/lycheeverse/lychee>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation ⚡ A fast, async, stream-based link checker written in Rust ⚡ Finds broken hyperlinks and mail addresses in websites and Markdo.
- **lychee/LICENSE-APACHE at master · lycheeverse/lychee** — <https://github.com/lycheeverse/lychee/blob/master/LICENSE-APACHE>. **Recheck:** page record returned. Evidence: ## Repository navigation ## Expand file tree / Copy path # LICENSE-APACHE More file actions 201 lines (169 loc) · 10.6 KB / Copy path # LICENSE-APACHE ## File metadata an.
- **lychee/LICENSE-MIT at master · lycheeverse/lychee** — <https://github.com/lycheeverse/lychee/blob/master/LICENSE-MIT>. **Recheck:** page record returned. Evidence: Skip to content Navigation Menu Sign in Products Platform GitHub Repository hosting, code review, and collaboration Copilot AI coding agent for tasks, projects, and autom.

### Spec-driven development, architecture and API contracts (24)

- **GitHub - Fission-AI/OpenSpec: Spec-driven development (SDD) for AI coding assistants.** — <https://github.com/Fission-AI/OpenSpec>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation **The most loved spec framework.**Our philosophy: ``` → fluid not rigid → iterative not waterfall → easy not complex → built f.
- **OpenSpec/LICENSE at main · Fission-AI/OpenSpec** — <https://github.com/Fission-AI/OpenSpec/blob/main/LICENSE>. **Recheck:** page record returned. Evidence: Skip to content Navigation Menu Sign in Products Platform GitHub Repository hosting, code review, and collaboration Copilot AI coding agent for tasks, projects, and autom.
- **GitHub - github/spec-kit: 💫 Toolkit to help you get started with SDD or any other process!** — <https://github.com/github/spec-kit>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation # 🌱 Spec Kit ### *Build with a spec, fix a bug, or assess an idea — with your coding agent.* **English** · 简体中文 · 日本語 · 한국어 S.
- **spec-kit/LICENSE at main · github/spec-kit** — <https://github.com/github/spec-kit/blob/main/LICENSE>. **Recheck:** page record returned. Evidence: Skip to content Navigation Menu Sign in Products Platform GitHub Repository hosting, code review, and collaboration Copilot AI coding agent for tasks, projects, and autom.
- **GitHub - architecture-decision-record/architecture-decision-record: Architecture decision record (ADR) examples for software planning, IT leadership, and template documentation** — <https://github.com/joelparkerhenderson/architecture-decision-record>. **Recheck:** page record returned. Resolved destination: <https://github.com/architecture-decision-record/architecture-decision-record>. Evidence: An architecture decision record (ADR) is a document that captures an important architecture decision made along with its context and consequences. Important Do your own d.
- **Architecture Decision Record (ADR)** — <https://architecture-decision-record.github.io>. **Recheck:** page record returned. Evidence: Architecture Decision Record Home Templates Examples GitHub Links Home Templates Examples GitHub Search this site ⏎ Theme Abyss Acid Adobe Spectrum Aqua Autumn Black Bumb.
- **architecture-decision-record/LICENSE.md at 1a5978e82396cd1a394e015f3d2ec6e3b30c1691 · architecture-decision-record/architecture-decision-record** — <https://github.com/architecture-decision-record/architecture-decision-record/blob/1a5978e8/LICENSE.md>. **Recheck:** page record returned. Evidence: ## # LICENSE.md ## Latest commit ## History History 9 lines (6 loc) · 410 Bytes # LICENSE.md ## File metadata and controls 9 lines (6 loc) · 410 Bytes Raw # License For t.
- **GitHub - mermaid-js/mermaid: Generation of diagrams like flowcharts or sequence diagrams from text in a similar manner as markdown** — <https://github.com/mermaid-js/mermaid>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation Important **Mermaid v13 is a rewrite of Mermaid, and the code in this repository has a new layout.** What was one package is n.
- **Mermaid** — <https://mermaid.ai/open-source/>. **Recheck:** page record returned. Evidence: FlowchartNestedSequenceJSONArchitecture — `deploy.mmd` Try renaming “Deploy” on line 3Syntax → Rendering Flowchart… ## Works where you already write Find Mermaid support .
- **GitHub - d2lang/d2: D2 is a modern diagram scripting language that turns text to diagrams.** — <https://github.com/d2lang/d2>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation ## A modern diagram scripting language that turns text to diagrams. Docs | Cheat sheet | Comparisons | Playground Open in Play.
- **GitHub - d2lang/d2: D2 is a modern diagram scripting language that turns text to diagrams.** — <https://github.com/terrastruct/d2>. **Recheck:** page record returned. Resolved destination: <https://github.com/d2lang/d2>. Evidence: BranchesTags ## Repository files navigation ## A modern diagram scripting language that turns text to diagrams. Docs | Cheat sheet | Comparisons | Playground Open in Play.
- **GitHub - plantuml-stdlib/C4-PlantUML: C4-PlantUML combines the benefits of PlantUML and the C4 model for providing a simple way of describing and communicate software architectures** — <https://github.com/plantuml-stdlib/C4-PlantUML>. **Recheck:** page record returned. Evidence: BranchesTags ## Latest commit ## History 433 Commits ## Folders and files ## Repository files navigation # C4-PlantUML C4-PlantUML combines the benefits of PlantUML and t.
- **C4-PlantUML/LICENSE at master · plantuml-stdlib/C4-PlantUML** — <https://github.com/plantuml-stdlib/C4-PlantUML/blob/master/LICENSE>. **Recheck:** page record returned. Evidence: Skip to content Navigation Menu Sign in Products Platform GitHub Repository hosting, code review, and collaboration Copilot AI coding agent for tasks, projects, and autom.
- **GitHub - OAI/OpenAPI-Specification: The OpenAPI Specification Repository** — <https://github.com/OAI/OpenAPI-Specification>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation # The OpenAPI Specification The OpenAPI Specification is a community-driven open specification within the OpenAPI Initiative, .
- **OpenAPI Initiative** — <https://openapis.org>. **Recheck:** page record returned. Evidence: # The world's most widely used API description standard ## What is OpenAPI? The OpenAPI Specifications provide a formal standard for describing HTTP APIs. This allows peo.
- **GitHub - stoplightio/spectral: A flexible JSON/YAML linter for creating automated style guides, with baked in support for OpenAPI (v3.1, v3.0, and v2.0), Arazzo v1.0, as well as AsyncAPI v2.x.** — <https://github.com/stoplightio/spectral>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation * **Custom Rulesets**: Create custom rules to lint JSON or YAML objects * **Ready-to-use Rulesets**: Validate and lint **OpenA.
- **Spectral: Open Source API Description Linter | Stoplight** — <https://stoplight.io/spectral>. **Recheck:** page record returned. Resolved destination: <https://stoplight.io/open-source/spectral>. Evidence: **Stoplight to join SmartBear!** As a part of SmartBear, we are excited to offer a world-class API solution for all developers' needs. Learn More # Spectral An open-sour.
- **agent-skills/LICENSE at main · addyosmani/agent-skills** — <https://github.com/addyosmani/agent-skills/blob/main/LICENSE>. **Recheck:** page record returned. Evidence: Skip to content Navigation Menu Sign in Products Platform GitHub Repository hosting, code review, and collaboration Copilot AI coding agent for tasks, projects, and autom.
- **superpowers/LICENSE at main · obra/superpowers** — <https://github.com/obra/superpowers/blob/main/LICENSE>. **Recheck:** page record returned. Evidence: Skip to content Navigation Menu Sign in Products Platform GitHub Repository hosting, code review, and collaboration Copilot AI coding agent for tasks, projects, and autom.
- **GitHub - bmad-code-org/BMAD-METHOD: Breakthrough Method for Agile Ai Driven Development** — <https://github.com/bmad-code-org/BMAD-METHOD>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation **Agile Ai Driven Development — turn an idea or change request into working software without giving up the thinking.** Ai Driv.
- **Build Software with BMad** — <https://docs.bmad-method.org/>. **Recheck:** page record returned. Evidence: # Turn ideas into software. At any scale. Think it through, then build it. You make the calls, so you understand what you ship. Meet the BMad Agent Install BMad BMad adds.
- **BMAD-METHOD/LICENSE at main · bmad-code-org/BMAD-METHOD** — <https://github.com/bmad-code-org/BMAD-METHOD/blob/main/LICENSE>. **Recheck:** page record returned. Evidence: ## Repository navigation ## Expand file tree / Copy path # LICENSE More file actions 30 lines (24 loc) · 1.54 KB / Copy path # LICENSE ## File metadata and controls 30 li.
- **ECC | The #1 agentic engineering toolkit** — <https://ecc.tools>. **Recheck:** page record returned. Evidence: The #1 agentic engineering toolkit # The operating layer *for agent harnesses.* Skills, memory, planning and security. Give your coding agents a shared way to work, acros.
- **GitHub - azalio/map-framework: Plan-then-build AI coding for Claude Code & Codex CLI — you approve the plan before the model writes a line of code. SPEC → PLAN → TEST → CODE → REVIEW → LEARN** — <https://github.com/azalio/map-framework>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation After `mapify upgrade`, Claude can invoke any MAP skill through the Skill tool on your behalf except `/map-release`, which rem.

### Debugging, structural search and verification (11)

- **GitHub - ast-grep/ast-grep: ⚡A CLI tool for code structural search, lint and rewriting. Written in Rust** — <https://github.com/ast-grep/ast-grep>. **Recheck:** page record returned. Evidence: BranchesTags ## Latest commit ## History 4,553 Commits ## Folders and files ## Repository files navigation ## ast-grep(sg) ast-grep(sg) is a CLI tool for code structural .
- **ast-grep | structural search/rewrite tool for many languages** — <https://ast-grep.github.io/>. **Recheck:** page record returned. Evidence: ## Performant Blazing fast search and replace across thousands of source code files, powered by parallel Rust. ast-grep(sg) is a fast and polyglot tool for code structura.
- **GitHub - ast-grep/agent-skill** — <https://github.com/ast-grep/agent-skill>. **Recheck:** page record returned. Evidence: BranchesTags ## Latest commit ## History 21 Commits ## Folders and files | Name | | Name | Last commit message | Last commit date | | --- | --- | --- | --- | --- | ## Rep.
- **GitHub - ast-grep/ast-grep-mcp** — <https://github.com/ast-grep/ast-grep-mcp>. **Recheck:** page record returned. Evidence: BranchesTags ## Latest commit ## History 90 Commits ## Folders and files | Name | | Name | Last commit message | Last commit date | | --- | --- | --- | --- | --- | ## Rep.
- **GitHub - microsoft/playwright-cli: CLI for common Playwright actions. Record and generate Playwright code, inspect selectors and take screenshots.** — <https://github.com/microsoft/playwright-cli>. **Recheck:** page record returned. Evidence: BranchesTags ## Latest commit ## History 156 Commits ## Folders and files ## Repository files navigation # playwright-cli Playwright CLI with SKILLS ### Playwright CLI vs.
- **playwright-cli/LICENSE at main · microsoft/playwright-cli** — <https://github.com/microsoft/playwright-cli/blob/main/LICENSE>. **Recheck:** page record returned. Evidence: ## Repository navigation ## Expand file tree / Copy path # LICENSE More file actions 201 lines (169 loc) · 11.3 KB / Copy path # LICENSE ## File metadata and controls 201.
- **GitHub - microsoft/playwright-mcp: Playwright MCP server** — <https://github.com/microsoft/playwright-mcp>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation ## Playwright MCP A Model Context Protocol (MCP) server that provides browser automation capabilities using Playwright. This s.
- **playwright-mcp/LICENSE at main · microsoft/playwright-mcp** — <https://github.com/microsoft/playwright-mcp/blob/main/LICENSE>. **Recheck:** page record returned. Evidence: ## Repository navigation ## Expand file tree / Copy path # LICENSE More file actions 201 lines (169 loc) · 11.3 KB / Copy path # LICENSE ## File metadata and controls 201.
- **GitHub - stryker-mutator/stryker-js: Mutation testing for JavaScript and friends** — <https://github.com/stryker-mutator/stryker-js>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation # StrykerJS *Professor X: For someone who hates mutants... you certainly keep some strange company.* *William Stryker: Oh, the.
- **stryker-js/CHANGELOG.md at master · stryker-mutator/stryker-js** — <https://github.com/stryker-mutator/stryker-js/blob/master/CHANGELOG.md>. **Recheck:** page record returned. Evidence: Skip to content Navigation Menu Sign in Products Platform GitHub Repository hosting, code review, and collaboration Copilot AI coding agent for tasks, projects, and autom.
- **NodeJS | Stryker Mutator** — <https://stryker-mutator.io/docs/stryker-js/guides/nodejs/>. **Recheck:** page record returned. Evidence: Stryker can run Mutation Testing on all NodeJS projects. Either by using one of the test runner plugins or with the command test runner. It also supports a custom `buildC.

### Production code review and quality gates (14)

- **GitHub - pre-commit/pre-commit: A framework for managing and maintaining multi-language pre-commit hooks.** — <https://github.com/pre-commit/pre-commit>. **Recheck:** page record returned. Evidence: BranchesTags ## Latest commit ## History 2,888 Commits ## Folders and files ## Repository files navigation ## pre-commit A framework for managing and maintaining multi-la.
- **pre-commit** — <https://pre-commit.com>. **Recheck:** page record returned. Evidence: # Introduction ¶ Git hook scripts are useful for identifying simple issues before submission to code review. We run our hooks on every commit to automatically point out i.
- **GitHub - evilmartians/lefthook: Fast and powerful Git hooks manager for any type of projects.** — <https://github.com/evilmartians/lefthook>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation # Lefthook A Git hooks manager for Node.js, Ruby, Python and many other types of projects. * **Fast.** It is written in Go. Ca.
- **What is Lefthook? - Lefthook** — <https://lefthook.dev/>. **Recheck:** page record returned. Evidence: **Lefthook** is a Git hooks manager. It is * Fast * Powerful * Simple ## How does lefthook work? You * Create `lefthook.yml` configuration file * Run `lefthook install` L.
- **GitHub - GoogleChrome/lighthouse: Automated auditing, performance metrics, and best practices for the web.** — <https://github.com/GoogleChrome/lighthouse>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation # Lighthouse > Lighthouse analyzes web apps and web pages, collecting modern performance metrics and insights on developer bes.
- **Introduction to Lighthouse  |  Chrome for Developers** — <https://developer.chrome.com/docs/lighthouse/overview/>. **Recheck:** page record returned. Evidence: # Introduction to Lighthouse Stay organized with collections Save and categorize content based on your preferences. Lighthouse is an open-source, automated tool to help y.
- **GitHub - GoogleChrome/modern-web-guidance: Keep your coding agent up to date with the latest web best practices** — <https://github.com/GoogleChrome/modern-web-guidance>. **Recheck:** page record returned. Evidence: BranchesTags ## Latest commit ## History 221 Commits ## Folders and files ## Repository files navigation # Modern Web Guidance Modern Web Guidance is a set of skills that.
- **Modern Web Guidance  |  Chrome for Developers** — <https://goo.gle/modern-web-guidance>. **Recheck:** page record returned. Resolved destination: <https://developer.chrome.com/docs/modern-web-guidance>. Evidence: # Modern Web Guidance Modern Web Guidance is a set of skills that embed web platform expertise, best practices, and browser compatibility data directly into your coding a.
- **modern-web-guidance/LICENSE at main · GoogleChrome/modern-web-guidance** — <https://github.com/GoogleChrome/modern-web-guidance/blob/main/LICENSE>. **Recheck:** page record returned. Evidence: ## Repository navigation ## Expand file tree / Copy path # LICENSE More file actions 202 lines (169 loc) · 11.1 KB / Copy path # LICENSE ## File metadata and controls 202.
- **vercel-labs/agent-skills — Agent skills** — <https://skills.sh/vercel-labs/agent-skills>. **Recheck:** page record returned. Resolved destination: <https://www.skills.sh/vercel-labs/agent-skills>. Evidence: # vercel-labs/agent-skills 16 skills3.8M total installsGitHub ## React Skills for building production-quality React and React Native interfaces with Vercel engineering pa.
- **Add a top-level LICENSE file matching the README's MIT declaration · Issue #249 · vercel-labs/agent-skills** — <https://github.com/vercel-labs/agent-skills/issues/249>. **Recheck:** page record returned. Evidence: # Add a top-level LICENSE file matching the README's MIT declaration #249 New issue New issue Open #271 ## Description Lykhoyda opened on May 7, 2026 ## Context The repos.
- **GitHub - supabase/agent-skills: Agent Skills to help developers using AI agents with Supabase** — <https://github.com/supabase/agent-skills>. **Recheck:** page record returned. Evidence: BranchesTags ## Latest commit ## History 96 Commits ## Folders and files ## Repository files navigation # Supabase Agent Skills Agent Skills to help developers using AI a.
- **agent-skills/LICENSE at main · supabase/agent-skills** — <https://github.com/supabase/agent-skills/blob/main/LICENSE>. **Recheck:** page record returned. Evidence: Skip to content Navigation Menu Sign in Products Platform GitHub Repository hosting, code review, and collaboration Copilot AI coding agent for tasks, projects, and autom.
- **skills/skills/docx/LICENSE.txt at main · anthropics/skills** — <https://github.com/anthropics/skills/blob/main/skills/docx/LICENSE.txt>. **Recheck:** page record returned. Evidence: ## Repository navigation ## Expand file tree / Copy path # LICENSE.txt More file actions 202 lines (169 loc) · 11.1 KB / Copy path # LICENSE.txt ## File metadata and cont.

### Threat modeling, security and software supply chain (20)

- **GitHub - OWASP/threat-dragon: An open source threat modeling tool from OWASP** — <https://github.com/OWASP/threat-dragon>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation # OWASP Threat Dragon ## Note: Threat Dragon is not participating in Google Summer of Code (GSoC) 2027 OWASP Threat Dragon is .
- **OWASP Foundation - The Open Source Foundation for Application Security** — <https://owasp.org/>. **Recheck:** page record returned. Evidence: # Explore the World of # Cyber # Security Empowering a global community to build secure software through open-source tools, expert education, and collaborative innovation.
- **GitHub - OWASP/threat-modeling-playbook** — <https://github.com/OWASP/threat-modeling-playbook>. **Recheck:** page record returned. Evidence: BranchesTags ## Latest commit ## History 10 Commits ## Folders and files | Name | | Name | Last commit message | Last commit date | | --- | --- | --- | --- | --- | ## Rep.
- **GitHub - OWASP/ASVS: Application Security Verification Standard** — <https://github.com/OWASP/ASVS>. **Recheck:** page record returned. Evidence: This work is licensed under a Creative Commons Attribution-ShareAlike 4.0 International License. 🎉🎉🎉 Welcome to Version 5.0 of the ASVS! 🎉🎉🎉 Released LIVE on stage .
- **GitHub - OWASP/CheatSheetSeries: The OWASP Cheat Sheet Series was created to provide a concise collection of high value information on specific application security topics.** — <https://github.com/OWASP/CheatSheetSeries>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation # Welcome to the OWASP Cheat Sheet Series Welcome to the official repository for the Open Worldwide Application Security Proje.
- **Introduction - OWASP Cheat Sheet Series** — <https://cheatsheetseries.owasp.org>. **Recheck:** page record returned. Evidence: # ¶ The **OWASP Cheat Sheet Series** was created to provide a concise collection of high value information on specific application security topics. These cheat sheets wer.
- **GitHub - ossf/scorecard: OpenSSF Scorecard - Security health metrics for Open Source** — <https://github.com/ossf/scorecard>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation # OpenSSF Scorecard ## Overview ## Using Scorecard ## Checks * Default Scorecard Checks * Detailed Check Documentation (Scorin.
- **GitHub - slsa-framework/slsa: Supply-chain Levels for Software Artifacts** — <https://github.com/slsa-framework/slsa>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation # SLSA ("salsa") is Supply-chain Levels for Software Artifacts SLSA (pronounced "salsa") is a security framework from source t.
- **Supply-chain Levels for Software Artifacts** — <https://slsa.dev>. **Recheck:** page record returned. Evidence: # Safeguarding artifact integrity across any software supply chain ## What is SLSA? **Supply-chain Levels for Software Artifacts, or SLSA ("salsa").** It’s a security fra.
- **slsa/LICENSE.md at main · slsa-framework/slsa** — <https://github.com/slsa-framework/slsa/blob/main/LICENSE.md>. **Recheck:** page record returned. Evidence: ## # LICENSE.md ## Latest commit ## History History 99 lines (50 loc) · 15.8 KB # LICENSE.md ## File metadata and controls 99 lines (50 loc) · 15.8 KB Raw # Community Spe.
- **GitHub - semgrep/semgrep: Lightweight static analysis for many languages. Find bug variants with patterns that look like source code.** — <https://github.com/semgrep/semgrep>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation ## Code scanning at ludicrous speed. Semgrep is a fast, open-source, static analysis tool that searches code, finds bugs, and .
- **semgrep/LICENSE at develop · semgrep/semgrep** — <https://github.com/semgrep/semgrep/blob/develop/LICENSE>. **Recheck:** page record returned. Evidence: ## Repository navigation ## Expand file tree / Copy path # LICENSE More file actions 504 lines (420 loc) · 25.9 KB / Copy path # LICENSE ## File metadata and controls 504.
- **GitHub - gitleaks/gitleaks: Find secrets with Gitleaks 🔑** — <https://github.com/gitleaks/gitleaks>. **Recheck:** page record returned. Evidence: BranchesTags ## Latest commit ## History 1,293 Commits ## Folders and files ## Repository files navigation # Gitleaks ``` ┌─○───┐ │ │╲ │ │ │ ○ │ │ ○ ░ │ └─░───┘ ``` Warni.
- **gitleaks/LICENSE at master · gitleaks/gitleaks** — <https://github.com/gitleaks/gitleaks/blob/master/LICENSE>. **Recheck:** page record returned. Evidence: Skip to content Navigation Menu Sign in Products Platform GitHub Repository hosting, code review, and collaboration Copilot AI coding agent for tasks, projects, and autom.
- **GitHub - aquasecurity/trivy: Find vulnerabilities, misconfigurations, secrets, SBOM in containers, Kubernetes, code repositories, clouds and more** — <https://github.com/aquasecurity/trivy>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation 📖 Documentation Trivy (pronunciation) is a comprehensive and versatile security scanner. Trivy has *scanners* that look for s.
- **Trivy - Overview** — <https://trivy.dev/docs/latest/>. **Recheck:** page record returned. Resolved destination: <https://trivy.dev/docs/latest/guide/>. Evidence: # User Guide¶ Welcome to the Trivy User Guide! Here you can find complete and thorough information about every aspect of Trivy, how to use it, features available, and con.
- **GitHub - anchore/syft: CLI tool and library for generating a Software Bill of Materials from container images and filesystems** — <https://github.com/anchore/syft>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation # Syft **A CLI tool and Go library for generating a Software Bill of Materials (SBOM) from container images and filesystems. E.
- **syft/LICENSE at main · anchore/syft** — <https://github.com/anchore/syft/blob/main/LICENSE>. **Recheck:** page record returned. Evidence: ## Repository navigation ## Expand file tree / Copy path # LICENSE More file actions 201 lines (169 loc) · 11.1 KB / Copy path # LICENSE ## File metadata and controls 201.
- **GitHub - anchore/grype: A vulnerability scanner for container images and filesystems** — <https://github.com/anchore/grype>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation # Grype **A vulnerability scanner for container images and filesystems.** ## Features * Scan **container images**, **filesyste.
- **GitHub - sigstore/cosign: Code signing and transparency for containers and binaries** — <https://github.com/sigstore/cosign>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation # cosign Signing OCI containers (and other artifacts) using Sigstore! Cosign aims to make signatures **invisible infrastructur.

### Interface design, accessibility and data visualization (19)

- **GitHub - dequelabs/axe-core: Accessibility engine for automated Web UI testing** — <https://github.com/dequelabs/axe-core>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation # axe-core Axe is an accessibility testing engine for websites and other HTML-based user interfaces. It's fast, secure, lightw.
- **Axe accessibility testing tools | Axe Platform** — <https://www.deque.com/axe/>. **Recheck:** page record returned. Evidence: # Axe Platform The Axe Platform provides all your accessibility testing and monitoring tools in one place Use testing and tracking tools to catch issues early and reduce .
- **GitHub - w3c/wcag: Web Content Accessibility Guidelines** — <https://github.com/w3c/wcag>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation # WCAG (Web Content Accessibility Guidelines) 2 This repository is used to develop content for WCAG 2, as well as associated u.
- **Web Content Accessibility Guidelines (WCAG) 2.2** — <https://w3c.github.io/wcag/guidelines/22/>. **Recheck:** page record returned. Evidence: Copyright © 2020-2026 World Wide Web Consortium. W3C® liability, trademark and document use rules apply. Web Content Accessibility Guidelines (WCAG) 2.2 covers a wide ran.
- **impeccable/LICENSE at main · pbakaus/impeccable** — <https://github.com/pbakaus/impeccable/blob/main/LICENSE>. **Recheck:** page record returned. Evidence: ## Repository navigation ## Expand file tree / Copy path # LICENSE More file actions 191 lines (161 loc) · 10.5 KB / Copy path # LICENSE ## File metadata and controls 191.
- **taste-skill/LICENSE at main · Leonxlnx/taste-skill** — <https://github.com/Leonxlnx/taste-skill/blob/main/LICENSE>. **Recheck:** page record returned. Evidence: Skip to content Navigation Menu Sign in Products Platform GitHub Repository hosting, code review, and collaboration Copilot AI coding agent for tasks, projects, and autom.
- **AI Skills for UI by Emil Kowalski** — <https://aiforui.dev/skills>. **Recheck:** page record returned. Evidence: Last updated December 17, 2026 # AI Skills for Building Better Interfaces By Emil Kowalski, for people who want to build beautiful things. 66,749GitHub stars5.1MInstalls .
- **GitHub - ibelick/skills: Making things with agents.** — <https://github.com/ibelick/skills>. **Recheck:** page record returned. Evidence: BranchesTags ## Latest commit ## History 26 Commits ## Folders and files | Name | | Name | Last commit message | Last commit date | | --- | --- | --- | --- | --- | ## Rep.
- **Julien Thibeaut - Skills** — <https://ibelick.com/skills>. **Recheck:** page record returned. Evidence: * ## refine-taste Bring a taste canvas from extract-taste closer to the original, one version at a time, on its own or from your comments on the canvas. * ## extract-tast.
- **GitHub - MengTo/Skills: Agent skills for designers and builders using Codex, Claude, Cursor, and other AI coding agents** — <https://github.com/MengTo/Skills>. **Recheck:** page record returned. Evidence: BranchesTags ## Latest commit ## History 250 Commits ## Folders and files | Name | | Name | Last commit message | Last commit date | | --- | --- | --- | --- | --- | ## Re.
- **Skills/LICENSE at main · MengTo/Skills** — <https://github.com/MengTo/Skills/blob/main/LICENSE>. **Recheck:** page record returned. Evidence: Skip to content Navigation Menu Sign in Products Platform GitHub Repository hosting, code review, and collaboration Copilot AI coding agent for tasks, projects, and autom.
- **GitHub - alexiseverage/aesthetic-frontend-skills: Experimental AI agent skills for creating aesthetically beautiful web frontend UIs ✨** — <https://github.com/alexiseverage/aesthetic-frontend-skills>. **Recheck:** page record returned. Evidence: BranchesTags ## Latest commit ## History 405 Commits ## Folders and files ## Repository files navigation Three skills help your coding agent turn named aesthetics into fr.
- **Aesthetics Gallery | Aesthetic Frontend Skills** — <https://aesthetic-design.art/showcase>. **Recheck:** page record returned. Evidence: Search aesthetics Filter by familyAll familiesContemporary LifestyleDigital / Internet-NativeEmerging / HybridHistorical Design MovementsMaterial Print / CraftSpeculative.
- **GitHub - Mert-byt/Better-UI-UX: AI-powered design system generation for coding agents** — <https://github.com/Mert-byt/Better-UI-UX>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation # Better-UI-UX **AI-powered design system for coding agents.** Installation • Tools • Palette Search • Icons • Animations --- .
- **GitHub - Mert-byt/Better-UI-UX: AI-powered design system generation for coding agents** — <https://github.com/Mert-byt/Better-UI-UX.git>. **Recheck:** page record returned. Resolved destination: <https://github.com/Mert-byt/Better-UI-UX>. Evidence: BranchesTags ## Repository files navigation # Better-UI-UX **AI-powered design system for coding agents.** Installation • Tools • Palette Search • Icons • Animations --- .
- **GitHub - observablehq/plot: A concise API for exploratory data visualization implementing a layered grammar of graphics** — <https://github.com/observablehq/plot>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation # Observable Plot **Observable Plot** is a free, open-source, JavaScript library for visualizing tabular data, focused on acce.
- **Observable Plot** — <https://observablehq.github.io/plot/>. **Recheck:** page record returned. Evidence: The only data workflow platform capable of supporting the full power of Plot Connect to your data instantlyPull live data from the cloud, files, and databases into one se.
- **GitHub - vega/vega-lite: A concise grammar of interactive graphics, built on Vega.** — <https://github.com/vega/vega-lite>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation # Vega-Lite Vega-Lite provides a higher-level grammar for visual analysis that generates complete Vega specifications. You can.
- **vega-lite/LICENSE at main · vega/vega-lite** — <https://github.com/vega/vega-lite/blob/main/LICENSE>. **Recheck:** page record returned. Evidence: ## Repository navigation ## Expand file tree / Copy path # LICENSE More file actions 27 lines (22 loc) · 1.49 KB / Copy path # LICENSE ## File metadata and controls 27 li.

### Release, handover, maintenance and retirement (9)

- **GitHub - conventional-commits/conventionalcommits.org: The conventional commits specification** — <https://github.com/conventional-commits/conventionalcommits.org>. **Recheck:** page record returned. Evidence: BranchesTags ## Latest commit ## History 326 Commits ## Folders and files ## Repository files navigation # ConventionalCommits.org This repo is the home of the Convention.
- **conventionalcommits.org/LICENSE at master · conventional-commits/conventionalcommits.org** — <https://github.com/conventional-commits/conventionalcommits.org/blob/master/LICENSE>. **Recheck:** page record returned. Evidence: Skip to content Navigation Menu Sign in Products Platform GitHub Repository hosting, code review, and collaboration Copilot AI coding agent for tasks, projects, and autom.
- **GitHub - olivierlacan/keep-a-changelog: If you build software, keep a changelog.** — <https://github.com/olivierlacan/keep-a-changelog>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation # Don’t let your friends dump git logs into changelogs™ This repository generates https://keepachangelog.com/. ## Contribute P.
- **Keep a Changelog** — <https://keepachangelog.com/>. **Recheck:** page record returned. Resolved destination: <https://keepachangelog.com/en/1.1.0/>. Evidence: # Keep a Changelog ## Don’t let your friends dump git logs into changelogs. ``` # Changelog All notable changes to this project will be documented in this file. The forma.
- **GitHub - googleapis/release-please: generate release PRs based on the conventionalcommits.org spec** — <https://github.com/googleapis/release-please>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation # Release Please Release Please automates CHANGELOG generation, the creation of GitHub releases, and version bumps for your pr.
- **Conventional Commits** — <https://www.conventionalcommits.org>. **Recheck:** page record returned. Resolved destination: <https://www.conventionalcommits.org/en/v1.0.0/>. Evidence: # Conventional Commits 1.0.0 ## Summary The Conventional Commits specification is a lightweight convention on top of commit messages. It provides an easy set of rules for.
- **GitHub - renovatebot/renovate: Home of the Mend Renovate CLI: Cross-platform Dependency Automation by Mend.io** — <https://github.com/renovatebot/renovate>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation # What is the Mend Renovate CLI? Renovate is an automated dependency update tool. It helps to update dependencies in your code.
- **Mend Renovate: Automated Dependency Updates** — <https://mend.io/renovate>. **Recheck:** page record returned. Resolved destination: <https://www.mend.io/renovate/>. Evidence: # The **Mend Renovate family** of dependency update tools Mend Renovate automatically detects outdated packages and delivers updates as pull requests — so developers spen.
- **GitHub - todogroup/ospology: 📖 OSPOlogy - The Study of OSPOs** — <https://github.com/todogroup/ospology>. **Recheck:** page record returned. Evidence: BranchesTags ## Latest commit ## History 1,532 Commits ## Folders and files ## Repository files navigation # 📖 OSPOlogy - The Study of Open Source Management ✨ **`OSPOlo.

### Cross-agent evaluation and execution isolation (5)

- **GitHub - promptfoo/promptfoo: Test your prompts, agents, and RAGs. Red teaming/pentesting/vulnerability scanning for AI. Compare performance of GPT, Claude, Gemini, DeepSeek, and more. Simple declarative configs with command line and CI/CD integration.  Used by OpenAI and Anthropic.** — <https://github.com/promptfoo/promptfoo>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation # Promptfoo: LLM evals & red teaming `promptfoo` is a CLI and library for evaluating and red-teaming LLM-based apps. Stop usin.
- **Build Secure AI Applications | Promptfoo** — <https://promptfoo.dev>. **Recheck:** page record returned. Resolved destination: <https://www.promptfoo.dev/>. Evidence: ## AI security testing built into your development workflow From integration to remediation, Promptfoo meets you wherever you're building. 1 ### Connect #### Integrate An.
- **promptfoo/LICENSE at main · promptfoo/promptfoo** — <https://github.com/promptfoo/promptfoo/blob/main/LICENSE>. **Recheck:** page record returned. Evidence: Skip to content Navigation Menu Sign in Products Platform GitHub Repository hosting, code review, and collaboration Copilot AI coding agent for tasks, projects, and autom.
- **GitHub - e2b-dev/E2B: Open-source, secure environment with real-world tools for enterprise-grade agents.** — <https://github.com/e2b-dev/e2b>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation #### ## What is E2B? E2B is an open-source infrastructure that allows you to run AI-generated code in secure isolated sandboxe.
- **E2B Documentation - E2B Docs** — <https://docs.e2b.dev/?utm_source=github&utm_medium=referral&utm_campaign=repo_website&utm_content=e2b>. **Recheck:** page record returned. Evidence: ## What is E2B? E2B provides isolated sandboxes that let agents safely execute code, process data, and run tools. Our SDKs make it easy to start and manage these environm.

### MCP integrations and coding-agent runtimes (20)

- **GitHub - modelcontextprotocol/servers: Model Context Protocol Reference Servers** — <https://github.com/modelcontextprotocol/servers>. **Recheck:** page record returned. Evidence: BranchesTags ## Latest commit ## History 5,922 Commits ## Folders and files ## Repository files navigation # Model Context Protocol servers This repository is a collectio.
- **servers/LICENSE at main · modelcontextprotocol/servers** — <https://github.com/modelcontextprotocol/servers/blob/main/LICENSE>. **Recheck:** page record returned. Evidence: ## Repository navigation ## Expand file tree / Copy path # LICENSE More file actions 216 lines (177 loc) · 11.9 KB / Copy path # LICENSE ## File metadata and controls 216.
- **servers/LICENSE at 27190e142ff46b7795382ebdb54bff916d751726 · modelcontextprotocol/servers** — <https://github.com/modelcontextprotocol/servers/blob/HEAD/LICENSE>. **Recheck:** page record returned. Evidence: ## Repository navigation ## Expand file tree / Copy path # LICENSE More file actions 216 lines (177 loc) · 11.9 KB / Copy path # LICENSE ## File metadata and controls 216.
- **GitHub - anomalyco/opencode: The open source coding agent.** — <https://github.com/anomalyco/opencode>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation The open source AI coding agent. English | 简体中文 | 繁體中文 | 한국어 | Deutsch | Español | Français | Italiano | Dansk | 日本語 | Polski .
- **opencode/LICENSE at dev · anomalyco/opencode** — <https://github.com/anomalyco/opencode/blob/dev/LICENSE>. **Recheck:** page record returned. Evidence: Skip to content Navigation Menu Sign in Products Platform GitHub Repository hosting, code review, and collaboration Copilot AI coding agent for tasks, projects, and autom.
- **GitHub - Aider-AI/aider: aider is AI pair programming in your terminal** — <https://github.com/Aider-AI/aider>. **Recheck:** page record returned. Evidence: BranchesTags ## Latest commit ## History 13,138 Commits ## Folders and files ## Repository files navigation # AI Pair Programming in Your Terminal Aider lets you pair pro.
- **Releases · Aider-AI/aider** — <https://github.com/Aider-AI/aider/releases>. **Recheck:** page record returned. Evidence: Releases · Aider-AI/aider ## Aider v0.86.0 Aider v0.86.0 Latest Latest # Choose a tag to compare ## Sorry, something went wrong. Filter Loading ## Sorry, something went w.
- **Installation** — <https://aider.chat/docs/install.html>. **Recheck:** page record returned. Evidence: # Installation ## Get started quickly with aider-install If you already have python 3.8-3.13 installed, you can get started quickly like this. First, install aider: ``` p.
- **GitHub - aaif-goose/goose: an open source, extensible AI agent that goes beyond code suggestions - install, execute, edit, and test with any LLM** — <https://github.com/aaif-goose/goose>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation # Open Intelligence Kit (oi-kit) and goose *Build agents that run anywhere with oi-kit.* oi-kit provides the reusable Rust com.
- **GitHub - aaif-goose/goose: an open source, extensible AI agent that goes beyond code suggestions - install, execute, edit, and test with any LLM** — <https://github.com/block/goose>. **Recheck:** page record returned. Resolved destination: <https://github.com/aaif-goose/goose>. Evidence: BranchesTags ## Repository files navigation # Open Intelligence Kit (oi-kit) and goose *Build agents that run anywhere with oi-kit.* oi-kit provides the reusable Rust com.
- **goose | Your open source AI agent** — <https://goose-docs.ai/>. **Recheck:** page record returned. Evidence: ## What goose does goose is a general-purpose AI agent that runs on your machine. Not just for code — use it for research, writing, automation, data analysis, or anything.
- **GitHub - OpenHands/OpenHands: 🙌 OpenHands: AI-Driven Development** — <https://github.com/OpenHands/OpenHands>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation # Agent Canvas **The self-hosted developer control center for coding agents and automations.** Run OpenHands, Claude Code, Cod.
- **OpenHands | Open Source AI Coding Agent Platform** — <https://openhands.dev>. **Recheck:** page record returned. Resolved destination: <https://www.openhands.dev/>. Evidence: # The open platform for agentic software development Try OpenHands TeamsUse with a team Bring your own agent Let's Start Building! What do you want to build? Model Open W.
- **GitHub - anthropics/claude-code: Claude Code is an agentic coding tool that lives in your terminal, understands your codebase, and helps you code faster by executing routine tasks, explaining complex code, and handling git workflows - all through natural language commands.** — <https://github.com/anthropics/claude-code>. **Recheck:** page record returned. Evidence: BranchesTags ## Latest commit ## History 1,312 Commits ## Folders and files ## Repository files navigation # Claude Code Claude Code is an agentic coding tool that lives .
- **Overview - Claude Code Docs** — <https://code.claude.com/docs/en/overview>. **Recheck:** page record returned. Evidence: Claude Code is an AI-powered coding assistant that helps you build features, fix bugs, and automate development tasks. It understands your entire codebase and can work ac.
- **claude-code/LICENSE.md at main · anthropics/claude-code** — <https://github.com/anthropics/claude-code/blob/main/LICENSE.md>. **Recheck:** page record returned. Evidence: Skip to content Navigation Menu Sign in Products Platform GitHub Repository hosting, code review, and collaboration Copilot AI coding agent for tasks, projects, and autom.
- **GitHub - openai/codex: Coding agent that runs in your terminal** — <https://github.com/openai/codex>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation **Codex CLI** is a coding agent from OpenAI that runs locally on your computer. If you want Codex in your code editor (VS Code.
- **GitHub - google-gemini/gemini-cli: An open-source AI agent that brings the power of Gemini directly into your terminal.** — <https://github.com/google-gemini/gemini-cli>. **Recheck:** page record returned. Evidence: BranchesTags ## Repository files navigation # Gemini CLI Important **Read before installing — Gemini CLI status & tool guide** * **Enterprise Code Assist only:** Designed.
- **Gemini CLI is moving to Antigravity** — <https://geminicli.com>. **Recheck:** page record returned. Evidence: Agentic coding ## Google Antigravity * Build anything The successor to Gemini CLI. Hand off tasks to agents that plan, write and verify code, wherever you work. Open Anti.
- **gemini-cli/LICENSE at main · google-gemini/gemini-cli** — <https://github.com/google-gemini/gemini-cli/blob/main/LICENSE>. **Recheck:** page record returned. Evidence: ## Repository navigation ## Expand file tree / Copy path # LICENSE More file actions 202 lines (169 loc) · 11.1 KB / Copy path # LICENSE ## File metadata and controls 202.

### 9. Owner-requested resource review — 16 December 2026 (2)

- **AI Agent Skills Directory for Claude Code, Codex and Cursor — BuildLadder** — <https://buildladder.com/resources/skills>. **Recheck:** page record returned. Evidence: 177 skills ## Plan your idea * ### grill-me by mattpocock1.7M installs Questions your plan one question at a time until you've worked through the decisions that matter. G.
- **GitHub - itsthecsguy/ratchet: Typecheck your skills. Turn CLAUDE.md, AGENTS.md, and SKILL.md guardrails into deterministic rules across coding-agent harnesses.** — <https://github.com/itsthecsguy/ratchet>. **Recheck:** page record returned. Evidence: BranchesTags ## Latest commit ## History 98 Commits ## Folders and files ## Repository files navigation # Ratchet **Typecheck your skills.** Turn `CLAUDE.md`, `AGENTS.md`.

### Ratchet — candidate optional rule linter and hook utility (4)

- **ratchet/docs/SKILL-FORMAT.md at main · itsthecsguy/ratchet** — <https://github.com/itsthecsguy/ratchet/blob/main/docs/SKILL-FORMAT.md>. **Recheck:** page record returned. Evidence: ## # SKILL-FORMAT.md ## Latest commit ## History History 635 lines (457 loc) · 61.6 KB # SKILL-FORMAT.md ## File metadata and controls 635 lines (457 loc) · 61.6 KB Raw #.
- **ratchet/SECURITY.md at main · itsthecsguy/ratchet** — <https://github.com/itsthecsguy/ratchet/blob/main/SECURITY.md>. **Recheck:** page record returned. Evidence: ## # SECURITY.md ## Latest commit ## History History 39 lines (27 loc) · 7.2 KB # SECURITY.md ## File metadata and controls 39 lines (27 loc) · 7.2 KB Raw # Security Poli.
- **Releases · itsthecsguy/ratchet** — <https://github.com/itsthecsguy/ratchet/releases>. **Recheck:** page record returned. Evidence: Releases · itsthecsguy/ratchet ## Ratchet v0.3.0 Ratchet v0.3.0 Latest Latest # Choose a tag to compare ## Sorry, something went wrong. Filter Loading ## Sorry, something.
- **ratchet/CHANGELOG.md at main · itsthecsguy/ratchet** — <https://github.com/itsthecsguy/ratchet/blob/main/CHANGELOG.md>. **Recheck:** page record returned. Evidence: ## # CHANGELOG.md ## Latest commit ## History History 274 lines (222 loc) · 65.1 KB # CHANGELOG.md ## File metadata and controls 274 lines (222 loc) · 65.1 KB Raw # Chang.

### 10. Standards and official references added from the 16 December 2026 audit (10)

- **Specification - Agent Skills** — <https://agentskills.io/specification>. **Recheck:** page record returned. Evidence: ## Directory structure A skill is a directory containing, at minimum, a `SKILL.md` file: ``` skill-name/ ├── SKILL.md # Required: metadata + instructions ├── scripts/ # O.
- **Dependabot options reference - GitHub Docs** — <https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference>. **Recheck:** page record returned. Evidence: # Dependabot options reference Detailed information for all the options you can use to customize how Dependabot maintains your repositories. ## Who can use this feature? .
- **Optimizing the creation of pull requests for Dependabot version updates - GitHub Docs** — <https://docs.github.com/en/code-security/tutorials/secure-your-dependencies/optimizing-pr-creation-version-updates>. **Recheck:** page record returned. Evidence: By default, Dependabot opens a new pull request to update each dependency. When you enable security updates, new pull requests are opened when a vulnerable dependency is .
- **Configuring Vite** — <https://vite.dev/config/>. **Recheck:** page record returned. Evidence: # Configuring Vite When running `vite` from the command line, Vite will automatically try to resolve a config file named `vite.config.js` inside project root (other JS an.
- **@sveltejs/kit/vite • SvelteKit Docs** — <https://svelte.dev/docs/kit/%40sveltejs-kit-vite>. **Recheck:** page record returned. Evidence: ## sveltekit The SvelteKit Vite plugin, which must be added to your `vite.config.js` file along with your project’s configuration: vite.config ``` import adapter from '@s.
- **Diátaxis, a new foundation for Canonical documentation | Canonical** — <https://canonical.com/blog/diataxis-a-new-foundation-for-canonical-documentation>. **Recheck:** page record returned. Evidence: --- Our on-going documentation transformation project aims to make our documentation the best it can possibly be – **an exemplar of excellence for the industry.** We’re w.
- **OWASP Top 10 for Agentic Applications for 2026** — <https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications/>. **Recheck:** page record returned. Resolved destination: <https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/>. Evidence: * GEN AI SECURITY * resources * Whitepapers/Guides ## OWASP Top 10 for Agentic Applications for 2026 * December 9, 2025 ## About The OWASP Top 10 for Agentic Applications.
- **Security Best Practices - Model Context Protocol** — <https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices>. **Recheck:** page record returned. Resolved destination: <https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices>. Evidence: ## Introduction ### Purpose and Scope This document provides security considerations for the Model Context Protocol (MCP), complementing the MCP Authorization specificati.
- **What’s New in WCAG 2.2** — <https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/>. **Recheck:** page record returned. Evidence: # What's New in WCAG 2.2 ## Introduction For an introduction to Web Content Accessibility Guidelines (WCAG) and more about versions 2.0, 2.1, and 2.2, see the WCAG Overvi.
- **The /llms.txt file, v2.1 - llms-txt** — <https://llmstxt.org/>. **Recheck:** page record returned. Evidence: # The /llms.txt file, v2.1 A proposal to standardise on using an ``` /llms.txt ``` file to provide information to help agents use a website. ## Background Agents now use .

### 11. Agent instruction and skill discovery references — 16 December 2026 (8)

- **Codex Prompting Guide** — <https://developers.openai.com/cookbook/examples/gpt-5/codex_prompting_guide>. **Recheck:** page record returned. Evidence: Feb 25, 2026 # Codex Prompting Guide View on GitHub Download raw Codex models advance the frontier of intelligence and efficiency and our recommended agentic coding model.
- **Installation** — <https://developers.openai.com/api/reference/cli>. **Recheck:** page record returned. Evidence: # Installation # OpenAI CLI The official command-line tool for the OpenAI REST API. **Install** · Explore commands · CLI reference · Guides > Looking for the coding agent.
- **Skills | OpenAI API** — <https://developers.openai.com/api/docs/guides/tools-skills>. **Recheck:** page record returned. Evidence: Agent Skills give an agent reusable instructions and supporting files for a task. Use them with Responses API shell tools or make them available in an Agents API sandbox..
- **Custom instructions for GitHub Copilot - GitHub Docs** — <https://docs.github.com/en/copilot/concepts/prompting-and-context/custom-instructions>. **Recheck:** page record returned. Evidence: # Custom instructions for GitHub Copilot Customize GitHub Copilot responses to your preferences, project conventions, and organization requirements. ## In this article ##.
- **Agent skills - GitHub Docs** — <https://docs.github.com/en/copilot/concepts/customizations/agent-skills>. **Recheck:** page record returned. Evidence: # Agent skills Give Copilot repeatable workflows with task-specific instructions, scripts, and resources. ## Who can use this feature? Copilot cloud agent is available fo.
- **GitHub Copilot CLI command reference - GitHub Docs** — <https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference>. **Recheck:** page record returned. Evidence: # GitHub Copilot CLI command reference Find commands and keyboard shortcuts to help you use Copilot CLI effectively. ## In this article ## Command-line commands | Command.
- **How Claude remembers your project - Claude Code Docs** — <https://code.claude.com/docs/en/memory>. **Recheck:** page record returned. Evidence: Each Claude Code session begins with a fresh context window. CLAUDE.md files and auto memory carry knowledge across sessions: * **CLAUDE.md files**: instructions you writ.
- **Extend Claude with skills - Claude Code Docs** — <https://code.claude.com/docs/en/skills>. **Recheck:** page record returned. Evidence: Skills extend what Claude can do. Create a `SKILL.md` file with instructions, and Claude adds it to its toolkit. Claude uses skills when relevant, or you can invoke one d.

## Detailed evidence and historical reports

- [Legacy URL revalidation CSV](evidence/2026-12-19/LEGACY-REFERENCE-LINK-REVALIDATION.csv) — 190 canonical legacy URLs checked in 20 batches, with page title, resolution and excerpt; three MCP/OAuth endpoints had no ordinary page record.
- [Complete 19 December link audit](evidence/2026-12-19/COMPLETE-RESOURCE-LINK-AUDIT.md) — 406 unique URL extraction and cross-source research review.
- [Page-extraction CSV](evidence/2026-12-19/RESOURCE-LINK-AUDIT.csv) — all 407 original source rows, duplicate traceability, page evidence and ForgeKit relevance.
- [Deep-research CSV](evidence/2026-12-19/RESOURCE-LINK-DEEP-RESEARCH.csv) — 339 distinct URLs with lifecycle, hosted-service, rights and misdescription findings.
- [GitHub repository path revalidation](evidence/2026-12-19/GITHUB-REPOSITORY-PATH-REVALIDATION.md) — 43/50 exact supplied repository paths confirmed; seven unresolved; related sources kept separate.
- [AI learning and agent-skill review](evidence/2026-12-19/AI-LEARNING-AND-AGENT-SKILLS-AUDIT.md).
- [Security scanner and skill-linter candidate review](evidence/2026-12-19/SECURITY-SCANNER-AND-SKILL-LINTER-CANDIDATE-REVIEW.md).
- [UI design skills review](evidence/2026-12-19/UI-DESIGN-SKILLS-REVIEW.md).
- [Design resources review](evidence/2026-12-19/DESIGN-RESOURCES-REVIEW.md).
- [Animation and motion repository review](evidence/2026-12-19/ANIMATION-REPOSITORY-REVIEW.md).
- [Manual revalidation of unclear URLs](evidence/2026-12-19/UNCLEAR-URL-MANUAL-REVALIDATION.md).
- [Earlier complete reference archive](evidence/2026-12-16/REFERENCE-SOURCES-ARCHIVE-2026-12-16.md) — original material and dated reasoning.

## Maintenance rule

Update this file when a new resource is intentionally added to the catalogue. Record the exact canonical URL, source category, what it does, current status, version/release signal, licence and intended-use scope, access/cost, data handling, compatibility, ForgeKit fit, evidence date and decision. Recheck time-sensitive links at least quarterly and before production adoption. Retired or moved resources should remain in the audit trail with a clear status; do not silently substitute unrelated repositories or erase provenance.
