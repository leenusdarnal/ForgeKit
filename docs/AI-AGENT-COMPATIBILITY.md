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


## Verified agent instruction and skill paths — 20 December 2026

The following table records paths and behavior checked against current official product documentation on 16 December 2026. Support varies by agent surface and version; the table is not a claim that every client has been exercised in a live compatibility trial.

| Agent / surface | Project instruction files | Project skill path | Discovery and precedence caveats |
|---|---|---|---|
| OpenAI Codex (CLI and supported Codex surfaces) | Project `AGENTS.md` files from the repository root through the current working directory; global instructions from `~/.codex/AGENTS.md` or `~/.codex/AGENTS.override.md`. | Repository `.agents/skills/<skill-name>/SKILL.md` (including applicable parent directories); personal `~/.agents/skills/<skill-name>/SKILL.md`. Codex also has admin and bundled skill locations. | Global `AGENTS.override.md` takes precedence over global `AGENTS.md`. At each project directory, `AGENTS.override.md` takes precedence over `AGENTS.md`; applicable files are concatenated root-to-leaf, so deeper guidance comes later. Other filenames are ignored unless configured as fallback names. Verify the active instructions in the actual Codex session. Codex CLI, IDE extension and ChatGPT app are distinct surfaces; do not assume identical runtime or permission behavior. |
| GitHub Copilot | `.github/copilot-instructions.md` for repository-wide guidance; `.github/instructions/**/*.instructions.md` for path-specific guidance; agent instruction files such as `AGENTS.md`, `CLAUDE.md` or `GEMINI.md` on supported surfaces. | Project `.github/skills/`, `.agents/skills/` or `.claude/skills/`; personal `~/.copilot/skills/` or `~/.agents/skills/`. | Support varies by client, feature and IDE version; consult GitHub's live support matrix. GitHub.com Copilot Chat documents a precedence order, while most other clients combine applicable files without a universal order. For Copilot code review, review-focused skills should be placed in `.github/skills/`; code review reads instructions and skills from the PR head branch. |
| Claude Code | `CLAUDE.md` or `.claude/CLAUDE.md`; nested files and `.claude/rules/` can add scoped guidance. `AGENTS.md` is supported in current versions. | Project `.claude/skills/<skill-name>/SKILL.md` (including supported nested/additional directories); personal `~/.claude/skills/<skill-name>/SKILL.md`. | Direct `AGENTS.md` support requires v2.1.277 or later and the built-in AGENTS support must be enabled. By default, Claude uses `AGENTS.md` only when no `CLAUDE.md`, `.claude/CLAUDE.md` or `CLAUDE.local.md` exists in the working directory or an ancestor. Set Project instructions to `claude-md-and-agents-md` to load both. `AGENTS.override.md` is not a documented instruction filename. Claude compatibility trials remain deferred. |
| ChatGPT consumer app | No general repository-local instruction filename or automatic `AGENTS.md` discovery contract is documented for ordinary ChatGPT conversations. | Do not assume local `skills/` or `.agents/skills/` files are automatically discovered by the consumer app. | Supply project material through the available Project context, uploaded files or an authorized connected repository source, and verify what is actually available in the conversation. Do not conflate ChatGPT with Codex CLI. |
| OpenAI API / Agents API | Instructions are supplied through the API/session configuration; repository `AGENTS.md` discovery is not implied by the Skills API. | Skills must be attached explicitly through the supported skill reference or registered capability directories in the session environment. | The API documentation describes explicit skill mounting and sandbox paths. This is an API integration contract, not a promise that a ChatGPT UI session reads repository files automatically. |

### ForgeKit's canonical and native skill locations

- `skills/<skill-name>/SKILL.md` remains the single authoring source used by ForgeKit's published documentation and validator.
- `.agents/skills/` mirrors the canonical skills for Codex and supported Copilot surfaces.
- `.github/skills/` mirrors the canonical skills for Copilot surfaces, including code review.
- The repository validator checks all ten mirror files byte-for-byte against their canonical source. Update all mirrors in the same change as a canonical skill.
- No `.claude/skills/` mirror is added in this phase. Claude remains deferred from ForgeKit's active validation denominator; the documented native path is included for future controlled evaluation only.

### Verification and limits

The paths and precedence above were checked against official documentation, not inferred from file visibility. A native path being present does not prove that a specific agent version, account, client or session loaded or followed the skill. Confirm loaded instructions/skills in the agent's own diagnostics and record host/version details before making a compatibility claim.

Official references:

- [Codex — custom instructions with AGENTS.md](https://developers.openai.com/codex/guides/agents-md)
- [Codex — agent skills and discovery locations](https://developers.openai.com/codex/skills)
- [Codex customization overview](https://developers.openai.com/codex/concepts/customization)
- [OpenAI API — Skills](https://developers.openai.com/api/docs/guides/tools-skills)
- [GitHub Copilot — custom instructions and precedence](https://docs.github.com/en/copilot/concepts/prompting-and-context/custom-instructions)
- [GitHub Copilot — custom instruction support matrix](https://docs.github.com/en/copilot/reference/custom-instructions-support)
- [GitHub Copilot — agent skills](https://docs.github.com/en/copilot/concepts/customizations/agent-skills)
- [GitHub Copilot — code review customization](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/use-code-review)
- [GitHub Copilot CLI — skill locations and priority](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference)
- [Claude Code — project instructions and AGENTS.md behavior](https://code.claude.com/docs/en/memory)
- [Claude Code — skill locations](https://code.claude.com/docs/en/skills)


## Interoperability layers: instructions, skills, tools and agents

These formats and protocols solve different problems. Choose the smallest layer that meets the need:

| Need | Use | Boundary |
|---|---|---|
| Repository-specific context, commands and conventions | `AGENTS.md` or the selected host's native instruction adapter | A filename convention does not guarantee discovery or define one universal precedence order. |
| Reusable procedures and task expertise | Agent Skills (`SKILL.md`) | A portable content format does not guarantee host loading, invocation, permissions or safe script execution. |
| External tools, resources and prompts | Model Context Protocol (MCP) | MCP connects a client to servers; it is not itself an agent-to-agent task protocol. |
| Delegation between independent remote agents | Agent2Agent (A2A) | A2A manages agent discovery and task/message/artifact exchange; it does not replace repository instructions or skills. |

The Agent Skills format is independent of MCP. The final MCP Skills extension (SEP-2640) optionally serves Agent Skills files as MCP resources; it does not redefine the SKILL.md format. Client support for the extension must be checked rather than assumed.

Use repository instructions and skills alone for most projects. Add MCP only when a project needs external tools/resources. Add A2A only when it needs delegation between independently operated agents. Do not add either protocol merely to make a project appear agent-compatible.

### Stable metadata and host portability

The Agent Skills specification defines `compatibility` as an optional string of up to 500 characters for genuine environment requirements. ForgeKit's validator supports that field. The `allowed-tools` field remains experimental in the specification and has inconsistent host support; ForgeKit does not use it as a permission boundary. A SKILL.md file cannot grant or enforce tool permissions, and its presence does not prove that a host loaded or followed it.

Official protocol references: [Agent Skills specification](https://agentskills.io/specification), [MCP Skills extension SEP-2640](https://modelcontextprotocol.io/seps/2640-skills-extension), [A2A protocol specification 1.0.1](https://a2a-protocol.org/v1.0.1/specification).
