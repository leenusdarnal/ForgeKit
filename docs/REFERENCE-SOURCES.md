# ForgeKit Resource Catalogue

**Curated reference list.** This catalogue contains only upstream sources that materially support ForgeKit's purpose: guide-first, technology-neutral, agent-neutral software engineering; project discovery and specification; reliable implementation and verification; accessible interfaces; security and supply-chain practices; release and maintenance; or optional evaluation and integration guidance.

**Snapshot date:** 20 December 2026  
**Active catalogue:** 153 canonical source URLs retained. The source manifests contain 603 input rows; canonical URL/alias consolidation yields 600 unique source records. 447 unique sources are excluded from the active list. 
**Per-source assessment:** [600-source decision register](evidence/2026-12-19/RESOURCE-SOURCE-ASSESSMENT.csv) assigns every unique source a relevance rating, a ForgeKit workflow mapping where retained, and an Adopt / Adapt / Monitor / Reject decision. See the [assessment report](evidence/2026-12-19/RESOURCE-SOURCE-ASSESSMENT.md). Adopt/Adapt decisions are reference/method-only; no executable integration is approved.

## Selection rules

A source remains only when it provides at least one of these:
- an authoritative standard, protocol, primary technical specification or official platform documentation used by a ForgeKit guide;
- a reusable workflow, skill format, engineering method or validation technique with clear relevance to the software project lifecycle;
- a practical testing, accessibility, security, supply-chain, release or maintenance reference;
- an optional implementation example that illustrates a general engineering choice without becoming a ForgeKit requirement.

Sources were removed when they were mainly generic learning portals, personal portfolios, inspiration feeds, uncurated directories, standalone AI products, narrow framework/component alternatives, icon/stock-media/texture/audio/brand asset libraries, unrelated commercial services, or duplicate/specialist tools with no distinct contribution to ForgeKit. Popularity, reachability or an open-source label was not treated as evidence of relevance or approval.

## How to use this catalogue

Inclusion means **useful for reference**, not endorsed, installed, tested, licensed for redistribution or approved to receive project data. Prefer the official standard or primary project documentation. Verify current version, maintenance, licence, access, pricing, data handling and security before adoption. Framework-specific links are optional examples, not stack recommendations.

## Product discovery and requirements

- [phuryn/pm-skills](https://github.com/phuryn/pm-skills) — 100+ agentic skills across product discovery, strategy, market research, data analytics, and GTM planning.
- [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) — Structured `SKILL.md` workflows for product management, problem framing, and writing technical specs.
- [cciuffatelli/pushback](https://github.com/cciuffatelli/pushback) — Instructs agents to push back once before coding to catch XY problems and feature over-engineering.

## Agent workflows, portability and skill validation

- [obra/superpowers](https://github.com/obra/superpowers) — Enforces a full engineering loop: interactive brainstorming, design doc approval, planning, TDD, and code review.
- [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) — 26 senior-engineering skills across six lifecycle stages (Define → Plan → Build → Verify → Review → Ship).
- [anthropics/skills](https://github.com/anthropics/skills) — Official reference skills including frontend-design, webapp-testing, mcp-builder, and document generation.
- [humanlayer/skills](https://github.com/humanlayer/skills) — Structures codebase research, implementation planning, and pull-request review workflows.
- [NVIDIA/SkillSpector](https://github.com/NVIDIA/SkillSpector) — Scans third-party `SKILL.md` packages for prompt injection and security vulnerabilities before installation.
- [theinfosecguy/razin](https://github.com/theinfosecguy/razin) — Runs deterministic static security analysis on LLM agent skill files.
- [vercel-labs/skills](https://github.com/vercel-labs/skills) — Standard open CLI (`npx skills add/find/update`) supporting 75+ coding agents and `skills-lock.json` pinning.
- [reaatech/agents-md-kit](https://github.com/reaatech/agents-md-kit) — CLI linter, schema validator, and scaffolder for durable `AGENTS.md` and `SKILL.md` files.
- [iamtatenda/skillclash](https://github.com/iamtatenda/skillclash) — Statically analyzes `SKILL.md` files for routing collisions, token budget bloat, and cross-agent compatibility.

## Agent interoperability protocols

- [a2aproject/A2A](https://github.com/a2aproject/A2A) — Optional open protocol (latest observed release v1.0.1) for discovery and task delegation between independent agents; distinguish from MCP tool/resource access and Agent Skills instructions. No SDK/server adoption.

## Interface design and accessibility

- [pbakaus/impeccable](https://github.com/pbakaus/impeccable) — Design critique and audit vocabulary so agents catch generic "AI slop" before shipping interfaces.
- [uxuiprinciples/agent-skills](https://github.com/uxuiprinciples/agent-skills) — Evaluates interfaces against 195 research-backed UX principles, UX smells, and critical user flows.
- [emilkowalski/skills](https://github.com/emilkowalski/skills) — Focused design-engineering skills for animation craft and review, UI research, mobile polish and interface stress testing; reference-only, not an auto-install recommendation.
- [onlook-dev/onlook](https://github.com/onlook-dev/onlook) — Optional visual-first desktop workbench for live app canvases, viewport/variation comparison and agent-assisted edits against a real codebase; review its agent privilege and telemetry boundaries before use.
- [google-labs-code/design.md](https://github.com/google-labs-code/design.md) — Standardizes how agents create and maintain `DESIGN.md` visual specification files across projects.
- [vercel-labs/web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines) — Reviews frontend code against Vercel's Web Interface Guidelines for layout, accessibility, and interaction quality.
- [Modern CSS Solutions](https://moderncss.dev) — Guides for solving common layout issues with modern CSS.
- [Defensive CSS](https://defensivecss.dev) — Practical CSS habits for resilient, future-proof UIs.
- [Every Layout](https://every-layout.dev) — Algorithmic CSS layout primitives and principles.
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/) — Check WCAG AA/AAA foreground-to-background color contrast ratios.
- [The A11Y Project](https://www.a11yproject.com/) — Community-driven web accessibility checklist, patterns, and guides.
- [axe DevTools](https://www.deque.com/axe/devtools/) — Automated browser accessibility testing extension and rules engine.
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS framework for rapidly building custom user interfaces.
- [dequelabs/axe-core](https://github.com/dequelabs/axe-core) — Accessibility engine for automated web UI testing.
- [W3C WCAG source](https://github.com/w3c/wcag) — Source repository for the Web Content Accessibility Guidelines.
- [WCAG 2.2](https://w3c.github.io/wcag/guidelines/22/) — Normative accessibility guidance for web content.
- [Observable Plot](https://github.com/observablehq/plot) — Open-source library for exploratory data visualization.
- [Vega-Lite](https://github.com/vega/vega-lite) — Declarative grammar for interactive data visualization.

## Testing, verification and quality

- [Hypothesis](https://github.com/HypothesisWorks/hypothesis) — Reference for property-based testing, generated edge cases, shrinking, stateful sequences and reproducible failures; Python implementation only, no ForgeKit dependency.
- [Pact official documentation](https://docs.pact.io/) — Consumer-driven interaction contracts and provider verification; useful for known service consumers/providers, not a replacement for functional, performance or end-to-end tests.

- [Can I Use](https://caniuse.com/) — Browser support tables for web technologies.
- [Baseline Web Status](https://web.dev/baseline) — Cross-browser availability status for web features.
- [Responsively App](https://responsively.app) — Open-source multi-screen browser for responsive testing.
- [PageSpeed Insights](https://pagespeed.web.dev) — Google's Core Web Vitals and performance auditor.
- [Playwright](https://playwright.dev/) — Cross-browser end-to-end testing, visual snapshots, and automation framework.
- [Vitest](https://vitest.dev/) — Fast Vite-native unit and integration testing framework for JS/TS.
- [Biome](https://biomejs.dev/) — High-speed Rust-based linter and formatter replacing ESLint and Prettier.
- [OWASP Top 10](https://owasp.org/projects/top-ten) — Standard awareness reference for the most critical web application security risks.
- [Mozilla Observatory](https://developer.mozilla.org/en-US/observatory) — Audit HTTP security headers, CSP policies, and TLS configurations.
- [Lighthouse](https://developer.chrome.com/docs/lighthouse) — Open-source automated auditing tool for performance, SEO, and accessibility.

## Threat modelling and software supply-chain security

- [OWASP/threat-dragon: An open source threat modeling tool from OWASP](https://github.com/OWASP/threat-dragon)
- [OWASP Foundation - The Open Source Foundation for Application Security](https://owasp.org/)
- [OWASP/threat-modeling-playbook](https://github.com/OWASP/threat-modeling-playbook)
- [OWASP/ASVS: Application Security Verification Standard](https://github.com/OWASP/ASVS)
- [OWASP/CheatSheetSeries: The OWASP Cheat Sheet Series was created to provide a concise collection …](https://github.com/OWASP/CheatSheetSeries)
- [Introduction - OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org)
- [ossf/scorecard: OpenSSF Scorecard - Security health metrics for Open Source](https://github.com/ossf/scorecard)
- [slsa-framework/slsa: Supply-chain Levels for Software Artifacts](https://github.com/slsa-framework/slsa)
- [Supply-chain Levels for Software Artifacts](https://slsa.dev)
- [semgrep/semgrep: Lightweight static analysis for many languages. Find bug variants with patterns …](https://github.com/semgrep/semgrep)
- [gitleaks/gitleaks: Find secrets with Gitleaks 🔑](https://github.com/gitleaks/gitleaks)
- [aquasecurity/trivy: Find vulnerabilities, misconfigurations, secrets, SBOM in containers, Kuberne…](https://github.com/aquasecurity/trivy)
- [Trivy - Overview](https://trivy.dev/docs/latest/guide/)
- [anchore/syft: CLI tool and library for generating a Software Bill of Materials from container ima…](https://github.com/anchore/syft)
- [anchore/grype: A vulnerability scanner for container images and filesystems](https://github.com/anchore/grype)
- [sigstore/cosign: Code signing and transparency for containers and binaries](https://github.com/sigstore/cosign)

## Specifications, architecture and API contracts

- [Fission-AI/OpenSpec](https://github.com/Fission-AI/OpenSpec) — Reference for non-linear, file-based change records: proposal, specification deltas, design/tasks, PR review and post-merge archive; no CLI adoption required.
- [github/spec-kit](https://github.com/github/spec-kit) — Reference for prioritized independently testable user journeys, measurable success criteria and explicit specification/plan review gates; no CLI or community extension adoption.
- [architecture-decision-record/architecture-decision-record: Architecture decision record (ADR) exa…](https://github.com/architecture-decision-record/architecture-decision-record)
- [Architecture Decision Record (ADR)](https://architecture-decision-record.github.io)
- [mermaid-js/mermaid: Generation of diagrams like flowcharts or sequence diagrams from text in a si…](https://github.com/mermaid-js/mermaid)
- [Mermaid](https://mermaid.ai/open-source/)
- [d2lang/d2: D2 is a modern diagram scripting language that turns text to diagrams.](https://github.com/d2lang/d2)
- [plantuml-stdlib/C4-PlantUML: C4-PlantUML combines the benefits of PlantUML and the C4 model for p…](https://github.com/plantuml-stdlib/C4-PlantUML)
- [OAI/OpenAPI-Specification: The OpenAPI Specification Repository](https://github.com/OAI/OpenAPI-Specification)
- [OpenAPI Initiative](https://openapis.org)
- [stoplightio/spectral: A flexible JSON/YAML linter for creating automated style guides, with baked…](https://github.com/stoplightio/spectral)
- [Spectral: Open Source API Description Linter | Stoplight](https://stoplight.io/open-source/spectral)

## Research, documentation and repository context

- [upstash/context7: Context7 Platform -- Up-to-date docs for AI agents](https://github.com/upstash/context7)
- [Context7 - Up-to-date docs for AI agents](https://context7.com)
- [DavidAnson/markdownlint: A Node.js style checker and lint tool for Markdown/CommonMark files.](https://github.com/DavidAnson/markdownlint)
- [lycheeverse/lychee: ⚡ Fast, async, stream-based link checker written in Rust. Finds broken URLs a…](https://github.com/lycheeverse/lychee)

- [yamadashy/repomix](https://github.com/yamadashy/repomix) — Optional repository-context packer with ignore/include controls, secret-pattern detection, token compression and workspace-scoped MCP mode; review the generated bundle before external sharing.

## Debugging and verification

- [ast-grep/ast-grep: ⚡A CLI tool for code structural search, lint and rewriting. Written in Rust](https://github.com/ast-grep/ast-grep)
- [ast-grep | structural search/rewrite tool for many languages](https://ast-grep.github.io/)
- [microsoft/playwright-cli: CLI for common Playwright actions. Record and generate Playwright code,…](https://github.com/microsoft/playwright-cli)
- [microsoft/playwright-mcp: Playwright MCP server](https://github.com/microsoft/playwright-mcp)
- [stryker-mutator/stryker-js: Mutation testing for JavaScript and friends](https://github.com/stryker-mutator/stryker-js) — Reference implementation for targeted mutation testing; interpret mutant states and equivalent mutants, and do not impose a universal score gate.
- [NodeJS | Stryker Mutator](https://stryker-mutator.io/docs/stryker-js/guides/nodejs/) — JavaScript implementation guide; incremental reports have explicit cache limitations.

## Quality gates and web performance

- [pre-commit/pre-commit: A framework for managing and maintaining multi-language pre-commit hooks.](https://github.com/pre-commit/pre-commit)
- [pre-commit](https://pre-commit.com)
- [Introduction to Lighthouse  |  Chrome for Developers](https://developer.chrome.com/docs/lighthouse/overview/)
- [GoogleChrome/modern-web-guidance: Keep your coding agent up to date with the latest web best prac…](https://github.com/GoogleChrome/modern-web-guidance)
- [Modern Web Guidance  |  Chrome for Developers](https://developer.chrome.com/docs/modern-web-guidance)

## Release, maintenance and dependency updates

- [Keep a Changelog](https://keepachangelog.com/)
- [googleapis/release-please: generate release PRs based on the conventionalcommits.org spec](https://github.com/googleapis/release-please)
- [Conventional Commits](https://www.conventionalcommits.org)
- [renovatebot/renovate: Home of the Mend Renovate CLI: Cross-platform Dependency Automation by Mend.io](https://github.com/renovatebot/renovate)

## CI and dependency maintenance

- [SHA-256 Git repositories are now in public preview](https://blog.github.com/changelog/2026-12-03-sha-256-git-repositories-are-now-in-public-preview/)
- [REST API endpoints for repositories - GitHub Docs](https://docs.github.com/en/rest/repos/repos#get-the-hash-algorithm-for-a-repository)
- [actions/checkout: Action for checking out a repo](https://github.com/actions/checkout)
- [actions/setup-python: Set up your GitHub Actions workflow with a specific version of Python](https://github.com/actions/setup-python)

## Agent evaluation and execution isolation

- [promptfoo/promptfoo: Test your prompts, agents, and RAGs. Red teaming/pentesting/vulnerability sc…](https://github.com/promptfoo/promptfoo)
- [Build Secure AI Applications | Promptfoo](https://www.promptfoo.dev/)
- [e2b-dev/E2B: Open-source, secure environment with real-world tools for enterprise-grade agents.](https://github.com/e2b-dev/e2b)
- [E2B Documentation - E2B Docs](https://docs.e2b.dev/?utm_source=github&utm_medium=referral&utm_campaign=repo_website&utm_content=e2b)

## Optional MCP integrations and setup

- [Set Up OAuth - Context7 MCP](https://context7.com/docs/howto/oauth)
- [MCP Clients - Context7 MCP](https://context7.com/docs/resources/all-clients)
- [Model Context Protocol (MCP) - GitHub Docs](https://docs.github.com/en/copilot/concepts/customizations/mcp)
- [Configure MCP servers for your repository - GitHub Docs](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/configure-mcp-servers)
- [Cloudflare's own MCP servers](https://developers.cloudflare.com/agents/model-context-protocol/cloudflare/servers-for-cloudflare/)

## Agent instructions, portability and host compatibility

- [agentsmd/agents.md: AGENTS.md — a simple, open format for guiding coding agents](https://github.com/agentsmd/agents.md) — Repository-instruction convention; verify host discovery and precedence, not a universal agent runtime.
- [AGENTS.md](https://agents.md) — Common repository instruction filename for project context and development conventions; host support and precedence vary.
- [agentskills/agentskills: Specification and documentation for Agent Skills](https://github.com/agentskills/agentskills) — Official open skill format and reference validator; the skills-ref library is explicitly demonstration-only.
- [mgechev/skills-best-practices: Write professional-grade skills for agents, validate them using LL…](https://github.com/mgechev/skills-best-practices)
- [Codex Prompting Guide](https://developers.openai.com/cookbook/examples/gpt-5/codex_prompting_guide)
- [Skills | OpenAI API](https://developers.openai.com/api/docs/guides/tools-skills)
- [Custom instructions for GitHub Copilot - GitHub Docs](https://docs.github.com/en/copilot/concepts/prompting-and-context/custom-instructions)
- [Agent skills - GitHub Docs](https://docs.github.com/en/copilot/concepts/customizations/agent-skills)
- [GitHub Copilot CLI command reference - GitHub Docs](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference)
- [How Claude remembers your project - Claude Code Docs](https://code.claude.com/docs/en/memory)
- [Extend Claude with skills - Claude Code Docs](https://code.claude.com/docs/en/skills)

## Agent-host compatibility examples

- [modelcontextprotocol/servers: Model Context Protocol Reference Servers](https://github.com/modelcontextprotocol/servers)
- [Aider-AI/aider: aider is AI pair programming in your terminal](https://github.com/Aider-AI/aider)
- [Installation](https://aider.chat/docs/install.html)
- [aaif-goose/goose: an open source, extensible AI agent that goes beyond code suggestions - install…](https://github.com/aaif-goose/goose)
- [goose | Your open source AI agent](https://goose-docs.ai/)
- [OpenHands/OpenHands: 🙌 OpenHands: AI-Driven Development](https://github.com/OpenHands/OpenHands)
- [OpenHands | Open Source AI Coding Agent Platform](https://www.openhands.dev/)
- [anthropics/claude-code: Claude Code is an agentic coding tool that lives in your terminal, unders…](https://github.com/anthropics/claude-code)
- [Overview - Claude Code Docs](https://code.claude.com/docs/en/overview)
- [openai/codex: Coding agent that runs in your terminal](https://github.com/openai/codex)
- [google-gemini/gemini-cli: An open-source AI agent that brings the power of Gemini directly into y…](https://github.com/google-gemini/gemini-cli)

## Skill governance and linting

- [itsthecsguy/ratchet: Typecheck your skills. Turn CLAUDE.md, AGENTS.md, and SKILL.md guardrails in…](https://github.com/itsthecsguy/ratchet)

## Standards and official implementation documentation

- [Specification - Agent Skills](https://agentskills.io/specification) — Portable SKILL.md format with progressive disclosure; compatibility is optional and allowed-tools remains experimental.
- [Dependabot options reference - GitHub Docs](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference)
- [Optimizing the creation of pull requests for Dependabot version updates - GitHub Docs](https://docs.github.com/en/code-security/tutorials/secure-your-dependencies/optimizing-pr-creation-version-updates)
- [Configuring Vite](https://vite.dev/config/)
- [@sveltejs/kit/vite • SvelteKit Docs](https://svelte.dev/docs/kit/%40sveltejs-kit-vite)
- [Diátaxis, a new foundation for Canonical documentation | Canonical](https://canonical.com/blog/diataxis-a-new-foundation-for-canonical-documentation)
- [OWASP Top 10 for Agentic Applications for 2026](https://genai.owasp.org/wp-content/uploads/2026/11/OWASP-Top-10-for-Agentic-Applications-2026-12.6-1-1.pdf)
- [Security Best Practices - Model Context Protocol](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices) — OAuth, confused-deputy, authorization and trust-boundary guidance; local stdio still requires external isolation.
- [What’s New in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)

## Architecture, documentation and implementation references

- [Mermaid Live Editor](https://mermaid.live) — Live preview editor for Mermaid diagrams-as-code.
- [D2](https://d2lang.com) — Declarative diagramming language for software architecture.
- [Svelte](https://svelte.dev/) — Compiler-based frontend framework for fast, minimal reactive web apps.
- [SvelteKit](https://svelte.dev/docs/kit/introduction) — Full-stack application framework built around Svelte and Vite.
- [Vite](https://vite.dev/) — Next-generation frontend build tool with instant HMR and Rollup/Rolldown bundling.
- [Bruno](https://www.usebruno.com/) — Fast, Git-friendly open-source API client storing collections as plain text.
- [Repomix](https://repomix.com/) — Pack an entire repository into a single AI-friendly Markdown or XML file for LLM context.
- [MDN Web Docs](https://developer.mozilla.org/en-US/) — Authoritative documentation for HTML, CSS, JavaScript, and Web APIs.
- [web.dev](https://web.dev/) — Google's engineering guides on modern web performance, accessibility, and PWAs.

## Developer tooling and observability

- [OpenTelemetry](https://opentelemetry.io/) — Vendor-neutral open standard for collecting logs, metrics, and traces.
- [Mise](https://mise.jdx.dev/) — Polyglot dev tool version manager, environment manager, and task runner.
- [GitHub CLI (`gh`)](https://cli.github.com/) — Official CLI for managing GitHub PRs, issues, releases, and Actions from the terminal.
- [ripgrep (`rg`)](https://github.com/BurntSushi/ripgrep) — Blazing-fast recursive regex code search tool that respects `.gitignore`.
- [jq](https://jqlang.org/) — Lightweight and flexible command-line JSON processor.

## Optional AI runtimes and integrations

- [Ollama](https://ollama.com/) — Run and manage open-weight LLMs locally on macOS, Linux, and Windows.
- [Model Context Protocol (MCP)](https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro) — Client/server protocol for tools, resources and prompts; final SEP-2640 optionally transports Agent Skills as resources.

## Historical audit anchors

The following headings remain as internal-link compatibility anchors. They are historical evaluations, not active endorsements or additional catalogue entries. Full dated notes remain in the [16 December reference archive](evidence/2026-12-16/REFERENCE-SOURCES-ARCHIVE-2026-12-16.md).

### 7. Dated reference-catalogue review — 12 December 2026

Historical source review; see the dated archive and pruning evidence below.

### 9. Owner-requested resource review — 16 December 2026

BuildLadder was a discovery-only source. Its link has been removed from the active catalogue; the review record remains in the archive.

### Ratchet — candidate optional rule linter and hook utility

Ratchet remains a non-adopted candidate. Its root repository link is retained for traceability; it is not a ForgeKit dependency.

### Ratchet read-only pilot result — 16 December 2026

The pilot result is historical evidence, not approval to add Ratchet to required CI.

### Goose agent runtime review — 20 December 2026

- [Goose agent runtime technical review](evidence/2026-12-20/GOOSE-AGENT-RUNTIME-TECHNICAL-REVIEW.md) — pinned source review of the AAIF Goose runtime, tool permissions, shell/MCP process launch, optional adversary inspection, egress logging, telemetry and CI. Monitor/reference-only; no installation or execution. The key ForgeKit adaptation distinguishes tool-level controls from OS-enforced isolation.

## Dated evidence

- [Resource catalogue pruning report](evidence/2026-12-19/RESOURCE-CATALOGUE-PRUNING.md) — criteria, retained/removed totals and category-level rationale.
- [Current collection pruning decisions](evidence/2026-12-19/RESOURCE-CATALOGUE-PRUNING.csv) — one decision per original source row.
- [Historical collection pruning decisions](evidence/2026-12-19/LEGACY-RESOURCE-CATALOGUE-PRUNING.csv) — one decision per legacy source URL.
- [Original current-source page audit](evidence/2026-12-19/RESOURCE-LINK-AUDIT.csv) — 407 source rows, including duplicate traceability.
- [Original current-source deep research](evidence/2026-12-19/RESOURCE-LINK-DEEP-RESEARCH.csv) — detailed lifecycle, rights, hosted-service and risk analysis.
- [Legacy URL revalidation](evidence/2026-12-19/LEGACY-REFERENCE-LINK-REVALIDATION.csv) — page rechecks for the historical archive.
- [Complete resource-link audit](evidence/2026-12-19/COMPLETE-RESOURCE-LINK-AUDIT.md) — original extraction scope and limitations.
- [GitHub repository path revalidation](evidence/2026-12-19/GITHUB-REPOSITORY-PATH-REVALIDATION.md) — exact-path findings for the original 50-repository shortlist.

The dated audit files preserve removed URLs so prior research and decisions remain reproducible. Those archived records are not active recommendations.

## Maintenance rule

Add a source only when it supports a documented ForgeKit workflow, standard, engineering decision or active validation task. Record why it is needed, prefer a primary/authoritative URL, avoid duplicating a repository's homepage and documentation unless each has a distinct purpose, and add the exact source to the pruning record on the next relevance review. Recheck time-sensitive references before adoption and at least quarterly; remove sources when their distinct contribution no longer exists.


### Scanner candidate reassessment — 20 December 2026

The current source reassessment is recorded in [the scanner candidate report](evidence/2026-12-20/SCANNER-CANDIDATE-REASSESSMENT.md). PyPI's canonical JSON records Razin 1.6.0 wheel and sdist files and per-file publish attestations; the attested publisher workflow and source commit were cross-checked against GitHub. The Rekor v1 global/shard index distinction is expected, but exact artifact bytes have not been independently downloaded and hashed, and Sigstore signatures/checkpoints have not been cryptographically verified; Razin remains eligible for artifact verification only—not installation or execution. Its runtime/development lockfile does not pin the build frontend/backend used by the release workflow, so do not treat the current source build as reproducible. SkillSpector 2.14.0 has no per-file PyPI provenance attestation, but its signed source commit, peer-approved release PR, lockfile-controlled build, GitHub Release asset digests, independently recomputed GitHub Actions artifact hashes and successful Trusted Publishing run were cross-checked; the locally recomputed artifact hashes match PyPI's canonical file metadata. Keep it as a restricted secondary benchmark candidate because source-level data-egress and dependency risks remain. SkillClash remains evidence-only and its composite GitHub Action must not be used until its input interpolation and gate-threshold defects are fixed. The ten-case synthetic fixture corpus is under `tests/fixtures/scanner-benchmark/`. No candidate was installed, executed, or approved as a CI gate.


### Design and UI source review — 20 December 2026

- **Emil Kowalski skills:** Adapt selected animation and UI-research principles into ForgeKit-owned guidance. Root MIT licence; reviewed selected Markdown skills and plugin metadata; no runtime scripts or package adoption.
- **Vercel Web Interface Guidelines:** Adapt framework-neutral accessibility and interaction checks. MIT; do not run the global installer because it writes to agent configuration directories from an unpinned remote Markdown source. Reject the `maximum-scale=1` zoom-disabling suggestion as inconsistent with its own zoom rule.
- **Impeccable:** Adapt surface-intent and deterministic quality-check concepts only. Apache-2.0; full CLI/native engine has lifecycle hooks, optional account/telemetry, browser tooling and conditional `DESIGN.md` upload. Not a ForgeKit dependency.

See [the detailed source review](evidence/2026-12-20/DESIGN-AND-UI-SKILL-DEEP-REVIEW.md). No upstream tool, installer or skill was executed.


### Anthropic skills repository — deep review, 20 December 2026

- **Disposition:** Adapt methods only; retain reference-only status and no executable adoption. Reviewed selected `skill-creator`, `frontend-design`, `mcp-builder`, `webapp-testing`, `pdf` and `doc-coauthoring` files at commit `c82f95bc9d46711013adb11f692bcd915f559ce0`.
- **Licence boundary:** 18/19 skill directories have Apache-2.0 `LICENSE.txt` files; `doc-coauthoring` has none and the repository has no root licence. Do not copy or redistribute `doc-coauthoring` pending clarification.
- **Execution boundary:** Do not import the trigger evaluator, MCP connection helper or webapp server helper. They launch subprocesses, connect to arbitrary endpoints or run server command strings with `shell=True`; the MCP evaluation flow also uses Anthropic API credentials and tool calls. Inspect before execution, require approval and isolate.
- **Adaptable methods:** realistic positive/negative eval prompts, held-out sets, qualitative review for subjective outputs, evidence-based UI design, semantic Playwright tests, and least-privilege MCP design.

See [the full deep review](evidence/2026-12-20/ANTHROPIC-SKILLS-DEEP-REVIEW.md). No skills, packages, MCP servers, scripts or accounts were installed or executed.


### NVIDIA SkillSpector — deep source review, 20 December 2026

- **Disposition:** retain as a leading isolated benchmark candidate; do not add as a ForgeKit runtime dependency or security gate. Reviewed commit `c41a67a6e4a1832d0af964e4880f3f930863f602`, package 2.14.0, Apache-2.0, Python 3.12–3.15.
- **Positive design:** static-only scanning of the target skill; bounded/SSRF-checked input; opt-in npm tarball inspection with SHA-512 SRI, no package execution, Linux seccomp worker and fail-closed resource limits; SARIF and explicit coverage accounting.
- **Data boundary:** semantic analysis sends eligible file contents to a configured provider; OSV receives dependency names/versions even with `--no-llm`. A no-LLM flag is not network isolation.
- **Supply chain:** Dockerfile does not consume tracked `uv.lock`; PyPI artifact hashes and attestations were not independently verified. Large Python/provider dependency surface makes direct integration unattractive.

See [the full source review](evidence/2026-12-20/SKILLSPECTOR-DEEP-SOURCE-REVIEW.md). No installation, execution or fixture benchmark was performed.


### Addy Osmani Agent Skills — deep review, 20 December 2026

- **Disposition:** adapt workflow and skill-quality methods only; do not import the full 26-skill pack or host-specific adapters. MIT, plugin version 0.6.20, 26 skills, reviewed at commit `6d9652ef3c1d10676d2bd61284e66c86cd3c6b41`.
- **Useful:** positive and hard-negative trigger evals per skill; deterministic CI rank/collision/coverage checks; opt-in behavioral evaluation; test-first reproduction; incremental vertical slices; mutation testing; clean-ref reviews; trust-boundary and privacy analysis.
- **Boundaries:** Tier 3 invokes Claude with Bash/WebFetch/WebSearch and auto-accepted edits; simplify-ignore rewrites source files in place; SDD cache uses URL-text validation and documents a DNS-rebinding gap. No upstream hooks/scripts were installed or run.
- **ForgeKit fit:** retain the existing five-skill core; assess TDD and vertical-slice gaps before adding any new skill. Issues #21 and #22 remain deferred.

See [the full deep review](evidence/2026-12-20/ADDY-OSMANI-AGENT-SKILLS-DEEP-REVIEW.md).


### E2B execution sandbox and runtime review — 20 December 2026

- **E2B Runtime** ([repository](https://github.com/e2b-dev/runtime)): use as an architecture reference for per-session Firecracker microVMs, separate control/data planes, per-sandbox network namespaces and nftables egress filtering, sandbox lifecycle and externally brokered secrets. The reviewed runtime main head is unsigned; no artifact or runtime was installed or executed.
- **Important deployment limits:** E2B Embed's own guide warns that its orchestrator port 5008 is an unauthenticated create/kill control API and that nine of twelve host-bound ports must remain unreachable. Its daily usage report is enabled by default and sends coarse usage/machine/install metadata to E2B; operators can opt out. SDK docs say outbound internet is enabled by default unless disabled or restricted.
- **Disposition:** adapt the generic isolation, network, identity, lifecycle and telemetry practices into ForgeKit guidance; retain E2B as Monitor/reference-only. No E2B service, account, SDK, image, Terraform module, Kubernetes manifest or script is approved.

See [the pinned runtime and deployment-security review](evidence/2026-12-20/E2B-RUNTIME-TECHNICAL-SECURITY-REVIEW.md). The report is a selected-source review, not a security certification or penetration test.
