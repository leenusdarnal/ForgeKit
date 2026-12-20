# ForgeKit Reference Catalogue

Optional references for the engineering practices covered by ForgeKit. The catalogue is grouped by the problem each source can help with; it is not a list of required tools or a recommended technology stack.

**Current snapshot — 20 December 2026:** 153 active URLs. Each URL matches one active record in the [600-source assessment register](evidence/2026-12-19/RESOURCE-SOURCE-ASSESSMENT.csv); all 153 active records currently show a successful HTTP 200 or 206 check. The other 447 records remain in the register as evidence-only or rejected sources.

## How to use this list

- Start with the relevant ForgeKit guide; use these links only when they answer a specific question.
- Prefer standards, specifications and official documentation over secondary summaries.
- Inclusion means reference relevance, not endorsement, security certification, licence clearance or approval to install, execute or connect a service.
- Before adopting a dependency, skill, action, API, MCP server or hosted service, complete the [resource evaluation record](../templates/resource-evaluation.md) and obtain the required project approval.

## Selection rules

Keep a source only when it contributes a distinct, reusable method, standard, workflow or implementation example to project discovery, design, implementation, verification, security, release or maintenance. Remove duplicates, inaccessible active URLs, unrelated products and sources with no clear ForgeKit use. Popularity and open-source status are not relevance or safety evidence.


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
- [OWASP/threat-modeling-playbook](https://github.com/OWASP/threat-modeling-playbook) — secure implementation and threat-control guidance.
- [OWASP/ASVS: Application Security Verification Standard](https://github.com/OWASP/ASVS)
- [OWASP/CheatSheetSeries: The OWASP Cheat Sheet Series was created to provide a concise collection …](https://github.com/OWASP/CheatSheetSeries)
- [Introduction - OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org) — secure implementation and threat-control guidance.
- [ossf/scorecard: OpenSSF Scorecard - Security health metrics for Open Source](https://github.com/ossf/scorecard)
- [slsa-framework/slsa: Supply-chain Levels for Software Artifacts](https://github.com/slsa-framework/slsa)
- [Supply-chain Levels for Software Artifacts](https://slsa.dev) — security, threat-modelling or software-supply-chain practice.
- [semgrep/semgrep: Lightweight static analysis for many languages. Find bug variants with patterns …](https://github.com/semgrep/semgrep)
- [gitleaks/gitleaks: Find secrets with Gitleaks 🔑](https://github.com/gitleaks/gitleaks) — software supply-chain integrity and security checks.
- [aquasecurity/trivy: Find vulnerabilities, misconfigurations, secrets, SBOM in containers, Kuberne…](https://github.com/aquasecurity/trivy)
- [Trivy - Overview](https://trivy.dev/docs/latest/guide/) — software supply-chain integrity and security checks.
- [anchore/syft: CLI tool and library for generating a Software Bill of Materials from container ima…](https://github.com/anchore/syft)
- [anchore/grype: A vulnerability scanner for container images and filesystems](https://github.com/anchore/grype)
- [sigstore/cosign: Code signing and transparency for containers and binaries](https://github.com/sigstore/cosign)

## Specifications, architecture and API contracts

- [Fission-AI/OpenSpec](https://github.com/Fission-AI/OpenSpec) — Reference for non-linear, file-based change records: proposal, specification deltas, design/tasks, PR review and post-merge archive; no CLI adoption required.
- [github/spec-kit](https://github.com/github/spec-kit) — Reference for prioritized independently testable user journeys, measurable success criteria and explicit specification/plan review gates; no CLI or community extension adoption.
- [architecture-decision-record/architecture-decision-record: Architecture decision record (ADR) exa…](https://github.com/architecture-decision-record/architecture-decision-record)
- [Architecture Decision Record (ADR)](https://architecture-decision-record.github.io) — architecture, specification or API-contract method.
- [mermaid-js/mermaid: Generation of diagrams like flowcharts or sequence diagrams from text in a si…](https://github.com/mermaid-js/mermaid)
- [Mermaid](https://mermaid.ai/open-source/) — architecture, specification or API-contract method.
- [d2lang/d2: D2 is a modern diagram scripting language that turns text to diagrams.](https://github.com/d2lang/d2)
- [plantuml-stdlib/C4-PlantUML: C4-PlantUML combines the benefits of PlantUML and the C4 model for p…](https://github.com/plantuml-stdlib/C4-PlantUML)
- [OAI/OpenAPI-Specification: The OpenAPI Specification Repository](https://github.com/OAI/OpenAPI-Specification)
- [OpenAPI Initiative](https://openapis.org) — API contract specification and linting.
- [stoplightio/spectral: A flexible JSON/YAML linter for creating automated style guides, with baked…](https://github.com/stoplightio/spectral)
- [Spectral: Open Source API Description Linter | Stoplight](https://stoplight.io/open-source/spectral)

## Research, documentation and repository context

- [upstash/context7: Context7 Platform -- Up-to-date docs for AI agents](https://github.com/upstash/context7)
- [Context7 - Up-to-date docs for AI agents](https://context7.com) — specialist reference for Research, documentation and context packing (9).
- [DavidAnson/markdownlint: A Node.js style checker and lint tool for Markdown/CommonMark files.](https://github.com/DavidAnson/markdownlint)
- [lycheeverse/lychee: ⚡ Fast, async, stream-based link checker written in Rust. Finds broken URLs a…](https://github.com/lycheeverse/lychee)

- [yamadashy/repomix](https://github.com/yamadashy/repomix) — Optional repository-context packer with ignore/include controls, secret-pattern detection, token compression and workspace-scoped MCP mode; review the generated bundle before external sharing.

## Debugging and verification

- [ast-grep/ast-grep: ⚡A CLI tool for code structural search, lint and rewriting. Written in Rust](https://github.com/ast-grep/ast-grep)
- [ast-grep | structural search/rewrite tool for many languages](https://ast-grep.github.io/)
- [microsoft/playwright-cli: CLI for common Playwright actions. Record and generate Playwright code,…](https://github.com/microsoft/playwright-cli)
- [microsoft/playwright-mcp: Playwright MCP server](https://github.com/microsoft/playwright-mcp) — browser automation and end-to-end regression testing.
- [stryker-mutator/stryker-js: Mutation testing for JavaScript and friends](https://github.com/stryker-mutator/stryker-js) — Reference implementation for targeted mutation testing; interpret mutant states and equivalent mutants, and do not impose a universal score gate.
- [NodeJS | Stryker Mutator](https://stryker-mutator.io/docs/stryker-js/guides/nodejs/) — JavaScript implementation guide; incremental reports have explicit cache limitations.

## Quality gates and web performance

- [pre-commit/pre-commit: A framework for managing and maintaining multi-language pre-commit hooks.](https://github.com/pre-commit/pre-commit)
- [pre-commit](https://pre-commit.com) — test, quality-assurance or performance-verification practice.
- [Introduction to Lighthouse  |  Chrome for Developers](https://developer.chrome.com/docs/lighthouse/overview/)
- [GoogleChrome/modern-web-guidance: Keep your coding agent up to date with the latest web best prac…](https://github.com/GoogleChrome/modern-web-guidance)
- [Modern Web Guidance  |  Chrome for Developers](https://developer.chrome.com/docs/modern-web-guidance) — test, quality-assurance or performance-verification practice.

## Release, maintenance and dependency updates

- [Keep a Changelog](https://keepachangelog.com/) — release and dependency-maintenance automation.
- [googleapis/release-please: generate release PRs based on the conventionalcommits.org spec](https://github.com/googleapis/release-please)
- [Conventional Commits](https://www.conventionalcommits.org) — release and dependency-maintenance automation.
- [renovatebot/renovate: Home of the Mend Renovate CLI: Cross-platform Dependency Automation by Mend.io](https://github.com/renovatebot/renovate)

## CI and dependency maintenance

- [SHA-256 Git repositories are now in public preview](https://blog.github.com/changelog/2026-12-03-sha-256-git-repositories-are-now-in-public-preview/)
- [REST API endpoints for repositories - GitHub Docs](https://docs.github.com/en/rest/repos/repos#get-the-hash-algorithm-for-a-repository)
- [actions/checkout: Action for checking out a repo](https://github.com/actions/checkout) — specialist reference for 6.
- [actions/setup-python: Set up your GitHub Actions workflow with a specific version of Python](https://github.com/actions/setup-python)

## Agent evaluation and execution isolation

- [promptfoo/promptfoo: Test your prompts, agents, and RAGs. Red teaming/pentesting/vulnerability sc…](https://github.com/promptfoo/promptfoo)
- [Build Secure AI Applications | Promptfoo](https://www.promptfoo.dev/) — agent/prompt evaluation and red-team test design.
- [e2b-dev/E2B: Open-source, secure environment with real-world tools for enterprise-grade agents.](https://github.com/e2b-dev/e2b)
- [E2B Documentation - E2B Docs](https://docs.e2b.dev/?utm_source=github&utm_medium=referral&utm_campaign=repo_website&utm_content=e2b) — agent instruction, skill governance or cross-agent workflow practice.

## Optional MCP integrations and setup

- [Set Up OAuth - Context7 MCP](https://context7.com/docs/howto/oauth) — tool protocol and server permission/data-flow guidance.
- [MCP Clients - Context7 MCP](https://context7.com/docs/resources/all-clients) — tool protocol and server permission/data-flow guidance.
- [Model Context Protocol (MCP) - GitHub Docs](https://docs.github.com/en/copilot/concepts/customizations/mcp) — tool protocol and server permission/data-flow guidance.
- [Configure MCP servers for your repository - GitHub Docs](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/configure-mcp-servers)
- [Cloudflare's own MCP servers](https://developers.cloudflare.com/agents/model-context-protocol/cloudflare/servers-for-cloudflare/) — tool protocol and server permission/data-flow guidance.

## Agent instructions, portability and host compatibility

- [agentsmd/agents.md: AGENTS.md — a simple, open format for guiding coding agents](https://github.com/agentsmd/agents.md) — Repository-instruction convention; verify host discovery and precedence, not a universal agent runtime.
- [AGENTS.md](https://agents.md) — Common repository instruction filename for project context and development conventions; host support and precedence vary.
- [agentskills/agentskills: Specification and documentation for Agent Skills](https://github.com/agentskills/agentskills) — Official open skill format and reference validator; the skills-ref library is explicitly demonstration-only.
- [mgechev/skills-best-practices: Write professional-grade skills for agents, validate them using LL…](https://github.com/mgechev/skills-best-practices)
- [Codex Prompting Guide](https://developers.openai.com/cookbook/examples/gpt-5/codex_prompting_guide) — agent instruction, skill governance or cross-agent workflow practice.
- [Skills | OpenAI API](https://developers.openai.com/api/docs/guides/tools-skills) — agent instruction, skill governance or cross-agent workflow practice.
- [Custom instructions for GitHub Copilot - GitHub Docs](https://docs.github.com/en/copilot/concepts/prompting-and-context/custom-instructions)
- [Agent skills - GitHub Docs](https://docs.github.com/en/copilot/concepts/customizations/agent-skills) — agent instruction, skill governance or cross-agent workflow practice.
- [GitHub Copilot CLI command reference - GitHub Docs](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference)
- [How Claude remembers your project - Claude Code Docs](https://code.claude.com/docs/en/memory)
- [Extend Claude with skills - Claude Code Docs](https://code.claude.com/docs/en/skills) — agent instruction, skill governance or cross-agent workflow practice.

## Agent-host compatibility examples

- [modelcontextprotocol/servers: Model Context Protocol Reference Servers](https://github.com/modelcontextprotocol/servers)
- [Aider-AI/aider: aider is AI pair programming in your terminal](https://github.com/Aider-AI/aider)
- [Installation](https://aider.chat/docs/install.html) — agent instruction, skill governance or cross-agent workflow practice.
- [aaif-goose/goose: an open source, extensible AI agent that goes beyond code suggestions - install…](https://github.com/aaif-goose/goose)
- [goose | Your open source AI agent](https://goose-docs.ai/) — agent instruction, skill governance or cross-agent workflow practice.
- [OpenHands/OpenHands: 🙌 OpenHands: AI-Driven Development](https://github.com/OpenHands/OpenHands)
- [OpenHands | Open Source AI Coding Agent Platform](https://www.openhands.dev/) — agent instruction, skill governance or cross-agent workflow practice.
- [anthropics/claude-code: Claude Code is an agentic coding tool that lives in your terminal, unders…](https://github.com/anthropics/claude-code)
- [Overview - Claude Code Docs](https://code.claude.com/docs/en/overview) — agent instruction, skill governance or cross-agent workflow practice.
- [openai/codex: Coding agent that runs in your terminal](https://github.com/openai/codex)
- [google-gemini/gemini-cli: An open-source AI agent that brings the power of Gemini directly into y…](https://github.com/google-gemini/gemini-cli)

## Skill governance and linting

- [itsthecsguy/ratchet: Typecheck your skills. Turn CLAUDE.md, AGENTS.md, and SKILL.md guardrails in…](https://github.com/itsthecsguy/ratchet)

## Standards and official implementation documentation

- [Specification - Agent Skills](https://agentskills.io/specification) — Portable SKILL.md format with progressive disclosure; compatibility is optional and allowed-tools remains experimental.
- [Dependabot options reference - GitHub Docs](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference) — release and dependency-maintenance automation.
- [Optimizing the creation of pull requests for Dependabot version updates - GitHub Docs](https://docs.github.com/en/code-security/tutorials/secure-your-dependencies/optimizing-pr-creation-version-updates)
- [Configuring Vite](https://vite.dev/config/) — optional implementation/tooling reference for project-specific engineering choices.
- [@sveltejs/kit/vite • SvelteKit Docs](https://svelte.dev/docs/kit/%40sveltejs-kit-vite) — optional implementation/tooling reference for project-specific engineering choices.
- [Diátaxis, a new foundation for Canonical documentation | Canonical](https://canonical.com/blog/diataxis-a-new-foundation-for-canonical-documentation)
- [OWASP Top 10 for Agentic Applications for 2026](https://genai.owasp.org/wp-content/uploads/2026/11/OWASP-Top-10-for-Agentic-Applications-2026-12.6-1-1.pdf) — secure implementation and threat-control guidance.
- [Security Best Practices - Model Context Protocol](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices) — OAuth, confused-deputy, authorization and trust-boundary guidance; local stdio still requires external isolation.
- [What’s New in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/) — accessible design and conformance reference.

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

- [E2B Runtime](https://github.com/e2b-dev/runtime) — Reference architecture for isolated agent sandboxes, per-sandbox networking and lifecycle controls; review management API exposure, telemetry and network egress before any use. Reference-only; no runtime adoption.

- [Ollama](https://ollama.com/) — Run and manage open-weight LLMs locally on macOS, Linux, and Windows.
- [Model Context Protocol (MCP)](https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro) — Client/server protocol for tools, resources and prompts; final SEP-2640 optionally transports Agent Skills as resources.

## Assessment and supporting evidence

- [Source assessment summary](evidence/2026-12-19/RESOURCE-SOURCE-ASSESSMENT.md) — current counts, relevance ratings, decisions and limits.
- [Full source decision register](evidence/2026-12-19/RESOURCE-SOURCE-ASSESSMENT.csv) — one record per assessed source, including original URLs, workflow mapping and due-diligence status.
- [Resource link audit](evidence/2026-12-19/RESOURCE-LINK-AUDIT.md) — method and dated reachability results; the register holds the latest source-level status.
- [Technical source reviews](evidence/2026-12-19/) and [20 December reviews](evidence/2026-12-20/) — focused read-only assessments of selected sources.
- [GitHub starred-repository review](evidence/2026-12-20/ONLOOK-AND-STARRED-REPOSITORY-REVIEW.md) — triage of 180 starred repositories.

## Maintenance

Add a source only when it supports a documented ForgeKit workflow or a real validation need. Prefer one canonical URL per source; retain separate repository and documentation links only when each serves a different purpose. Recheck reachability and relevance at least quarterly and verify licence, maintenance, security, privacy and compatibility before actual adoption.
