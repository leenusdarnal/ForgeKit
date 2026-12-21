# ForgeKit

**A language-agnostic, guide-first engineering toolkit for building software with AI coding agents.**

ForgeKit helps people and agents move from a clear project outcome to a well-scoped, implemented, tested, maintainable release. It provides reusable engineering guidance, five focused agent skills, adaptable templates and a searchable documentation site. It does not prescribe a programming language, framework, cloud provider, agent or paid service.

## Start here

1. Read the [Product Charter](docs/PRODUCT-CHARTER.md) for ForgeKit's purpose, boundaries and decision principles.
2. Follow the [First Project Workflow](docs/FIRST-PROJECT-WORKFLOW.md) for the shortest practical path through repository inspection, agent setup, planning and a verified first slice.
3. Use the [Project Starter Guide](docs/PROJECT-STARTER-GUIDE.md) when you need the full lifecycle and rationale.
4. Select only the relevant [agent skills](#the-five-core-skills) and adapt the [project templates](templates/) as needed.
5. Apply the [Make No Mistakes Standard](docs/MAKE-NO-MISTAKES.md) and [Quality Gates](docs/QUALITY-GATES.md) before claiming completion or releasing.

## Core guidance

- [AI Agent Guide](docs/AI-AGENT-GUIDE.md) and [AI Agent Compatibility](docs/AI-AGENT-COMPATIBILITY.md) — configure agents and account for host differences.
- [Skill Usage and Quality Contract](docs/SKILL-USAGE-AND-QUALITY.md) — choose and apply skills with explicit evidence.
- [Architecture](docs/ARCHITECTURE.md) and [Stack Selection](docs/STACK-SELECTION.md) — make technology decisions from requirements.
- [Security and Supply Chain](docs/SECURITY-AND-SUPPLY-CHAIN.md) — manage trust boundaries, dependencies and permissions.
- [Quality Gates](docs/QUALITY-GATES.md) and [Quality Observability](docs/QUALITY-OBSERVABILITY.md) — verify changes and monitor the project.
- [Interface Design](docs/INTERFACE-DESIGN-AND-DATA-VISUALIZATION.md) and [Design System Guide](docs/DESIGN-SYSTEM-GUIDE.md) — create usable, accessible interfaces.
- [Maintenance and Retirement](docs/MAINTENANCE-AND-RETIREMENT.md) — keep, hand over, archive or retire software responsibly.

## The five core skills

1. [Research and Documentation](skills/research-and-documentation/SKILL.md) — verify facts, tools, versions and constraints using authoritative sources.
2. [Spec-Driven Development](skills/spec-driven-development/SKILL.md) — turn outcomes into requirements, decisions, acceptance criteria and a delivery plan.
3. [Debug and Verify](skills/debug-and-verify/SKILL.md) — find root causes, fix them narrowly and prove the result.
4. [Production Code Review](skills/production-code-review/SKILL.md) — assess correctness, security, reliability, accessibility and release readiness.
5. [Threat Modeling](skills/threat-modeling/SKILL.md) — identify assets, trust boundaries, threats, mitigations and verification.

All five skills follow the [Skill Usage and Quality Contract](docs/SKILL-USAGE-AND-QUALITY.md). The canonical source lives in `skills/`; host-specific copies are retained only where agent discovery requires them and are checked for parity.

## References, evidence and project status

- [Reference Sources](docs/REFERENCE-SOURCES.md) — the curated, optional catalogue of standards, workflows and engineering tools. Listing is not endorsement or adoption approval.
- [Evidence Archive](docs/evidence/README.md) — dated research, audits and verification records. These are historical evidence, not current operating instructions.
- [Roadmap](docs/REPOSITORY-ROADMAP.md) — current priorities, completed baseline, explicit deferrals and release readiness.
- [Changelog](CHANGELOG.md) and [Release Policy](docs/RELEASE-POLICY.md).

## Documentation website

The [ForgeKit documentation website](site/README.md) presents canonical Markdown from `docs/`, `skills/`, `templates/` and `examples/` in a searchable SvelteKit interface. The repository Markdown remains the source of truth.

A successful validation run on `main` automatically publishes the documentation site. Pull-request checks validate but do not deploy. The [GitHub Pages deployment guide](docs/GITHUB-PAGES-DEPLOYMENT.md) documents the automatic path and the owner-triggered manual fallback.

## Repository map

- `AGENTS.md` — instructions for contributors and coding agents working on ForgeKit.
- `docs/` — canonical engineering guidance, reference catalogue and dated evidence archive.
- `skills/` — five canonical reusable agent workflows.
- `templates/` and `examples/` — adaptable project artefacts and a worked lifecycle.
- `scripts/` and `tests/` — repository validation and regression coverage.
- `site/` and `.github/` — documentation presentation, CI and contribution workflows.

## Core promise

ForgeKit does not promise bug-free software. It establishes a disciplined process to reduce avoidable mistakes, expose uncertainty early, verify changes and report honestly what was and was not checked.

## Contributing and security

See [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidance and [SECURITY.md](SECURITY.md) for private vulnerability reporting.

## License

MIT. See [LICENSE](LICENSE).
