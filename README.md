# ForgeKit

**A language-agnostic project-starting guide for building software with AI agents.**

ForgeKit helps take a project from an idea to a well-scoped, documented, tested and maintainable implementation—with an AI coding agent as a disciplined engineering partner.

ForgeKit is intentionally guide-first. Its core is the reusable project lifecycle guidance; optional evaluation capabilities assess whether agents follow that guidance, but do not replace it or turn ForgeKit into a universal agent leaderboard. It is not an application scaffold, framework starter, programming-language template or prescribed technology stack. Use it with any language, framework, runtime, database, hosting provider or AI coding agent.

Read the [Product Charter](docs/PRODUCT-CHARTER.md) for the product purpose, boundaries, non-goals and decision principles.

## What ForgeKit provides

- A repeatable project-starting process, from discovery and scope to release and maintenance.
- AI-agent operating instructions and cross-agent portability guidance.
- A strict Make No Mistakes standard focused on evidence, careful changes, regression testing and honest reporting.
- Five reusable agent skills: research, spec-driven development, debugging and verification, production review, and threat modelling.
- Copy-ready templates for project briefs, agent instructions, resource evaluations, specifications, decisions, verification, release and handover.
- Guidance for technology selection, architecture, quality gates, security and software supply-chain practices.
- Optional MCP integration guidance. No provider, account, runtime or paid service is required.

## Start here

1. Read the [Product Charter](docs/PRODUCT-CHARTER.md) to understand ForgeKit's purpose and boundaries.
2. Follow the [First Project Workflow](docs/FIRST-PROJECT-WORKFLOW.md) for the shortest practical setup path.
3. Use the [Complete Project Starter Guide](docs/PROJECT-STARTER-GUIDE.md) for the full lifecycle and detailed rationale.
4. Fill in the [Project Brief](templates/project-brief.md).
5. Adapt the [AI Agent Instructions](templates/agent-instructions.md) for the new repository.
6. Read the [Make No Mistakes Standard](docs/MAKE-NO-MISTAKES.md).
7. Copy and adapt the [Project Kickoff Prompt](templates/project-kickoff-prompt.md).
8. Ask the agent to inspect the repository and produce a project-specific plan before making substantial changes.
9. Use only the skills relevant to the task; follow the [skill selection guide](docs/FIRST-PROJECT-WORKFLOW.md#3-choose-the-relevant-skills).
10. Apply the [Quality Gates](docs/QUALITY-GATES.md) before merging and releasing.
11. Complete the [Release Checklist](templates/release-checklist.md) and [Project Handover](templates/project-handover.md) where applicable.

## Quick navigation

- [Product Charter](docs/PRODUCT-CHARTER.md)
- [First Project Workflow](docs/FIRST-PROJECT-WORKFLOW.md)
- [Repository Setup Quick Guide](docs/PROJECT-SETUP.md)
- [Complete project lifecycle](docs/PROJECT-STARTER-GUIDE.md)
- [AI Agent Guide](docs/AI-AGENT-GUIDE.md)
- [AI Agent Compatibility](docs/AI-AGENT-COMPATIBILITY.md)
- [Skill Usage and Quality Contract](docs/SKILL-USAGE-AND-QUALITY.md)
- [Make No Mistakes Standard](docs/MAKE-NO-MISTAKES.md)
- [Technology and stack selection](docs/STACK-SELECTION.md)
- [Interface design and data visualization](docs/INTERFACE-DESIGN-AND-DATA-VISUALIZATION.md)
- [Design system and interface quality](docs/DESIGN-SYSTEM-GUIDE.md)
- [GitHub Pages deployment guide](docs/GITHUB-PAGES-DEPLOYMENT.md)
- [Architecture guide](docs/ARCHITECTURE.md)
- [Quality gates](docs/QUALITY-GATES.md)
- [Documentation feedback and triage](docs/FEEDBACK-TRIAGE.md)
- [Security and supply-chain guide](docs/SECURITY-AND-SUPPLY-CHAIN.md)
- [Optional MCP integrations](docs/MCP-CONNECTIONS.md)
- [Reference sources and owner-shared links](docs/REFERENCE-SOURCES.md)
- [Repository audit](docs/REPOSITORY-AUDIT.md)
- [ForgeKit roadmap](docs/REPOSITORY-ROADMAP.md)
- [Changelog](CHANGELOG.md)
- [Release policy](docs/RELEASE-POLICY.md)
- [Owner-project pilot validation](docs/PILOT-VALIDATION.md)
- [Developer adoption pilot](docs/DEVELOPER-ADOPTION-PILOT.md)
- [GitHub Copilot cross-agent validation](docs/evidence/cross-agent/2026-12-11/CROSS-AGENT-COPILOT-REPORT.md)
- [ChatGPT cross-agent validation](docs/evidence/cross-agent/2026-12-11/CROSS-AGENT-CHATGPT-REPORT.md)
- [Claude cross-agent validation](docs/evidence/cross-agent/2026-12-11/CROSS-AGENT-CLAUDE-REPORT.md)
- [Cross-agent skill revalidation protocol](docs/CROSS-AGENT-SKILL-REVALIDATION.md)
- [Maintenance and project retirement](docs/MAINTENANCE-AND-RETIREMENT.md)
- [Worked end-to-end example](examples/end-to-end-project-lifecycle.md)
- [Project kickoff prompt](templates/project-kickoff-prompt.md)
- [Project brief template](templates/project-brief.md)
- [Resource evaluation record](templates/resource-evaluation.md)
- [Release checklist](templates/release-checklist.md)
- [Project handover template](templates/project-handover.md)
- [Maintenance review template](templates/maintenance-review.md)
- [Project retirement template](templates/project-retirement.md)

## Documentation website

The [ForgeKit documentation website](site/README.md) presents the canonical guides, skills, templates and examples in a searchable SvelteKit interface. The repository Markdown remains the source of truth.

Publishing is owner-controlled and manually triggered. Follow the [GitHub Pages deployment guide](docs/GITHUB-PAGES-DEPLOYMENT.md) after merging the site to `main` and configuring the repository's Pages source as **GitHub Actions**. No automatic production deployment runs on a push or pull request.

## Repository map

- AGENTS.md — instructions for agents contributing to ForgeKit itself.
- docs/ — the guide, operating principles, security, quality and integration guidance.
- skills/ — reusable AI-agent workflows.
- templates/ — copy-ready, technology-neutral project documents.
- scripts/ and tests/ — the standard-library repository validator and its unit tests.
- .github/ — CI, contribution templates and issue templates.

## The five core skills

1. [Research and Documentation](skills/research-and-documentation/SKILL.md) — verify facts, tools, versions and constraints using authoritative sources.
2. [Spec-Driven Development](skills/spec-driven-development/SKILL.md) — turn requests into requirements, decisions, acceptance criteria and a delivery plan.
3. [Debug and Verify](skills/debug-and-verify/SKILL.md) — find root causes, fix them minimally and prove the fix.
4. [Production Code Review](skills/production-code-review/SKILL.md) — assess security, correctness, reliability, accessibility, maintainability and release readiness.
5. [Threat Modeling](skills/threat-modeling/SKILL.md) — identify assets, trust boundaries, credible threats, mitigations and verification.

All five follow the [Skill Usage and Quality Contract](docs/SKILL-USAGE-AND-QUALITY.md), which defines their required inputs, outputs, completion criteria and safety boundaries.

## Core promise

ForgeKit does not promise bug-free software. It establishes a disciplined process to reduce avoidable mistakes, expose uncertainty early, verify changes and never claim work is complete without evidence.

## Contributing and security

See [CONTRIBUTING.md](CONTRIBUTING.md) for the contribution process and [SECURITY.md](SECURITY.md) for private vulnerability-reporting guidance.

## License

MIT. See [LICENSE](LICENSE).
