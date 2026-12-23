# Security and Software Supply-Chain Guide

Security and supply-chain controls should be proportionate to the project's risks. ForgeKit does not require a specific scanner, package manager, CI provider or cloud platform.

## 1. Identify what must be protected

Record assets, trust boundaries, actors, data sensitivity, privileged operations, external dependencies, deployment environments and likely abuse cases. Use the threat-modeling skill for material features or sensitive systems.

Classify data and define collection, access, retention, deletion, backup and recovery requirements. Minimize the data and privileges required.

## 2. Select dependencies deliberately

Before adopting a dependency, service, action, model or integration:

- confirm it solves a documented need;
- inspect its authoritative source and maintainer identity;
- review its license and intended-use restrictions;
- check release cadence, support policy and security advisories;
- inspect transitive dependencies and installation scripts;
- assess permissions, network behavior, telemetry and data handling;
- consider total cost, portability and exit strategy;
- test it in a limited environment before broad adoption.

A high download count, popular list or generated recommendation is not proof of safety.

## 3. Make builds and dependencies reproducible

Where the ecosystem supports it:

- commit the appropriate dependency lockfile;
- use reproducible or constrained version resolution;
- record runtime/compiler/toolchain versions;
- separate production dependencies from development-only dependencies;
- review dependency changes and unexpected lockfile churn;
- use trusted package registries and verify package identity;
- preserve build inputs and release metadata needed to reproduce an artifact.

Do not blindly pin every library forever. Use an intentional update process and security review.

### External agent skills and plugins

Treat third-party skills, plugins and instruction bundles as software supply-chain inputs, even when their primary content is Markdown. Before accepting one:

- record the canonical source, owner, immutable commit SHA (prefer this over a movable branch or tag), retrieval date and applicable per-skill/per-asset licence;
- record required tools, scripts, permissions, external services, network calls, secrets and telemetry;
- where practical, compute and store a deterministic SHA-256 digest of the complete installed file tree, not only the top-level instruction file;
- on update, fetch the new pinned revision, compare the complete file tree and review the diff before accepting it;
- keep the original source and accepted revision identifiable so the artifact can be reproduced or rolled back.

A commit pin and content digest establish which bytes were reviewed and whether they changed. They do **not** establish that the instructions are safe, correctly licensed, useful, non-malicious or compatible with a particular agent host. Keep licence, security, task-quality and host-compatibility reviews separate. Do not execute bundled scripts or connect hosted services merely because an artifact is pinned.

## 4. Secure CI and automation

- Give workflows the minimum permissions required.
- Use read-only tokens unless a specific job needs a write permission.
- Pin third-party CI actions to verified full commit SHAs where the platform supports immutable references; keep readable version comments and use an automated update process.
- Review action source, maintainers, transitive dependencies and release notes before changing pins.
- Use maintained action/runtime versions and verify runner compatibility.
- Separate untrusted pull-request execution from privileged deployment workflows.
- Never expose production secrets to untrusted code or fork pull requests.
- Avoid running unreviewed pull-request code in privileged contexts.
- Set timeouts and resource limits for automation.
- Retain useful logs without leaking credentials or private data.

Version tags are convenient but may be movable. Immutable references improve supply-chain integrity; they require a deliberate update process.

## 5. Manage secrets and access

- Keep secrets in approved secret-management or CI environment settings, not source control.
- Use least privilege, short-lived credentials and rotation where supported.
- Separate development, test, staging and production identities.
- Review who can change workflows, release artifacts, secrets and deployment settings.
- Scan for accidental secrets and revoke exposed credentials immediately; deleting the visible file alone does not invalidate a leaked credential.

### Agent execution boundaries

Tool-level permission prompts, command allow/deny lists, prompt-injection classifiers, malware heuristics and egress logging are useful defense-in-depth signals; none is an operating-system sandbox or a guarantee that an action is safe. A review component may be bypassed, incomplete or fail open, and a destination logger does not block network access.

When an agent or untrusted code can execute commands, enforce the boundary outside the agent process. Prefer a disposable VM or container with an unprivileged identity, restricted filesystem mounts, explicit network policy, no ambient production credentials, short-lived task-scoped secrets and resource limits. Require human confirmation for consequential or externally visible actions. Verify the actual host/container configuration rather than inferring isolation from a tool's permission prompt or product label.

### Per-task sandbox checklist

For arbitrary agent-generated code or untrusted input, select an execution boundary that matches the threat model. A process or container is not automatically equivalent to a VM or microVM; document the host kernel, hypervisor, privilege and escape assumptions. Prefer a disposable per-task or per-user sandbox when code is untrusted.

- Default outbound network access to deny; add narrowly scoped destinations only when necessary. Test DNS, redirects, proxy behavior and access to private/internal addresses.
- Keep sandbox ingress and management APIs private or strongly authenticated. Authorize every execute, file, port-forward, pause, resume and kill operation against the authenticated user/session; a sandbox ID is not an authorization credential.
- Keep raw secrets outside the guest environment and filesystem where possible. Use short-lived, task-scoped credentials or a trusted egress broker; remember that a sandbox can still misuse any credential or destination it is authorized to access.
- Apply request, command and sandbox timeouts, CPU/memory/storage/process limits, cancellation and child-process cleanup. Explicitly destroy one-off sandboxes.
- Treat paused sandboxes and snapshots as retained sensitive state. Define expiry, access controls, encryption, backup and deletion behavior.
- Document telemetry endpoints, fields, identifiers, defaults, opt-out controls, persistence and retention before deployment.
- Review every host port and management listener. Never expose an unauthenticated control API to a LAN or public interface; verify host firewall rules, not just container-network settings.

These controls are defense in depth. A microVM or cloud sandbox still needs a threat model, secure host configuration, patching, provenance checks and independent testing; do not infer safety from a product label or vendor security page alone.


## MCP and remote-agent trust boundaries

Treat a local MCP stdio server as third-party code running with the launching user's privileges unless the host enforces an external boundary. The protocol and SDK do not sandbox the process. Before connection, verify the exact source, version, startup command, dependency tree, environment variables, filesystem scope, network egress, tool descriptions, telemetry and update behavior. Remove unused servers. Use a disposable unprivileged process/container/VM with restricted mounts, credentials and egress when the server is not fully trusted.

For remote MCP and A2A services, require TLS, authenticate every request and authorize each operation against the authenticated principal, resource and action. Do not assume authentication implies authorization. Use short-lived, narrowly scoped credentials delivered through a secure out-of-band channel where possible. Never treat an A2A task's TASK_STATE_AUTH_REQUIRED state as approval for a specific action; define credential scope, validity and revocation explicitly. Avoid passing reusable secrets through multi-agent chains. Require human approval for destructive, costly or externally visible actions. If asynchronous callbacks or push notifications are enabled, validate and constrain destinations and authenticate callbacks.

MCP tool names/descriptions and agent-provided content are untrusted instructions, not policy. Keep host authorization outside model-controlled descriptions and verify that tool permissions cannot be expanded by a server response.

## 6. Test and monitor security

Use controls appropriate to the system:

- static analysis and secure coding checks;
- dependency and license analysis;
- secret scanning;
- dynamic or integration security testing;
- infrastructure and container configuration checks;
- threat-model review for sensitive changes;
- security regression tests;
- monitoring and incident detection after release.

Triage findings based on exploitability, reachable code, affected version, exposure and impact. Document accepted risks and a remediation deadline. Do not suppress alerts merely to obtain a green status. When using repository-health or security-scoring tools, inspect the individual checks, evidence and applicability; aggregate scores are heuristic summaries, not security verdicts or automatic adoption/release gates.

## 7. Protect release artifacts

For meaningful production releases, consider:

- software bill of materials (SBOM);
- artifact provenance and build attestations;
- signed release artifacts or tags;
- traceability from source commit to build and deployed artifact;
- integrity checks for downloads and deployment inputs;
- controlled promotion between environments;
- backup, rollback and incident response procedures.

An SBOM and provenance answer different questions. An **SBOM** inventories components declared or detected in an artifact. **Build provenance** records which builder, workflow, inputs and parameters produced an artifact. **Source provenance** records the source revision and the process by which that source state was created or approved. None substitutes for the others, and none alone proves that the code is safe.

When verifying an attestation, compare its subject digest with the exact artifact being used, verify the signer or workload identity and expected builder, check the source revision and build workflow, and review the declared parameters and dependencies against the release process. A signature proves who attested to particular claims; it does not prove those claims satisfy the project's security requirements. Record missing, unverifiable or unsupported provenance as a limitation rather than silently treating an artifact as trusted.

Use these controls when they reduce a real risk; avoid process overhead that the project cannot operate reliably.

## 8. Handle vulnerabilities responsibly

Publish a clear private reporting route, triage ownership and supported-version policy. Do not ask reporters to expose exploit details or personal data in public issues. Coordinate remediation and disclosure responsibly.

## 9. Reassess continuously

Revisit dependencies, permissions, threat assumptions and operational controls when the architecture, data, user base, exposure or business impact changes. Record material decisions and verify fixes in the environment where the risk exists.
