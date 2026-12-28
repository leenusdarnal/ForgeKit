# ForgeKit Project Starter Guide

This is the primary guide for starting a software project with an AI coding agent. It works with any programming language, framework, runtime, infrastructure provider, repository host or agent. Read the [ForgeKit Product Charter](PRODUCT-CHARTER.md) for the principles and boundaries that govern this guide. For a shorter practical setup path, use the [First Project Workflow](FIRST-PROJECT-WORKFLOW.md).

The goal is not to generate code as quickly as possible. The goal is to understand the problem, select an appropriate approach, build in controlled steps and prove that the result meets the requirements.

## The project lifecycle

### Stage 1 — Understand the problem

Before creating files or selecting a stack, write a project brief.

Answer:
- What problem does this project solve?
- Who experiences the problem?
- What do those users need to accomplish?
- What does success look like, and how will it be measured?
- What is explicitly out of scope?
- What constraints exist: budget, time, team skills, device, connectivity, compliance, data sensitivity or deployment environment?

Start with templates/project-brief.md. Distinguish confirmed information from assumptions. Do not let the agent invent product requirements.

**Exit gate:** The problem, users, outcomes, non-goals and major constraints are understandable and agreed.

### Stage 2 — Inspect the existing environment

For a new repository, inspect its current contents and settings. For an existing repository, ask the agent to inspect:
- directory structure and important files;
- README and project instructions;
- source code, interfaces and architecture;
- dependency manifests and lockfiles;
- tests, scripts and build/package processes;
- CI/CD workflows and deployment configuration;
- open issues, known defects and recent changes when available;
- security controls, secrets handling and data boundaries.

The agent must summarize what exists before recommending substantial changes. Never assume the repository is empty or that a remembered technology stack is still in use.

Use a compact inspection record rather than a second inventory document. For each material finding, identify the inspected path or command, the observed fact, why it affects the task and any limitation. Cover the README and recognized instructions, manifests/lockfiles, relevant source and entry points, tests/scripts, CI/deployment, architecture/specifications, and working-tree changes. Record command results only when commands actually ran. Distinguish a confirmed absence from inaccessible or uninspected information; label facts, assumptions, inferences and unknowns separately. Identify existing behavior, conventions, data boundaries and operational constraints that must be preserved. Keep this record in the kickoff response or issue/PR when useful; do not create another mandatory template.

**Exit gate:** The current state, evidence sources, preservation constraints and material unknowns are clear enough to make project-specific recommendations.

### Stage 3 — Select the technology approach

Use docs/STACK-SELECTION.md. Compare options against:
- required capabilities and compatibility;
- team knowledge and learning cost;
- development speed and long-term maintenance;
- security, privacy and compliance;
- performance, scale and reliability;
- hosting, deployment and operational burden;
- total cost, including usage, support and migration;
- community health, licensing and exit/portability options.

Select a language, framework, database, hosting model and tools only when the requirements justify them. Verify current support and compatibility using primary sources. A fashionable or familiar stack is not automatically the right choice.

**Exit gate:** A small set of technology decisions has evidence and rationale. Unnecessary complexity is excluded.

### Stage 4 — Define product behavior and boundaries

Describe the essential user journeys and system behavior. Identify:
- functional requirements;
- quality attributes and measurable expectations;
- data entities, ownership, sensitivity and lifecycle;
- external interfaces and integration contracts;
- roles, permissions and trust boundaries;
- error states, retries and recovery;
- accessibility and supported environments;
- operational responsibilities and observability.

Use examples and diagrams where they make the design clearer. Do not design hypothetical features that are not required.

When a project has domain-specific or overloaded terminology, maintain a lightweight root-level `GLOSSARY.md` (or one per bounded context). Record the canonical term, plain-language meaning, aliases or terms to avoid, and one example or boundary where it prevents ambiguity. Add or revise an entry when the project owner resolves a term; do not invent domain meaning. Keep the glossary free of implementation details. Skip it when the domain is simple and the glossary would add more maintenance than value. Use an ADR for a consequential design trade-off, not as a substitute for a vocabulary definition.

**Exit gate:** Important behavior, boundaries, data and failure cases are clear enough to plan; important domain terms are unambiguous or explicitly unresolved.

### Stage 5 — Agree the architecture

Use docs/ARCHITECTURE.md and templates/decision-record.md. Choose the simplest design that meets the agreed requirements.

For each major component, define its responsibility, inputs, outputs, dependencies, security boundary, failure behavior and verification approach. Identify high-risk assumptions that should be tested with a small prototype before broad implementation.

**Exit gate:** The architecture is understandable, justified and implementable by the available team.

### Stage 6 — Set up the AI agent correctly

1. Choose the coding agent and understand its permissions, execution environment and limitations.
2. Copy templates/agent-instructions.md into the project using the instruction file or directory recognized by that agent.
3. Add only the tools and MCP integrations needed for the project. Keep credentials in secure account or environment settings, never in tracked files.
4. Give the agent the project brief, existing architecture and constraints.
5. Ask it to inspect the repository and present its understanding before editing.
6. Require an implementation plan for work that spans multiple files, systems, data or interfaces.
7. Keep user approval for destructive, irreversible, costly or externally visible actions.

The agent is a tool and engineering collaborator; the human project owner remains accountable for requirements, approvals and release decisions.

**Exit gate:** The agent has repository context, clear constraints and appropriate permissions.

### Stage 7 — Create the delivery plan

Break work into small vertical slices that each produce a verifiable outcome. For every slice define:
- user or system value;
- prerequisites and dependencies;
- files, components or boundaries likely to change;
- acceptance criteria;
- tests or other evidence;
- data migration and security impact;
- rollback or recovery considerations.

Prioritize risks and essential user journeys before optional polish. Maintain a visible list of completed, in-progress, blocked and deferred work.

Choose templates by need, not habit. Use a project brief for a new project or materially unclear scope; a feature specification for complex behavior or edge cases; a project plan for multiple slices or dependencies; a decision record for consequential trade-offs; and a glossary only for ambiguous domain language. A verification report is useful for a durable handoff, while routine changes can report checks directly in their PR. Skip artifacts that add no decision value. See the [template selection guide](FIRST-PROJECT-WORKFLOW.md#template-selection-guide) for the concise chooser.

**Exit gate:** The next implementation slice is clear, bounded and testable, with only the artifacts needed to explain and verify it.

### Stage 8 — Implement incrementally

For each slice:
1. Reconfirm the requirement and acceptance criteria.
2. Inspect relevant code and patterns.
3. Research uncertain or version-sensitive details.
4. Explain the intended changes and risks.
5. Make focused changes; avoid unrelated refactoring.
6. Add or update tests and documentation.
7. Run the appropriate verification.
8. Inspect the complete diff.
9. Report results and remaining work.

Do not let the agent mark tasks complete because files were generated. Require evidence that behavior works.

**Exit gate:** The slice meets its acceptance criteria and has passed the relevant checks.

### Stage 9 — Verify and review

Apply docs/QUALITY-GATES.md. Review code, architecture, data changes, security, accessibility, performance and operational readiness. Exercise normal, boundary and failure cases. Check the actual CI run, not just a local result.

Use the production-code-review and debug-and-verify skills when appropriate.

**Exit gate:** No unaccepted blocking defect remains, and the verification report is accurate.

### Stage 10 — Release and operate

Before release:
- confirm ownership and authorization;
- review the exact release diff and artifacts;
- verify configuration and secrets in the target environment;
- review database/data migrations and backup/restore;
- prepare release notes, monitoring and rollback;
- run a production smoke test;
- record known limitations and operational contacts.

After release, observe the system, handle incidents, update dependencies and documentation, and turn incidents into regression tests.

**Exit gate:** The release is traceable, monitored and recoverable.


## Stage 11 — Maintain, archive or retire

After release, schedule risk-proportionate maintenance reviews. Reassess dependencies, platform support, security advisories, access, backups, restore evidence, operational costs, incidents and user feedback. Use docs/MAINTENANCE-AND-RETIREMENT.md and templates/maintenance-review.md. When a project should stop, plan a controlled archive or retirement: identify dependencies, communicate with users, export and verify required records, revoke credentials, decommission services, confirm billing and preserve a final handover record. Use templates/project-retirement.md. Never claim data deletion, access revocation or service shutdown without verification.

**Exit gate:** The project has a named owner and review cadence, or an approved and evidenced retirement record.

## Principles that apply throughout

- The project requirements outrank an agent's defaults.
- Evidence outranks confident-sounding answers.
- Simple and maintainable outranks fashionable and complex.
- Small verified changes outrank large unreviewed code generation.
- Security and data integrity are designed in, not bolted on at release.
- No task is complete until its expected behavior is verified and reported honestly.
- Follow docs/MAKE-NO-MISTAKES.md for every stage.

## The agent's first task

For a new project or an existing project adopting ForgeKit, do not ask the agent to immediately build the whole application. Give it the available brief and repository instructions, then require it to:
1. inspect the actual repository, working tree and relevant project configuration;
2. provide a concise evidence ledger with source paths, observed facts and inspection limitations;
3. restate the problem, users, outcomes, non-goals and success measures;
4. identify existing behavior and constraints to preserve;
5. separate confirmed facts, assumptions, inferences and unanswered questions;
6. identify major risks and owner decisions;
7. research only material technology or domain uncertainties;
8. propose a project-specific, minimal architecture and bounded first slice with acceptance criteria and verification;
9. select only the templates that add decision value;
10. wait for approval before consequential implementation.

For a small bug fix or isolated change, skip project kickoff and follow the task-specific workflow instead.

## Worked example

See [Worked End-to-End Project Lifecycle](../examples/end-to-end-project-lifecycle.md) for a fictional, technology-neutral example that connects a project brief, feature specification, architecture decision, delivery slices, implementation evidence and verification report without inventing test results.

## Security and operational continuity checkpoints

For features that handle sensitive data, privileged actions or internet-facing entry points, use the threat-modeling skill and the [Security and Supply-Chain Guide](SECURITY-AND-SUPPLY-CHAIN.md) before implementation. Convert important threats into explicit requirements and tests; do not treat a threat-model document as proof of security.

Before a release, complete the [Release Checklist](../templates/release-checklist.md) and the applicable quality gates. For ownership changes or project closure, use the [Project Handover template](../templates/project-handover.md) to transfer operational knowledge, access ownership, known risks and outstanding work.
