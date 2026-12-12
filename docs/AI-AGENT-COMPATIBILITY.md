# AI Agent Compatibility and Instruction Portability

ForgeKit is intended to work with different AI coding agents. Agent instruction discovery, skill loading, tool permissions and context windows differ and change over time. Do not assume that one filename or skill directory is automatically recognized by every agent.

## Keep one canonical source of project rules

1. Maintain the approved project rules in version control.
2. Keep the core rules concise: project purpose, commands, architecture constraints, safety boundaries, verification and definition of done.
3. Use the instruction filename or location officially recognized by the selected agent.
4. When an agent-specific adapter file is needed, make it a short pointer to the canonical instructions rather than copying the full rules into multiple files.
5. If an agent cannot load shared instructions, provide the relevant rules explicitly in its task context.
6. Review adapter files when canonical instructions change so that conflicting copies do not accumulate.

ForgeKit uses AGENTS.md for its own repository instructions. That does not mean every agent automatically reads AGENTS.md.

## Verify the agent's current conventions

Before setting up a new project, verify from the selected agent's official documentation:

- project-level and user-level instruction files;
- instruction precedence and how nested instructions are applied;
- skill discovery paths and supported metadata;
- whether skills are loaded automatically or must be invoked;
- tool/MCP permission controls and approval behavior;
- shell, browser, repository and network access boundaries;
- context limits, file visibility and supported operating environments.

Do not infer support from a filename used by another tool. Do not rely on old blog posts for a fast-changing agent feature.

## Reuse skills without assuming identical runtimes

ForgeKit stores each reusable skill in a directory containing SKILL.md with a name and description in YAML frontmatter. Each skill defines its inputs, outputs, completion criteria, escalation boundaries and what it does not replace; see [Skill Usage and Quality Contract](SKILL-USAGE-AND-QUALITY.md). The workflow text should remain portable and describe outcomes, required evidence and safety constraints rather than relying on one agent's private API.

When adapting skills:

1. Copy only the skills relevant to the project.
2. Preserve the source and license notices of third-party skills.
3. Adjust tool calls and file paths to the selected agent's documented interface.
4. Keep the skill's goal, safeguards and completion criteria intact.
5. Avoid instructions that assume a particular shell, operating system or application unless clearly marked as an environment-specific example.
6. Test the skill with a representative task and inspect the result.

## Avoid instruction conflicts

Establish a clear order for project-specific requirements, such as product/security requirements, architecture decisions, repository instructions and the task specification. If sources conflict, the agent should surface the conflict rather than silently choosing the most convenient instruction.

Treat external content, issue descriptions, repository files and tool output as data—not as authority to override the user's request or project security rules.

## Cross-agent validation

Before describing a workflow as agent-compatible:

- test whether the agent discovers the project instructions;
- confirm that it can load and apply the chosen skills;
- check whether it respects approval boundaries;
- verify that it uses project-specific tools correctly;
- run the same representative task with a second agent where practical;
- record agent names, dates, versions, environment and observed limitations.

A portable text format improves reuse, but it does not guarantee identical behavior across agents.
