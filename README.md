# ForgeKit

**A language-agnostic project-starting guide for building software with AI agents.**

ForgeKit helps take a project from an idea to a well-scoped, documented, tested and maintainable implementation—with an AI coding agent as a disciplined engineering partner.

ForgeKit is intentionally guide-first. It is not an application scaffold, framework starter, programming-language template or prescribed technology stack. Use it with any language, framework, runtime, database, hosting provider or AI coding agent.

## What ForgeKit provides

- A repeatable project-starting process, from discovery and scope to release and maintenance.
- AI-agent operating instructions that apply across repositories and technology stacks.
- A strict Make No Mistakes standard focused on evidence, careful changes, testing and honest reporting.
- Four reusable agent skills: research, spec-driven development, debugging and verification, and production review.
- Copy-ready templates for project briefs, agent instructions, specifications, decisions and verification reports.
- Guidance for selecting technologies based on project requirements rather than habit or fashion.
- Optional MCP integration guidance. No provider, account, runtime or paid service is required.

## Start here

1. Read the Project Starter Guide in docs/PROJECT-STARTER-GUIDE.md.
2. Fill in the Project Brief in templates/project-brief.md.
3. Adapt the AI Agent Instructions in templates/agent-instructions.md for the new repository.
4. Read the Make No Mistakes Standard in docs/MAKE-NO-MISTAKES.md.
5. Copy and adapt the ready-to-use prompt in templates/project-kickoff-prompt.md.
6. Ask the agent to inspect the repository and produce a project-specific plan before making substantial changes.
7. Use the relevant skill from the skills directory throughout the project.
8. Apply the Quality Gates in docs/QUALITY-GATES.md before merging and releasing.

## Quick navigation

- [Complete project lifecycle](docs/PROJECT-STARTER-GUIDE.md)
- [AI Agent Guide](docs/AI-AGENT-GUIDE.md)
- [Make No Mistakes Standard](docs/MAKE-NO-MISTAKES.md)
- [Technology and stack selection](docs/STACK-SELECTION.md)
- [Architecture guide](docs/ARCHITECTURE.md)
- [Quality gates](docs/QUALITY-GATES.md)
- [Optional MCP integrations](docs/MCP-CONNECTIONS.md)
- [Reference sources and user-provided links](docs/REFERENCE-SOURCES.md)
- [Project kickoff prompt](templates/project-kickoff-prompt.md)
- [Project brief template](templates/project-brief.md)

## Repository map

- AGENTS.md — instructions for agents contributing to ForgeKit itself.
- docs/ — the guide, operating principles, architecture, quality and integration guidance.
- skills/ — reusable AI-agent workflows.
- templates/ — copy-ready, technology-neutral project documents.
- scripts/validate_repository.py — validates ForgeKit's own guide and skill structure.
- .github/workflows/ — quality checks for this guide repository.

## The four core skills

1. Research and Documentation — verify facts, tools, versions and constraints using authoritative sources.
2. Spec-Driven Development — turn requests into requirements, decisions, acceptance criteria and an executable plan.
3. Debug and Verify — find root causes, fix them minimally and prove the fix.
4. Production Code Review — assess security, correctness, reliability, accessibility, maintainability and release readiness.

## Core promise

ForgeKit does not promise bug-free software. It establishes a disciplined process to reduce avoidable mistakes, expose uncertainty early, verify changes and never claim work is complete without evidence.

## License

MIT. See LICENSE.
