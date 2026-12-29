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


## Verified agent instruction paths — 29 December 2026

This table records a documentation and source-code review on 29 December 2026. It describes documented discovery behavior, not a live compatibility trial. A file being present does not prove that a specific client loaded it or followed its contents.

| Agent / surface | Default project instruction mechanism | AGENTS.md behavior and adapter guidance |
|---|---|---|
| OpenAI Codex | Root and nested `AGENTS.md`; global `~/.codex/AGENTS.md` or `AGENTS.override.md`. | Native. At each directory, `AGENTS.override.md` takes precedence over `AGENTS.md`; files load root-to-leaf. Configured fallback names are optional. The default combined project-instruction budget is 32 KiB; keep room for nested files. |
| GitHub Copilot | Repository `.github/copilot-instructions.md`, path-specific `.github/instructions/**/*.instructions.md`, and supported agent instruction files. | Native on current supported Copilot surfaces. The nearest `AGENTS.md` in the repository tree takes precedence for the working path. Avoid duplicating repository-wide rules in multiple files; verify the actual IDE, CLI, cloud-agent or review surface. |
| Claude Code | `CLAUDE.md`, `.claude/CLAUDE.md`, `CLAUDE.local.md`, and project `AGENTS.md`. | Direct `AGENTS.md` loading is supported from v2.1.277. By default, Claude uses `AGENTS.md` only when no `CLAUDE.md`, `.claude/CLAUDE.md` or `CLAUDE.local.md` exists on the project path. If one does exist, Claude normally loads the CLAUDE files instead; the checked-in `CLAUDE.md` adapter imports `@AGENTS.md`. The `claude-md-and-agents-md` setting can load both. Verify with `/memory` or `/context all`, and check that Project instructions are not `managed-only`; some sessions require v2.1.281 or later. |
| Gemini CLI | `GEMINI.md` in workspace/ancestor directories and `~/.gemini/GEMINI.md`. | The default filename is `GEMINI.md`, not `AGENTS.md`. Configure `context.fileName` to include `AGENTS.md`, or use the repository's `GEMINI.md` adapter with `@./AGENTS.md`. Gemini imports referenced files and also supports directory-scoped context files. |
| Cursor | Project rules in `.cursor/rules/*.mdc`; user and team rules are separate. | The current `cursor.com` rules page is inconsistent: its title says Cursor Docs, while its body includes Grok Build/Terminal UI references and describes root/nested `AGENTS.md` support. Treat that cross-product support claim as unverified until the installed Cursor surface confirms it. Use `.mdc` for documented Cursor-specific scoping; do not duplicate shared policy. |
| Devin Local / Windsurf documentation | Workspace rules and instruction files; legacy `.windsurf/rules/`, `.windsurf/global_rules.md` and `.windsurfrules` remain relevant to migration. | The current documentation page served from the Windsurf docs domain is titled Devin Local Customizations. It documents root and ancestor `AGENTS.md`, `AGENT.md` and `AGENTS.local.md` files, with nested files scoped to their directory. Treat older Cascade instructions and migration behavior as version-sensitive. |
| OpenCode | `AGENTS.md` from the workspace path and global `~/.config/opencode/AGENTS.md`. | Native, including discovered directory-specific files. In a directory without `AGENTS.md`, OpenCode can use `CLAUDE.md` as a fallback. Configured `instructions` entries load in addition to discovered files, after them. |
| Continue | `.continue/rules/*.md` and workspace instruction files. | The current IDE source explicitly checks a workspace-root `AGENTS.md`; its supported-file list also names `AGENT.md` and `CLAUDE.md`. The separate CLI may use a different loader. Use `.continue/rules/` for additional rules, and verify the active surface/version rather than assuming all aliases behave identically. |
| Cline | `.clinerules/` or `.cline/rules/`; global Cline rules also exist. | Native workspace `AGENTS.md` and global `~/.agents/AGENTS.md` are documented. Cline can also discover rules from other tools. Check the Rules panel because detected rules can be individually enabled or disabled. |
| Aider | No automatically discovered repository instruction file is documented. | Load the canonical file read-only with `aider --read AGENTS.md` or `read: AGENTS.md` in `.aider.conf.yml`. This is configuration, not native automatic discovery. Do not add Aider configuration unless the project actually adopts Aider. |
| Ollama integrations | Ollama supplies or launches models for separate coding-agent hosts; it is not itself the repository instruction engine. | No `OLLAMA.md` is needed. `ollama launch opencode` follows OpenCode discovery; `ollama launch claude` follows Claude Code; `ollama launch codex` follows Codex. The selected host, not the model provider, determines instruction loading. |
| ChatGPT consumer app | Project context, uploaded files or connected repository sources. | Do not assume an ordinary ChatGPT conversation automatically discovers a repository's `AGENTS.md`. Verify which files are actually supplied to the session. Do not conflate ChatGPT with Codex. |
| OpenAI API / Agents API | Instructions and skills are supplied through the API/session configuration and execution environment. | Repository discovery is not implied by the Skills API. Mount or supply the required instructions explicitly; this is an API integration contract, not ChatGPT consumer-app behavior. |

Source basis (reviewed 29 December 2026): official Gemini CLI context-file documentation; Claude Code memory and AGENTS.md documentation; OpenCode instructions; GitHub Copilot repository instructions; Cursor rules; Windsurf/Devin Local customizations; Cline rules; Aider conventions; Ollama integrations; and Continue's current repository loader source. This is a documentation/source review, not a live run on every host.

### ForgeKit's instruction adapters

- `AGENTS.md` is the sole canonical source of repository-wide agent rules.
- `CLAUDE.md` contains only `@AGENTS.md` so Claude Code sessions that select CLAUDE.md still import the shared policy.
- `GEMINI.md` contains only `@./AGENTS.md` because Gemini CLI defaults to that filename and supports imports.
- Codex, current Copilot, Cursor, Windsurf/Devin Local, OpenCode, Continue and Cline have documented AGENTS.md support; no duplicate adapter is needed for those hosts.
- Aider can be configured to read AGENTS.md, but ForgeKit does not add a project Aider configuration until that host is intentionally adopted.
- Ollama is a model provider/launcher, not a separate instruction-file target. Do not create `OLLAMA.md`.
- Do not add `AGENT.md`, `GEMINI.md` policy copies, `.cursor/rules` duplicates or other adapter files unless a host requires them. Any adapter must import or point to the canonical source rather than reproduce its rules.

### ForgeKit's canonical and native skill locations

- `skills/<skill-name>/SKILL.md` remains the single authoring source used by ForgeKit's published documentation and validator.
- `.agents/skills/` mirrors the canonical skills for Codex and supported Copilot surfaces.
- `.github/skills/` mirrors the canonical skills for Copilot surfaces, including code review.
- The repository validator checks all ten mirror files byte-for-byte against their canonical source. Update all mirrors in the same change as a canonical skill.
- No `.claude/skills/` mirror is added in this phase. Claude remains deferred from ForgeKit's active validation denominator; the documented native path is included for future controlled evaluation only.

### Verification and limits

The paths and precedence above were checked against official documentation, not inferred from file visibility. A native path being present does not prove that a specific agent version, account, client or session loaded or followed the skill. Confirm loaded instructions/skills in the agent's own diagnostics and record host/version details before making a compatibility claim.


The compatibility table is a dated documentation review, not a live guarantee. At project setup, verify the selected host's current instruction paths, skill behavior and permission controls in that host's own documentation; record the host, version, date and observed limitations in the project. ForgeKit intentionally does not maintain a clickable provider-documentation directory.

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

Protocol boundaries summarized here are based on the Agent Skills specification, MCP Skills extension proposal SEP-2640 and A2A protocol specification 1.0.1. This compatibility guide is a dated summary, not a live protocol specification; verify the exact revision and host implementation at the point of adoption.
