# AI learning and agent-skill resource review

**Companion deep audit:** [Complete resource link audit](COMPLETE-RESOURCE-LINK-AUDIT.md) the [407-row page-extraction CSV](RESOURCE-LINK-AUDIT.csv), and the [340-row independent deep-research CSV](RESOURCE-LINK-DEEP-RESEARCH.csv). The companion audit covers all 406 distinct URLs in the wider source collection, not only the 50-repository shortlist.

**Review date:** 19 December 2026  
**Scope:** Five learning/discovery resources and the owner-supplied list described as 50 agent-agnostic GitHub repositories.  
**Status:** Complete source capture; partial technical verification. The full owner-supplied collection, including all 50 canonical repository URLs and wider resource lists, is preserved in the accompanying source inventory. Repository-by-repository licence, maintenance, security and compatibility verification remains incomplete.

## Executive findings

1. The five non-repository resources are learning, discovery or inspiration destinations. They are not interchangeable with executable Agent Skills.
2. The uploaded source file supplies all 50 numbered repositories with canonical owner/repository URLs, plus bonus specifications/directories and wider collections of tools and learning resources. Capturing the source list is not the same as independently verifying every link, claim or repository.
3. "Agent-agnostic" must be evaluated at the implementation level. A skill may use the portable Agent Skills directory/metadata convention while still depending on one host's hooks, slash commands, agent definitions, MCP configuration, scripts, tool names or environment.
4. No resource in this review is approved for wholesale import. Repository discovery is not adoption approval; skill-level provenance, licence, security, maintenance and task-fit review remain mandatory.

## 1. Learning, discovery and inspiration resources

The companion audit found 407 source entries, 406 distinct URLs, 329 hostnames and one duplicated Excalidraw URL. The complete per-URL table preserves source line, source description, destination, page extraction, page title, visible licence/pricing/compatibility text, ForgeKit relevance and confidence.

| Resource | Correct classification | ForgeKit relevance | Limitation |
|---|---|---|---|
| [Google AI learning](https://ai.google/learn-ai-skills/) | General AI learning and education | Background learning for users developing AI literacy | Not a repository of executable agent skills or a technical compatibility standard. |
| [Microsoft AI skills resources](https://www.microsoft.com/en-us/corporate-responsibility/ai-skills-resources) | Workforce AI learning, responsible-AI and role-oriented resources | Learning pathways and responsible-AI awareness | Training resources are not agent instructions, skill packages or code-quality gates. |
| [Jhey Tompkins](https://www.jhey.dev/) | Designer-engineer portfolio and web experiments | Visual inspiration and frontend interaction ideas | Individual demos are not reusable licensed components by default; inspect each source and licence before reuse. |
| [GitHub AI Skills topic](https://github.com/topics/ai-skills) | Community discovery index | Find candidate repositories for later evaluation | Topic assignment is not curation, security review, maintenance evidence or licence approval. Counts are dynamic and should not be treated as a stable metric. |
| [Google Skills](https://www.skills.google/) | Google learning platform with courses, labs and badges | Structured learning and hands-on training | Not a general-purpose open agent-skill directory. |

## 2. Complete 50-repository list and candidate assessment

The uploaded source file now provides the canonical owner-supplied list with all 50 repository URLs, numbered entries, category groupings and original descriptions:

[ForgeKit Resource Catalogue](../../REFERENCE-SOURCES.md), including the consolidated GitHub repository and engineering-resource entries.

The 50 entries are grouped as follows:

| Category | Entries | Review interpretation |
|---|---:|---|
| Product Strategy, Discovery & Specs | 1–7 | Product-management methods, discovery, PRDs, market research and marketing workflows. |
| UI/UX Design, Design Systems & Frontend Polish | 8–20 | Design references, UX heuristics, design tokens, interface craft and frontend review. |
| Software Engineering Workflows & Architecture | 21–34 | Planning, engineering lifecycle, architecture, implementation and review skills. |
| QA Testing, Security & Cloud Deployment | 35–43 | Test-framework guidance, security review and vendor/platform-specific deployment skills. |
| Cross-Agent Directories, CLIs & Linters | 44–50 | Skill discovery/distribution, collection indexes, metadata validation and collision analysis. |

### Selected candidates for deeper evaluation

These are candidates for a separate evidence-based review, not adoption recommendations:

| Candidate | Why it merits review | Important boundary |
|---|---|---|
| [product-on-purpose/pm-skills](https://github.com/product-on-purpose/pm-skills), [phuryn/pm-skills](https://github.com/phuryn/pm-skills), [deanpeters/Product-Manager-Skills](https://github.com/deanpeters/Product-Manager-Skills) | Product discovery, strategy, PRD and requirements workflows. | Compare overlap, output quality and methodology; do not adopt duplicate skill sets wholesale. |
| [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) and [anthropics/skills](https://github.com/anthropics/skills) | Official Anthropic examples for knowledge work and skill authoring. | Vendor-authored reference material, not a neutral standard or OpenAI collection. Inspect licence and host-specific assumptions per item. |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), [plugin87/ux-ui-agent-skills](https://github.com/plugin87/ux-ui-agent-skills), [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | UI/UX guidance, design systems, critique and interface-quality checks. | Treat counts and gate claims as upstream claims; test against known-good and deliberately flawed interfaces. |
| [google-labs-code/design-md](https://github.com/google-labs-code/design-md) and [vercel-labs/web-design-guidelines](https://github.com/vercel-labs/web-design-guidelines) | Design specification conventions and frontend review guidance. | Check framework, host and vendor assumptions before calling the workflows portable. |
| [obra/superpowers](https://github.com/obra/superpowers), [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills), [garrytan/gstack](https://github.com/garrytan/gstack), [softaworks/agent-toolkit](https://github.com/softaworks/agent-toolkit) | Planning, engineering lifecycle, review and developer workflow candidates. | Compare against ForgeKit's existing lifecycle; inspect scripts, permissions, commands and overlap. |
| [testmu-ai/vitest-skill](https://github.com/testmu-ai/vitest-skill), [testmu-ai/cypress-skill](https://github.com/testmu-ai/cypress-skill), [testmu-ai/flutter-testing-skill](https://github.com/testmu-ai/flutter-testing-skill) | Framework-specific testing assistance. | These are framework-specific, not universal testing skills; validate generated tests and failure detection. |
| [NVIDIA/SkillSpector](https://github.com/NVIDIA/SkillSpector), [theinfosecguy/razin](https://github.com/theinfosecguy/razin), [Eyadkelleh/awesome-skills-security](https://github.com/Eyadkelleh/awesome-skills-security) | Security-oriented skill scanning, static analysis and defensive testing references. | Treat scanners as best-effort; benchmark false positives/negatives and review code manually. |
| [google/skills](https://github.com/google/skills), [cloudflare/agents-sdk](https://github.com/cloudflare/agents-sdk), [microsoft/skills](https://github.com/microsoft/skills), [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | Official platform-specific development guidance. | Vendor-specific by design; useful selectively, but not agent-neutral merely because a skill file is portable. |
| [vercel-labs/skills](https://github.com/vercel-labs/skills), [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills), [VoltAgent/claude-code-skills](https://github.com/VoltAgent/claude-code-skills), [heilcheng/awesome-agent-skills](https://github.com/heilcheng/awesome-agent-skills), [appssemble/awesome-skill-md](https://github.com/appssemble/awesome-skill-md) | Discovery and distribution indexes/CLIs. | Aggregation does not verify safety, licence, uniqueness, quality or ongoing maintenance. |
| [reaatech/agents-md-kit](https://github.com/reaatech/agents-md-kit), [iamtatenda/skillclash](https://github.com/iamtatenda/skillclash) | Metadata linting, scaffolding and skill-collision analysis. | Validate against fixtures; a clean lint result does not establish semantic correctness or runtime safety. |

The source collection also includes two bonus resources outside the 50-repository count: the [Agent Skills specification](https://agentskills.io) and [AgenticSkills directory](https://agenticskills.io). They are separately labelled in the source file and are not counted as entries 1–50.

**Correction to the earlier draft:** the source file contains canonical repository URLs. Earlier tentative substitutions such as `cisco-ai-defense/skill-scanner`, `Swival/skillscheck` and `luisalima/skills-lock` are not entries in the supplied 50-repository list. They must not be represented as replacements for the owner's numbered entries. Any separately researched supplemental candidate must be labelled as such.

**Claim validation:** the source describes UI UX Pro Max as having 194 product archetypes. The prior research found that the 194 figure refers to palettes/reasoning profiles, not product archetypes. Counts and feature claims throughout the source collection remain upstream claims until checked against the relevant repository revision and independently tested.
 
## 3. Portability: format compatibility is not agent neutrality

Evaluate these separately:

- **Format portability:** valid skill directory, metadata and instruction structure.
- **Discovery portability:** the target agent can locate and load the skill without manual reinterpretation.
- **Invocation portability:** the agent can invoke the workflow using supported mechanisms.
- **Tool portability:** required shell commands, MCP servers, browser tools, APIs and tool names exist in the target environment.
- **Execution portability:** scripts, runtime versions, operating-system assumptions, environment variables and filesystem paths work.
- **Policy portability:** permissions, approval gates, network access, credential handling and sandbox assumptions remain safe.
- **Outcome portability:** the same bounded task produces acceptable results under independent evaluation.

A repository should only be labelled agent-agnostic for the specific dimensions and host versions actually tested. A shared SKILL.md file alone proves none of the later dimensions.

## 4. Security and quality review model

Before adopting any external skill, record:

1. Canonical upstream URL, owner, immutable commit/tag, retrieval date and provenance.
2. Repository and individual-skill licences; third-party assets and dependencies may have separate terms.
3. Maintenance evidence, supported agent hosts, runtime requirements and known limitations.
4. Full instruction and script review, including shell commands, network calls, file writes, credential access, MCP endpoints and telemetry.
5. Prompt-injection and untrusted-content handling; instructions retrieved from repositories or documents must remain untrusted data.
6. Static scanning and metadata/specification linting, with scanner versions and configuration recorded.
7. Sandboxed execution against synthetic fixtures with least-privilege permissions and no production credentials.
8. Independent task evaluation, including seeded defects, expected non-findings, false-positive/false-negative analysis and reproducibility.
9. Human approval, pinning, update monitoring, rollback and retirement plan.

**Important:** Cisco Skill Scanner and skillscheck are complementary candidate controls, not substitutes for one another or for human review. A scanner's clean result is not proof that a skill is safe. A linter's pass is not proof that a skill is useful or correct.

## 5. Recommended disposition for ForgeKit

| Workstream | Disposition | Reason |
|---|---|---|
| Add a dated, documentation-only audit | Proceed | Preserves verified findings and limitations without importing external code. |
| Preserve all 50 canonical repository URLs and deduplicate | Source capture complete; normalization/duplicate audit pending | All numbered entries and URLs are now available in the source inventory. |
| Evaluate Cisco Skill Scanner and skillscheck | Candidate for a separate isolated, read-only assessment | Potentially useful controls; first establish version, threat coverage, false-positive/negative behavior and reproducibility. |
| Compare skills-lock and Vercel skills CLI pinning | Candidate research | Reproducibility matters, but lockfiles do not audit content. |
| Import third-party skills or add runtime dependencies | Not approved | Requires separate per-skill provenance, licence, security, quality and owner review. |
| Start five-skill scored trials, developer pilot or Claude trial | Deferred | Existing owner decision remains in force; this resource review does not authorize those activities. |

## 6. Source links and evidence boundaries

The owner-supplied resource collection was consolidated into the [ForgeKit Resource Catalogue](../../REFERENCE-SOURCES.md). Inclusion means collected for review, not verified, endorsed or approved for adoption. The dated link-audit CSV and reports preserve verification evidence and unresolved cases.

Primary resource pages and repositories:

- [Google AI learning](https://ai.google/learn-ai-skills/)
- [Microsoft AI skills resources](https://www.microsoft.com/en-us/corporate-responsibility/ai-skills-resources)
- [Jhey Tompkins](https://www.jhey.dev/)
- [GitHub AI Skills topic](https://github.com/topics/ai-skills)
- [Google Skills](https://www.skills.google/)
- Candidate repositories linked individually in section 2.

Repository counts, feature counts, compatibility matrices and marketing claims can change. Where this review records a count or feature claim, it is an upstream claim observed during the review, not an independent benchmark. Recheck primary documentation, immutable revisions, licence files and release history before any adoption decision.

## 7. Review limitations and next action

The broader link audit now provides a row for every unique URL. It classifies page fetch outcomes as accessible, unclear or not-found, but explicitly does not certify licensing, pricing, security or runtime compatibility. See [the full report](COMPLETE-RESOURCE-LINK-AUDIT.md) and [the per-source CSV](RESOURCE-LINK-AUDIT.csv) for details.

The owner-supplied collection has been consolidated into `docs/REFERENCE-SOURCES.md`, including the learning hubs, GitHub repositories, bonus references and wider developer/design and engineering/SaaS resources. This catalogue is not a certification of every URL or claim. The dated audit CSVs and reports record normalized links, duplicates, redirects, unresolved paths and evidence reviewed for ownership, maintenance and adoption suitability.

No external skill was installed, executed, copied into ForgeKit, or added as a dependency during this review.

## Follow-up source-path revalidation — 19 December 2026

A follow-up exact-owner GitHub search confirmed four additional public repository pages within the original 50-entry list: `gathanega/planmd.id`, `cciuffatelli/pushback`, `tammo1007/ui-design-minimal` and `iamtatenda/skillclash`. Their classifications differ: project-planning web application, single-file Markdown skill, React/Tailwind design system with included skill/installer, and static skill-analysis CLI. Their inclusion in the 50-entry source list is not evidence that they are all Agent Skills or safe to import.

The 19 December source-path snapshot confirmed 43 exact public repository pages and retained seven exact supplied URLs as unresolved. A later 20 December canonical-path reconciliation confirmed two corrections (`google-labs-code/design-md` → `google-labs-code/design.md` and `vercel-labs/web-design-guidelines` → `vercel-labs/web-interface-guidelines`), so the current status is 45/50 confirmed or corrected and five exact paths unresolved. Related repositories and nested skill paths remain separate evidence, not automatic replacements. See the detailed [GitHub repository path revalidation](GITHUB-REPOSITORY-PATH-REVALIDATION.md).

SkillClash is now included as a source-level candidate in the [security scanner and skill-linter review](SECURITY-SCANNER-AND-SKILL-LINTER-CANDIDATE-REVIEW.md). Its static-analysis heuristics, inaccurate BM25 description, character-based token estimate, `includeBody: false` behavior, static-only compatibility matrix and composite Action input handling all require benchmark or code review. npm registry publication was not independently verified. No code has been installed or run.


## Active catalogue curation addendum — 19 December 2026

The findings above record the original discovery and source-review state. A later relevance pass narrowed the active [ForgeKit Resource Catalogue](../../REFERENCE-SOURCES.md) to **155 unique URLs**, selected from the earlier inventory of 596. A total of **441 URLs were removed from the active catalogue** because they were generic learning/inspiration pages, uncurated directories, standalone vendor products, narrow framework/asset catalogues, redundant subpages or specialist alternatives without a distinct contribution to ForgeKit's guide-first engineering purpose.

This did not delete or overwrite the underlying audit evidence. The original 407 current-source rows and 190 historical URLs remain in the source/revalidation CSVs; the new [current-source pruning manifest](RESOURCE-CATALOGUE-PRUNING.csv) and [historical-source pruning manifest](LEGACY-RESOURCE-CATALOGUE-PRUNING.csv) record each retained/removed decision and its reason. The [pruning report](RESOURCE-CATALOGUE-PRUNING.md) describes the criteria and totals. The complete 50-repository source list remains available in the dated evidence and revalidation records, while only relevant references remain in the active catalogue.

The pruning decision is about ForgeKit relevance, not a finding that removed services are unsafe, poor quality or unusable in other projects. It does not approve installation, third-party skill import, dependency adoption or data sharing. Seven exact supplied repository URLs remain unresolved in the existing path review; related projects were not silently substituted.


## Canonical source-path follow-up — 19 December 2026

Two originally supplied GitHub paths unresolved in the earlier exact-path batch were rechecked against owner-scoped repository metadata and primary repository files:

- Original `google-labs-code/design-md` resolves to [google-labs-code/design.md](https://github.com/google-labs-code/design.md). The repository is public and not archived; its README describes an alpha DESIGN.md format and its root LICENSE is Apache-2.0. The active catalogue now uses the canonical path. Decision: **Monitor** as an optional format; no CLI or runtime dependency.
- Original `vercel-labs/web-design-guidelines` resolves to [vercel-labs/web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines). The repository is public and not archived; its README describes living, non-exhaustive guidance and its root LICENSE is MIT. The active catalogue now uses the canonical path. Decision: **Adapt** general interaction/accessibility principles only and filter framework-specific rules.

The earlier seven-path unresolved result remains preserved as a historical snapshot. The two paths retained in the active catalogue are now resolved; other unresolved exact source paths were not silently substituted. The [canonical source register](RESOURCE-SOURCE-ASSESSMENT.csv) records the original and corrected URLs, relevance rating, workflow mapping and adoption gates.


## Current path status — 20 December 2026

The earlier 43-confirmed/7-unresolved result is preserved as a dated snapshot. Two original paths were later corrected to canonical URLs: `google-labs-code/design-md` now resolves to `google-labs-code/design.md`, and `vercel-labs/web-design-guidelines` now resolves to `vercel-labs/web-interface-guidelines`. The current status is **45 of 50 confirmed or corrected; five exact supplied paths remain unresolved**: `google-labs-code/stitch-loop`, the three `testmu-ai/*-skill` paths, and `cloudflare/agents-sdk`. No related project is silently substituted.
