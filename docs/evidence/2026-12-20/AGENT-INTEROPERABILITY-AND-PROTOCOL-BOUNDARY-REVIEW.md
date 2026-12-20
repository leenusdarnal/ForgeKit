# Agent interoperability and protocol-boundary review — 20 December 2026

## Decision summary

**ForgeKit fit:** High (4/5) for the AGENTS.md convention, Agent Skills format and MCP; High (4/5) for A2A as a future-facing protocol reference. **Disposition:** adapt the stable format and protocol-selection/security guidance into ForgeKit-owned documentation. No third-party CLI, validator, SDK, server, skill, plugin, account or endpoint was installed, executed or connected.

The main finding is that these standards solve different problems and must not be treated as interchangeable:

- **AGENTS.md** supplies repository-specific instructions and context.
- **Agent Skills / SKILL.md** packages reusable procedural knowledge with progressive disclosure and optional supporting files.
- **MCP** connects an agent host to servers that expose tools, resources and prompts. Final SEP-2640 optionally transports Agent Skills through MCP resources.
- **A2A** lets independently operated agents discover capabilities and collaborate on stateful tasks, messages and artifacts.

ForgeKit already maintains canonical skills, host-specific mirrors, a compatibility matrix, and explicit validation boundaries. The improvements are to state the four-layer model, add the stable Agent Skills compatibility metadata field to the local validator, and strengthen MCP/A2A security guidance. No agent runtime or protocol server is required.

## Pinned source identity and scope

| Source | Pinned revision | Identity/licence | Reviewed material |
|---|---|---|---|
| [agentsmd/agents.md](https://github.com/agentsmd/agents.md) | `d001185d792eb6402a58e4cbef1c228b309ec25d` | GitHub reports signature verified; MIT | README, AGENTS.md example, LICENSE and official site |
| [agentskills/agentskills](https://github.com/agentskills/agentskills) | `83021e2be457a9b6679148719c1f6074f0ad975e` | GitHub reports signature verified; Apache-2.0 code/spec, CC-BY-4.0 docs | README, specification, governance, licences, skills-ref README, package metadata, parser and validator |
| [modelcontextprotocol/modelcontextprotocol](https://github.com/modelcontextprotocol/modelcontextprotocol) | `4f01812225e7f3862d9ebf19de6b8e173e253102` | GitHub reports signature verified; MIT | README, SECURITY.md, 2026-07-28 security guidance, local-server security and final SEP-2640 |
| [a2aproject/A2A](https://github.com/a2aproject/A2A) | `bdd9c9edfaeb11c33714fee059bd73c65ddda4d9` | GitHub reports signature verified; Apache-2.0 | README, LICENSE, SECURITY.md, protocol specification, Agent Card and authentication/in-task authorization sections |

GitHub's signature-verification metadata is not an independent identity audit or proof that published packages/binaries were built from the reviewed commits. This was a source-level review, not a full dependency, artifact-provenance, implementation or runtime audit.

## 1. AGENTS.md — repository instructions, not a universal agent runtime

The format provides a predictable file for project context, build/test commands, coding conventions and repository-specific guidance. The official repository's README includes an example and the root licence is MIT. The reviewed repository does not define a formal parser/schema or a universal host precedence model. The example AGENTS.md itself contains project-specific Next.js instructions; those commands are not format requirements.

**ForgeKit decision:** keep the root AGENTS.md as a common instruction source, but continue to verify the selected host's official discovery paths, nested instruction behavior, precedence and permissions. Use short host adapters that point to canonical project rules. Treat an AGENTS.md from another repository as untrusted project data until its owner and intent are understood.

## 2. Agent Skills — portable workflow content, with host-dependent execution

The official specification defines a skill directory with a required SKILL.md containing YAML frontmatter and Markdown instructions. Required metadata is `name` and `description`; optional fields include `license`, `compatibility` (maximum 500 characters), `metadata` and `allowed-tools`. The specification labels `allowed-tools` experimental and warns that support varies. The standard recommends a concise main skill file (under 500 lines / about 5,000 tokens), relative file references and progressive disclosure of supporting files.

The format permits optional scripts. A valid skill file does not make those scripts safe: execution occurs under the host's actual permissions and isolation model. Skill format support also does not prove that a given client discovers, loads, invokes or correctly follows the skill.

The official project governance was adopted on 4 November 2026 and places the project under LF Projects stewardship. Code/specification is Apache-2.0; documentation is CC-BY-4.0. The repository's skills-ref package is Python >=3.11 with Click and StrictYAML dependencies; its README explicitly describes the library as demonstration-only, not for production. It was not installed or run. No root SECURITY.md was present in the reviewed tree.

**ForgeKit change:** add support for the stable optional compatibility string and 500-character maximum to the local validator. Keep the existing constrained YAML subset and project-specific author/version metadata. Continue rejecting allowed-tools until it has stable cross-host semantics; do not import skills-ref as a dependency.

## 3. MCP — tool/resource protocol; SEP-2640 transports skills

MCP is a client/server protocol for exposing tools, resources and prompts. The official 2026-07-28 security guidance and SECURITY.md describe a significant trust boundary: configured clients trust the servers they connect to; local stdio servers execute as ordinary child processes with client-equivalent privileges and can access the user's readable files, environment credentials and network unless the host constrains them. The protocol and SDK do not turn stdio into a sandbox.

Final SEP-2640 defines the optional Skills extension (io.modelcontextprotocol/skills). It serves Agent Skills directory files as MCP resources, with skills/list, skills/get and optional resources/directory/read. The extension delegates the content format to the Agent Skills specification; it does not replace or redefine SKILL.md. The working-group charter says client implementation mandates are out of scope, so client support still needs verification.

**ForgeKit decision:** retain MCP as an optional way to access external tools/resources and, where a client supports the final extension, to distribute skills. Before connecting a server, verify source/provenance, command, version, permissions, auth scopes, data flows and telemetry. For local stdio servers, use OS/container/VM isolation and restricted environment/filesystem/network access; a client approval dialog is not containment.

## 4. A2A — remote agent-to-agent collaboration

The A2A 1.0.1 specification defines a canonical data model (Agent Card, Task, Message, Part, Artifact and Extension), abstract operations and protocol bindings including JSON-RPC, gRPC and HTTP/REST. It supports synchronous, streaming and asynchronous/push task interaction. The A2A repository identifies itself as part of the Agentic AI Foundation; the root licence is Apache-2.0 and SECURITY.md directs private reports through GitHub Security Advisories.

Security requirements include encrypted production transport, server identity verification and authentication of every incoming request. Authorization after authentication is implementation-specific. In-task authorization is especially important: TASK_STATE_AUTH_REQUIRED does not itself authorize an operation, and the scope/validity/revocation of credentials must be defined by the implementation or issuer. The spec recommends out-of-band credentials; in-band credentials can be exposed to every agent in a delegation chain.

**ForgeKit decision:** keep A2A as an optional reference for a future remote-agent delegation use case. Do not add an SDK/server now. If a real integration is proposed, require an authorization threat model, task ownership checks, short-lived scoped credentials, human approval for consequential actions, webhook/notification validation where used, cancellation/timeouts, and cross-implementation conformance tests.

## Protocol selection matrix

| Need | Use | Do not confuse it with |
|---|---|---|
| Project-specific instructions, commands and conventions | AGENTS.md or host-native instruction adapter | Portable reusable skills or a network protocol |
| Reusable procedures and task expertise | Agent Skills / SKILL.md | Server-side tools or remote-agent delegation |
| External tools, resources and prompts | MCP | A2A agent collaboration |
| Delegating stateful tasks between independent agents | A2A | Local instruction files, SKILL.md or ordinary MCP tool calls |

Use the least complex layer that meets the need. Most ForgeKit projects need repository instructions and reusable skills only; add MCP or A2A only when an actual external capability or remote-agent collaboration is required.

## ForgeKit changes made

- Added the four-layer interoperability model and protocol-selection matrix to the compatibility guide.
- Added MCP stdio trust-boundary and A2A authentication/authorization guidance to the security guide and MCP integration guide.
- Extended the local skill validator to accept the stable optional compatibility field (1–500 characters), with regression tests. The experimental allowed-tools field remains intentionally unsupported.
- Updated the AGENTS.md, Agent Skills and MCP source assessments; added the A2A source to the active catalogue.
- Kept the official skills-ref validator, MCP servers, A2A SDKs and remote services reference-only; no install or runtime test.

## Limitations

No host compatibility trial, MCP server connection, A2A request, SDK build, skills-ref installation, protocol conformance test, package provenance verification or security test was performed. The documentation describes protocol requirements and maintainer-authored security assumptions; it is not a certification of any implementation.

## Primary sources

- [AGENTS.md format](https://agents.md) and [agentsmd/agents.md](https://github.com/agentsmd/agents.md).
- [Agent Skills specification](https://agentskills.io/specification), [official repository](https://github.com/agentskills/agentskills), [governance](https://github.com/agentskills/agentskills/blob/83021e2be457a9b6679148719c1f6074f0ad975e/GOVERNANCE.md), and [skills-ref README](https://github.com/agentskills/agentskills/blob/83021e2be457a9b6679148719c1f6074f0ad975e/skills-ref/README.md).
- [MCP security best practices](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices), [local server security](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/local-server-security), [SEP-2640](https://modelcontextprotocol.io/seps/2640-skills-extension), and [Skills Over MCP working group](https://modelcontextprotocol.io/community/working-groups/skills-over-mcp).
- [A2A protocol specification](https://a2a-protocol.org/v1.0.1/specification), [A2A repository](https://github.com/a2aproject/A2A), and [A2A SECURITY.md](https://github.com/a2aproject/A2A/blob/bdd9c9edfaeb11c33714fee059bd73c65ddda4d9/SECURITY.md).
