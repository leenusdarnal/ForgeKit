# E2B Runtime — technical source and deployment-security review

**Review date:** 20 December 2026  
**Runtime repository:** [e2b-dev/runtime](https://github.com/e2b-dev/runtime)  
**Reviewed runtime revision:** [`7e86344ae76c1a9a07c7bb9b7ac3cca6cd9b627b`](https://github.com/e2b-dev/runtime/commit/7e86344ae76c1a9a07c7bb9b7ac3cca6cd9b627b)  
**SDK repository:** [e2b-dev/E2B](https://github.com/e2b-dev/E2B), reviewed at `75a7d664636b25d3393e90a69de41e8a47cf0aa7`; latest observed SDK release `e2b@2.68.0` (14 December 2026).  
**Method:** Read-only GitHub source/API inspection and official E2B documentation. Reviewed runtime architecture, Firecracker/network firewall paths, egress tests, API secret/network handlers, Embed Compose documentation and usage-report implementation, SDK metadata/release/README and E2B security/secret/safe-execution documentation. No clone, build, package download, install, execution, deployment, account connection, API key or security test was performed.

## Executive decision

**Relevance: High (4/5). Decision: Adapt / Monitor; reference-only. No executable integration approved.**

E2B is a useful architecture reference for ForgeKit's guidance on executing untrusted agent-generated code. Its open-source runtime describes one Firecracker microVM per sandbox, per-sandbox network namespaces and nftables egress policy, a control-plane/data-plane split, sandbox lifecycle/snapshots, and a secret-management design that can keep credential values outside the guest.

The review also found deployment and privacy conditions that make a blanket "secure sandbox" recommendation unsafe. In particular, E2B's own Embed guide warns that its orchestrator control API on port 5008 is unauthenticated and that twelve ports bind all host interfaces; nine must remain unreachable. Embed also sends a daily usage report by default, with an opt-out. SDK documentation says outbound internet access is enabled by default unless disabled or constrained. These are configuration and operational trust boundaries, not reasons to reject the architecture.

**ForgeKit change:** extend the existing execution-boundary guidance with a practical per-task sandbox checklist: default-deny outbound network where feasible, private/authenticated ingress, per-user/session authorization, strict lifetime and resource limits, secrets kept outside guest environment/filesystem, and explicit telemetry/data-flow review. E2B itself remains reference-only. No dependency, hosted service, MCP server, account, CI gate or runtime was added.

## Identity, licence and provenance snapshot

### Runtime repository

- Public repository: `e2b-dev/runtime`; GitHub reports Go as the primary language and declares Apache-2.0 at the repository root.
- Reviewed main head: `7e86344ae76c1a9a07c7bb9b7ac3cca6cd9b627b`, last pushed 20 December 2026. GitHub's commit verification reports this head as **unsigned**. Do not describe it as a signed or verified commit.
- The repository's root `SECURITY.md` path returned 404 during this review. E2B's public [security page](https://e2b.dev/security) gives a security contact and says testing against E2B requires prior written consent. This review performed no testing.
- No full Go module dependency/licence/SBOM audit, build reproducibility assessment, binary provenance check, vulnerability assessment or review of every package was performed.

### SDK repository

- Public repository: `e2b-dev/E2B`, root licence Apache-2.0.
- Reviewed SDK `main` head `75a7d664636b25d3393e90a69de41e8a47cf0aa7`; GitHub reports its commit signature as verified.
- Latest observed release: `e2b@2.68.0`, published 14 December 2026. GitHub marks the release immutable=false and lists no release assets. The release notes include proxy handling that throws on unsupported runtimes rather than silently bypassing a configured proxy, sandbox lifecycle timeout behavior, secret placeholder changes and dependency security updates. No npm/PyPI artifact digest or registry provenance was independently verified.
- The SDK README's basic install/run example is not a security configuration. Do not infer a safe deployment from the short getting-started example.

## Runtime architecture and useful patterns

The runtime README and `docs/ARCHITECTURE.md` describe a Go control plane, per-node orchestrator, Firecracker microVMs, an in-VM `envd` process/filesystem API, edge/client proxy, template builder, Postgres/Redis state, ClickHouse observability and object storage for templates/snapshots.

The runtime claims one Firecracker microVM per sandbox, each with its own cgroup and network namespace, plus an nftables egress firewall and SNI/Host-inspecting domain allow/deny lists. It separates control-plane placement/state from data-plane execution: the API decides where a sandbox runs; the node orchestrator controls Firecracker, networking, storage and cgroups. Sandbox traffic does not pass through the API.

Templates and pauses use memory/disk snapshots, copy-on-write root filesystems and lazy page loading. This improves startup speed but means pause/resume is a persistence decision: memory and filesystem state can survive pause. A sandbox ID is not itself an authorization policy; backend ownership checks must govern who may create, access, resume, inspect or kill a sandbox.

These are source/documentation observations, not independent verification of the Firecracker isolation boundary or a security certification.

## Network controls and defaults

### Source-level firewall behavior

- `packages/orchestrator/pkg/sandbox/network/firewall.go` builds an nftables filter chain inside each slot's network namespace and maintains predefined/user allow and deny sets.
- The dedicated `DenyEgress` path is materially stronger than a normal destination deny list: the inspected `deny_egress_test.go` verifies an all-protocol catch-all drop, including TCP, with only established/related traffic accepted for the control path. It explicitly removes the allow-set acceptance and proxy head rules in isolated mode.
- The root README describes per-sandbox egress firewall rules; the official SDK docs describe outbound internet access as **on by default** unless `allowInternetAccess: false` or explicit `network.allowOut/denyOut` rules are used.
- The API network-update handler validates egress entries and gates BYO proxy configuration behind a feature flag. This is not a substitute for validating the deployed firewall rules and ingress exposure.

**ForgeKit lesson:** for untrusted code, start from no outbound network and add narrow destinations only when the task needs them. If a product requires outbound access, define and test allowlists, DNS behavior, IP/domain resolution, redirects, proxy behavior and private/internal address denial. A textual URL allowlist alone is not proof of network confinement.

### Ingress and self-hosted Embed warning

The Embed Compose guide explicitly says twelve ports bind on every host interface. It says only the dashboard/application ports should be exposed to trusted clients and the other nine must be unreachable on every host address. It identifies the orchestrator's port 5008 as an **unauthenticated control API that creates and kills sandboxes** and says it must remain unreachable; the documented remote workflow uses SSH tunnels.

This is a high-impact operational requirement. Do not deploy Embed by simply opening the Compose ports to a LAN or public interface. Before any deployment, map every listener, bind address, host firewall rule, reverse proxy, authentication boundary and management route. Do not expose an unauthenticated control plane.

## Secrets, credentials and identity

E2B's official [Secrets article](https://e2b.dev/resources/introducing-e2b-secrets) describes keeping secret values in a store outside the sandbox and injecting them into configured HTTPS request headers at the egress layer. The runtime API has dedicated secret management handlers, project/team scoping, authentication, a backend timeout, fixed client-facing errors and protections against forwarding backend values into public errors/logs/spans. The SDK release notes describe randomized secret placeholders. The runtime README also describes workload identity for short-lived tokens.

This is a useful design pattern, not a claim that credentials are harmless once a sandbox exists. If a credential is placed in an environment variable, file, process argument or model-visible output, code in that sandbox can read, print or exfiltrate it. Egress-side secret injection reduces exposure of the raw value inside the guest, but still grants the sandbox authority to use the permitted destination and operation. E2B's own documentation says credentials remain a major residual risk; per-host request transforms are described as public beta in the reviewed material.

The full secrets-store implementation, cryptographic key lifecycle, every egress transform, workload identity issuer and all provider data flows were not audited. Treat these features as candidates for further review, not proof of end-to-end secret safety.

## Lifecycle, ownership and resource controls

Official E2B guidance recommends a fresh sandbox per user session, backend-side association of authenticated user/session/sandbox IDs, and ownership checks on every execute/read/resume operation. It also recommends setting both sandbox lifetime and per-execution timeouts, disabling network access when unnecessary, using private sandbox URLs and explicitly killing one-off sandboxes in a `finally` block.

The documentation notes that code which ignores an interrupt (for example, some native extensions or child processes) may outlast an interpreter-level run timeout. A paused sandbox can preserve memory and files and, according to the reviewed guidance, may have no automatic expiry. A pause is therefore not equivalent to destruction.

**ForgeKit lesson:** use layered timeouts (request, command and sandbox), CPU/memory/disk/process limits, cancellation and cleanup; define maximum pause retention and snapshot deletion; and test that child processes cannot outlive the intended job boundary. Authorize every operation server-side; never rely on possession of a sandbox identifier alone.

## Telemetry and data handling

The self-hosted Embed Compose documentation and `embed/compose/scripts/usage-report.sh` show a daily usage report sent to `https://telemetry.e2b.dev/v1/events` by default. The script reports installation identifier, runtime/API image tags, install shape/distribution and optional organization domain; machine architecture and coarse CPU/memory bands; cloud/provider and configured limits; and daily aggregate sandbox create/resume counts, peak concurrency, distinct teams, vCPU-hours and memory GiB-hours. The documentation says it contains no source code, customer data or logs and names no person, team or sandbox. It can be disabled in place with `usage-report.sh off` or configured with `E2B_USAGE_REPORT=off`; the off choice is stored with install data and a data-volume wipe resets that state unless the environment setting is kept.

This is more transparent than silent telemetry, but still a cross-boundary data flow that operators should know about. ForgeKit should recommend documenting telemetry endpoints, payload fields, identifiers, defaults, retention, opt-out persistence and reset behavior before deploying third-party infrastructure. The runtime also exports OpenTelemetry; the Embed guide says the optional built-in collector is separately configured.

## CI, tests and engineering signals

The reviewed source includes unit/integration tests for sandbox network updates, firewall behavior, secret handling, authentication and token flows. The privileged `DenyEgress` firewall integration test requires root and skips otherwise; a skipped privileged test must not be counted as having exercised kernel firewall behavior in an environment where it did not run. The Embed README provides operational preflight and known-limitations documentation.

The runtime repository is active, but the reviewed latest main commit is unsigned. This source review did not independently run tests, verify release binaries, inspect every workflow/action pin, audit the full dependency graph, inspect all cloud IAM/Terraform/Kubernetes deployments or test firewall behavior on a host. CI/source presence is not equivalent to verified production isolation.

## ForgeKit mapping and recommended adaptations

**Workflow mapping:** agent-neutral lifecycle → implementation and tool execution → isolated verification → review; especially untrusted code execution, MCP/tool integration, credential handling, network egress, task cleanup and deployment operations.

Adapt these technology-neutral rules into ForgeKit guidance:

1. **Select isolation by risk.** A process/container may be adequate for low-risk trusted tasks; arbitrary model-generated code or hostile inputs may require a stronger VM/microVM boundary. Document the threat model and host assumptions.
2. **Default-deny network.** Disable egress by default; add explicit destinations only when needed; test DNS, redirects, proxy and private-address behavior. Separate ingress from egress.
3. **Authenticate ingress.** Keep management/control APIs private. Require per-user/session authorization for execute, file, port-forward, pause, resume and kill operations.
4. **Keep credentials outside the guest.** Prefer short-lived scoped credentials or a trusted egress broker; never assume an environment variable is secret from the code running in that environment.
5. **Bound and destroy work.** Apply request, process and sandbox timeouts, CPU/memory/storage quotas, cancellation, child-process cleanup and explicit destruction. Treat snapshots/paused sandboxes as retained sensitive state.
6. **Make telemetry visible.** Record endpoints, fields, identifiers, default/opt-in behavior, opt-out, persistence, retention and deletion implications.

These are guidance improvements, not a recommendation to deploy E2B. No product SDK, runtime, container image, Terraform module, Helm chart, script, API key, account or hosted service was used.

## Limitations and reopening conditions

This review is selected-source inspection, not a full security audit, Firecracker escape assessment, penetration test, compliance audit, SBOM/dependency review, cloud IAM review, artifact-provenance assessment, runtime benchmark or operational deployment. The managed-cloud security page contains vendor statements (including microVM isolation, encryption and SOC 2 claims); the SOC 2 report and penetration-test report were not independently inspected. E2B requests prior written consent before testing its service.

Reopen only if ForgeKit has a concrete need for a managed or self-hosted execution sandbox. Before any pilot: obtain explicit approval; choose a pinned artifact/release; verify provenance and full dependency/licence inventory; inspect cloud IAM, host ports, firewall, TLS, secrets, telemetry, storage/snapshot retention and upgrade/patch processes; secure written authorization for any service testing; and test only in a disposable non-sensitive environment with restricted credentials and network access. Do not use the self-hosted Embed default Compose deployment on an exposed host without first enforcing the documented port restrictions.
