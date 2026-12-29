# ForgeKit

**A language-agnostic, guide-first engineering toolkit for building software with AI coding agents.**

ForgeKit helps people and agents move from a clear project outcome to a well-scoped, implemented, tested, maintainable release. It provides reusable engineering guidance, five focused agent skills, adaptable templates and a searchable documentation site. It does not prescribe a programming language, framework, cloud provider, agent or paid service.

## Start here

1. **Agents:** start with the repository-root [AGENTS.md](AGENTS.md) for first-contact instructions, repository state, maintenance scope and task routing; then read the [Agent Guide](docs/AI-AGENT-GUIDE.md) for the operating loop, canonical skill-selection guidance, safety rules and definition of done. For interface work, also use the concise [Agent Design Guide](docs/AGENT-DESIGN-GUIDE.md).
2. **New work:** follow the [First Project Workflow](docs/FIRST-PROJECT-WORKFLOW.md) to inspect, scope and verify a first slice.
3. **Boundaries:** read the [Product Charter](docs/PRODUCT-CHARTER.md) when you need ForgeKit's purpose and decision principles.
4. **Apply only what fits:** choose from the [five core skills](#the-five-core-skills) and adapt the [project templates](templates/) as needed.
5. **Before completion:** apply the [Make No Mistakes Standard](docs/MAKE-NO-MISTAKES.md), consult [Known Failures and Engineering Lessons](docs/KNOWN-FAILURES.md), and use [Quality Gates](docs/QUALITY-GATES.md).

### Choose your task

| If you are… | Start with |
|---|---|
| Starting a new project | [First Project Workflow](docs/FIRST-PROJECT-WORKFLOW.md) — clarify the outcome, inspect the repository and prepare a bounded first slice. |
| Adopting ForgeKit in an existing project | [First Project Workflow](docs/FIRST-PROJECT-WORKFLOW.md#required-adoption-baseline) — map six core controls: agent instructions/compatibility, design, known failures, safe engineering, quality gates and security/supply chain. |
| Planning a project or preparing a ForgeKit adoption | [Engineering Workbench](site/README.md#engineering-workbench) — assemble a project brief, requirements, architecture, implementation plan, agent tasks and release checklist.
| Fixing a bug | [Debug and Verify](skills/debug-and-verify/SKILL.md) — reproduce, isolate the root cause, make a narrow fix and prove it. |
| Changing a user interface | [Agent Design Guide](docs/AGENT-DESIGN-GUIDE.md) — inspect the existing design system, make proportionate decisions and verify the result. |

Do not read every guide or load every skill. Follow the linked task path, then add guidance only when the task requires it.

Use the [Project Starter Guide](docs/PROJECT-STARTER-GUIDE.md) only when the full lifecycle rationale is needed.

## Core guidance

- [AI Agent Guide](docs/AI-AGENT-GUIDE.md) and [Instruction Portability](docs/AI-AGENT-COMPATIBILITY.md) — understand instruction discovery and account for environment differences.
- [Skill Usage and Quality Contract](docs/SKILL-USAGE-AND-QUALITY.md) — choose and apply skills with explicit evidence.
- [Architecture](docs/ARCHITECTURE.md) and [Stack Selection](docs/STACK-SELECTION.md) — make technology decisions from requirements.
- [Security and Supply Chain](docs/SECURITY-AND-SUPPLY-CHAIN.md) — manage trust boundaries, dependencies and permissions.
- [Quality Gates](docs/QUALITY-GATES.md) and [Quality Observability](docs/QUALITY-OBSERVABILITY.md) — verify changes and monitor the project.
- [Known Failures and Engineering Lessons](docs/KNOWN-FAILURES.md) — consult verified recurring pitfalls before work and preserve reusable lessons after fixes.
- [Design Playbook](docs/DESIGN-SYSTEM-GUIDE.md), [Project Design Specification Guide](docs/DESIGN-SPECIFICATION-GUIDE.md) and [Interface Design Guide](docs/INTERFACE-DESIGN-AND-DATA-VISUALIZATION.md) — choose project-appropriate design decisions, document approved interface conventions and review interaction and visual quality.
- [Maintenance and Retirement](docs/MAINTENANCE-AND-RETIREMENT.md) — keep, hand over, archive or retire software responsibly.

## The five core skills

1. [Research and Documentation](skills/research-and-documentation/SKILL.md) — verify facts, tools, versions and constraints using authoritative sources.
2. [Spec-Driven Development](skills/spec-driven-development/SKILL.md) — turn outcomes into requirements, decisions, acceptance criteria and a delivery plan.
3. [Debug and Verify](skills/debug-and-verify/SKILL.md) — find root causes, fix them narrowly and prove the result.
4. [Production Code Review](skills/production-code-review/SKILL.md) — assess correctness, security, reliability, accessibility and release readiness.
5. [Threat Modeling](skills/threat-modeling/SKILL.md) — identify assets, trust boundaries, threats, mitigations and verification.

All five skills follow the [Skill Usage and Quality Contract](docs/SKILL-USAGE-AND-QUALITY.md). The canonical source lives in `skills/`; instruction mirrors are retained only where a verified environment requires them and are checked for parity.

## References, evidence and project status

- [Evidence Archive](docs/evidence/README.md) — dated project audits, release records and controlled validation notes. Retired vendor/source inventories and URL ledgers have been removed; reusable methods live in the core guides.
- [Roadmap](docs/REPOSITORY-ROADMAP.md) — current priorities, completed baseline, explicit deferrals and release readiness.
- [Changelog](CHANGELOG.md) and [Release Policy](docs/RELEASE-POLICY.md).

## Engineering Workbench

The optional [Engineering Workbench](site/README.md#engineering-workbench) provides a guided workspace for project briefs, requirements, architecture, implementation planning, agent tasks, ForgeKit adoption and release preparation. It complements rather than replaces the canonical Markdown guides and templates.

## Documentation website

The [ForgeKit documentation website](site/README.md) presents canonical Markdown from `docs/`, `skills/`, `templates/` and `examples/` in a searchable SvelteKit interface. The repository Markdown remains the source of truth.

A successful validation run on `main` automatically publishes the documentation site. Pull-request checks validate but do not deploy. The [GitHub Pages deployment guide](docs/GITHUB-PAGES-DEPLOYMENT.md) documents the automatic path and the owner-triggered manual fallback.

## Repository map

- `AGENTS.md` — instructions for contributors and coding agents working on ForgeKit.
- `docs/` — canonical engineering guidance and dated evidence archive.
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
