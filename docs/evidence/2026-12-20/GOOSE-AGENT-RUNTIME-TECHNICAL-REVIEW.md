# Goose agent runtime — technical source review

**Review date:** 20 December 2026  
**Repository:** [aaif-goose/goose](https://github.com/aaif-goose/goose)  
**Reviewed source revision:** [`d7dcf763dfddd8e2fe123320fcee593c555406e6`](https://github.com/aaif-goose/goose/commit/d7dcf763dfddd8e2fe123320fcee593c555406e6)  
**Latest published release observed:** [v1.64.0](https://github.com/aaif-goose/goose/releases/tag/v1.64.0), published 17 December 2026  
**Method:** Read-only inspection of repository metadata, README, Apache-2.0 licence, SECURITY.md, Rust workspace manifest, selected permission/approval/shell/MCP/security/telemetry source files, and CI workflow. No clone, build, installation, execution, package download, MCP connection or account connection was performed.

## Executive decision

**Relevance: High (4/5). Decision: Monitor / reference-only. No integration approved.**

Goose is a substantial, actively maintained agent runtime with useful architecture and operational-security evidence for ForgeKit's agent-neutral lifecycle and tool-governance guidance. The most important lesson is a distinction between *permission/inspection controls* and *execution isolation*: a permission prompt, command heuristic, egress log or LLM-based inspection is not an OS sandbox.

ForgeKit already documents least privilege, untrusted external content, user approval for consequential actions, dependency review and isolated testing. This review adds an explicit warning that tool-level controls do not replace an external isolation boundary. No Goose runtime, skill, package, MCP server, extension, hosted service or installer is adopted.

## Identity, licence and maintenance snapshot

- GitHub metadata identifies the project as a public Rust repository under the Agentic AI Foundation, licensed Apache-2.0. At review time it reported 57,915 stars, 6,812 forks, 635 open issues and a latest push on 19 December 2026. Popularity is not a security or quality verdict.
- The reviewed `main` head is `d7dcf763dfddd8e2fe123320fcee593c555406e6`; GitHub reports its commit signature as verified.
- The root Cargo workspace declares version 1.64.0, Rust edition 2021 and minimum Rust version 1.95.0. It is a multi-crate workspace with a reusable `oi-kit` agent runtime and a complete Goose application.
- Release v1.64.0 was published on 17 December 2026. The GitHub release API marks the release `immutable: false`; selected assets expose SHA-256 digest metadata, but registry/release attestations and the correspondence between every distributed binary and the reviewed source were not independently verified.
- The README's CLI installation example pipes a remotely retrieved shell script directly to `bash`. This is convenient but is not a pattern ForgeKit should present as a default safe installation method; inspect and verify installer bytes before execution.

## Architecture and workflow contribution

The README distinguishes `oi-kit`, reusable Rust components for building agents, from Goose as a complete agent with desktop and CLI interfaces. It describes a state-machine runtime, tool operations, model providers, context management, resumable state and ACP integration. Rust exposes the full runtime; Python and Kotlin bindings are described as partial, and the oi-kit component is identified as alpha.

This is useful as an architecture reference for separating an agent runtime from its host interface, provider adapters, persistence, approval policy and tool integration. It is not a reason to make ForgeKit depend on a Rust agent runtime: ForgeKit's charter remains language- and vendor-neutral.

## Permission, execution and isolation findings

### Tool permissions and confirmations

The inspected permission manager defines three states: `AlwaysAllow`, `AskBefore` and `NeverAllow`. The configuration gives `NeverAllow` precedence over `AlwaysAllow`, and unlisted tools have no explicit configured level in that map. The tool-permission store also persists decisions keyed by tool name and a hash of the tool arguments, with optional expiry. The state-machine confirmation path checks that a response corresponds to a pending request before persisting it.

These are useful permission-management patterns, but an allow/deny decision is not process or filesystem confinement. Persistent grants also need review when tool identity, arguments, environment or the surrounding trust context changes.

### Shell execution and MCP extensions

The developer shell implementation is a process-launching facility, not evidence of a universal sandbox. Its platform-specific Flatpak path explicitly uses `flatpak-spawn --host` to execute commands on the host. The MCP stdio connector resolves and launches the configured command, passes configured arguments and environment variables, and supports an optional Docker-container execution path. The presence of an optional container path does not mean every extension is isolated by default.

The root SECURITY.md warns that Goose can take actions on the local machine and recommends a dedicated VM or container with limited privileges, reviewing generated code, avoiding sensitive information, requiring human confirmation for significant changes, decomposing complex tasks and connecting only reviewed MCP extensions. It also explicitly warns about prompt injection through untrusted content.

### Inspection controls are not enforcement boundaries

- The adversary inspector is optional and activated by a local `adversary.md` file. If no tool list is provided, its default scope is the `shell` tool. Its source comments and error branch explicitly state that review failures **fail open** and allow the tool call. It is an additional LLM-based review layer, not a fail-closed security boundary.
- The egress inspector extracts likely destinations from selected shell/web tool arguments using patterns and logs detected destinations. Its resulting inspection action is `Allow`, with confidence 0.0. This is visibility/telemetry, not network blocking or complete data-loss prevention. Shell syntax, aliases, scripts, runtime-generated URLs and unrecognized tools can evade simple text extraction.
- The MCP malware-check call is present before stdio process launch, but this source review did not establish its full coverage or prove that it prevents malicious behavior.

The practical lesson for ForgeKit is to state the control boundary explicitly: approval gates, command review, malware heuristics, tool deny lists and egress detection do not replace OS-level controls over process privileges, filesystem mounts, credentials and network access.

## Data, credentials and telemetry

- Goose supports many model providers and MCP connections. A configured provider or remote extension can involve sending task context, prompts, tool arguments or files to an external service; the exact flow depends on the selected provider, extension and configuration. This review did not audit every provider or endpoint.
- The inspected telemetry code has an explicit environment opt-in, `OTEL_INSTRUMENTATION_GENAI_CAPTURE_MESSAGE_CONTENT=true`, for capturing message content and tool arguments/results in telemetry spans. The code serializes message parts including text and document/image content. This setting therefore deserves deliberate privacy, retention, access-control and redaction review before enabling it.
- Provider secrets and OAuth credentials have dedicated storage paths and secret-management code. ACP client secrets inspected in the extension configuration are held in process memory under generated keys. This is not a complete credential-storage or memory-forensics audit.

## CI and engineering signals

The reviewed CI workflow pins its checkout, Rust toolchain setup and cache actions to full commit SHAs in the inspected revision. The main branch protection metadata lists five required checks, covering Rust formatting, Rust build/tests, Electron app tests/lint, generated schema freshness and Goose ACP npm packages. The workflow runs locked Cargo tests and includes additional target/feature checks, including WebAssembly and TLS configurations.

These are positive reproducibility and maintenance signals. They do not prove that all release artifacts are reproducible, that all dependencies are vulnerability-free, or that the runtime is safe under every host configuration.

## ForgeKit mapping and changes

**Workflow mapping:** agent-neutral lifecycle → repository context → plan/spec → implementation → verification → review; specifically tool governance, MCP integration review, human approval, secret handling and execution-environment design.

**Adapted improvement:** the Security and Software Supply-Chain Guide now states that tool-level permission/inspection controls are not OS isolation and calls for an independently enforced execution boundary for untrusted agent/code workloads. It names the controls to consider: disposable VM/container, unprivileged identity, restricted filesystem mounts, explicit network policy, short-lived credentials and human approval for consequential actions.

**No adoption:** Goose remains Monitor / reference-only. No runtime, CLI, binary, package, MCP server, provider, extension, script or installer was installed or executed. No dependency or CI gate was added.

## Review limitations and reopening conditions

This is a pinned, selected-source review—not a full code audit, dependency/SBOM audit, vulnerability assessment, artifact-provenance verification, privacy review, runtime test or certification of the permission/sandbox behavior. The full Rust and desktop dependency graph, release signing/attestations, all provider integrations, all extension transports and every security-inspector path remain outside scope.

Reopen only if a concrete ForgeKit use case requires evaluating Goose as an agent runtime or ACP backend. Before any pilot, identify the exact release artifact and digest, verify its source-to-artifact provenance and full dependency/licence inventory, review the exact provider/MCP data flows, and obtain explicit approval for a disposable non-sensitive environment with restricted credentials, filesystem and network. Do not infer that a passing agent-level permission check makes that environment safe.
