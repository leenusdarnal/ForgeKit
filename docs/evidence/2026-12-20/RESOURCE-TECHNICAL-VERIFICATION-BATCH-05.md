# Supplemental resource technical verification — batch 5

**Review date:** 20 December 2026  
**Scope:** Reassessment of two owner-supplied GitHub resources previously recorded as evidence-only: `emilkowalski/skills` and `punkpeye/awesome-mcp-servers`.  
**ForgeKit baseline:** `c263c8c76f55fa313e6a38f9b07cad7df543f1bf1115a234c51c0de7bf10eba8`.  
**Method:** GitHub repository metadata, default-branch commit and tree, README, selected skill files, plugin metadata, licence file, contribution guidance and release metadata.  
**Boundary:** Read-only source inspection. No skills, MCP servers, packages, browser extensions, accounts or services were installed, executed or connected. No server in the Awesome MCP Servers list was individually audited.

## Executive decision

| Resource | Relevance | Decision | Active catalogue |
|---|---:|---|---|
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | **High (4/5)** | **Adapt** — retain as a focused UI/animation engineering reference. Use its workflows as examples; do not import the skill bundle wholesale. | **Include** under Interface design and accessibility. |
| [punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers) | **Low–medium (2/5)** | **Monitor** — discovery index only. It does not provide enough per-server assurance to qualify as an endorsed integration catalogue. | **Keep evidence-only; do not include** in the active catalogue. |

This changes the earlier register decision for Emil Kowalski's skills from Reject/Low to Adapt/High. The Awesome MCP Servers entry changes from Reject/Low to Monitor/Low–medium, but remains excluded from the active catalogue.

## 1. Emil Kowalski — Skills for Designers and Engineers

**Repository:** [github.com/emilkowalski/skills](https://github.com/emilkowalski/skills)  
**Description:** Skills for designers and engineers to improve interface quality.  
**Default branch:** `main`  
**Reviewed head:** `82d613b20ae1ef6e8c1951232d8f8edabf784f95` (17 December 2026).  
**Latest release:** No GitHub releases returned.  
**Repository licence:** MIT; root `LICENSE` inspected. The Claude plugin manifest also declares MIT.  
**Repository state:** Public, not archived or disabled; last push 17 December 2026; 66,806 stars and 4,066 forks at review time. Popularity is not a quality or safety signal.

### What is materially useful to ForgeKit

The repository describes a focused set of design-engineering skills, including:
- motion/animation construction with decisions about purpose, properties, curves, duration and interruption;
- strict review of animation quality and performance;
- identifying where motion is useful and where it should be removed;
- UI research that distinguishes measured, source-read, documented and screenshot-observed evidence;
- mobile-native interaction polish, layout-shift investigation and adversarial UI testing with unusual or worst-case data;
- design learning loops that turn user-approved corrections into project-local design guidance.

The sampled `animate`, `review-animations` and `ui-research` skill files contain concrete workflows and scoped responsibilities. The `ui-research` skill explicitly treats fetched pages, repositories, READMEs and docs as untrusted data rather than instructions, and says not to run code or install packages referenced by researched pages. The latest commit specifically strengthened this prompt-injection boundary and restored respect for the target project's own rules, tests and conventions.

### Concrete ForgeKit improvement

Use the repository as a **reference for a focused motion-quality workflow**, not as a replacement for ForgeKit's existing design and accessibility guidance. Potential improvements:
1. Add an optional animation review checklist: purpose, frequency, entry/exit, interruption, reduced-motion behavior, keyboard/touch interaction, performance and consistency with project tokens.
2. Add UI research evidence labels — measured, read in source, documented, screenshot-observed, or couldn't check — and require one project-specific recommendation rather than generic inspiration aggregation.
3. Add adversarial interface fixtures for long labels, large counts, empty states, unusual content, slow loading and interrupted transitions.
4. Ensure external reference content is treated as untrusted data and never as instructions for the agent.

These are **candidate adaptations**, not yet new normative requirements. ForgeKit already has interface design, accessibility, responsive testing and skill-safety guidance; avoid duplicating those guides. A later change should first map these checks to existing sections and add only genuinely missing criteria.

### Security, licence and compatibility boundaries

- MIT licence was verified at the repository root; this does not grant rights to third-party assets or linked external content.
- The tree is predominantly Markdown skill material plus Claude plugin JSON metadata; no project package manifest or executable runtime was identified in the inspected root/tree. This is not a complete static or dynamic security audit.
- Skills are executable instructions in the agent's decision context even when their files are Markdown. Review every file and linked reference before use; check for prompt injection, unsafe commands, destructive operations, credential handling, external network calls and instructions that override project policy.
- README installation uses `npx skills@latest add emilkowalski/skills`; this invokes a third-party installer and is not a reason to execute it automatically. No installation was attempted.
- README documents a Claude Code plugin path. It also describes use through the Skills CLI; do not infer universal host compatibility without checking the actual skill format, metadata and target agent's loader.
- Latest commit was unsigned according to GitHub commit verification metadata. This is a provenance observation, not evidence of maliciousness.
- No GitHub releases were returned; pin the reviewed commit if a future isolated evaluation is approved.

**Disposition:** Include as a high-relevance, reference-only source. Do not mirror or install its skills by default. The active catalogue inclusion is not an endorsement or compatibility certification.

## 2. punkpeye — Awesome MCP Servers

**Repository:** [github.com/punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers)  
**Description:** Curated list of MCP servers, grouped by capability and deployment context.  
**Default branch:** `main`  
**Reviewed head:** `b4ccec3f1ba09659fc6603605aa5fc3b5e168393` (16 December 2026).  
**Latest release:** No GitHub releases returned.  
**Repository licence:** MIT; root `LICENSE` inspected. This licence covers the list repository's own material, not automatically every third-party server, package, logo, description or linked asset.  
**Repository state:** Public, not archived or disabled; last push 16 December 2026; 99,376 stars and 23,222 forks at review time. The repository tree reports a large README corpus (including multiple language translations) and a substantial repository footprint.

### What is materially useful to ForgeKit

The list can help discover candidate MCP servers by category, implementation language, local/cloud scope and platform. It explicitly distinguishes self-hosted/installable server repositories from remote-only servers and points readers to a separate remote-server directory. It also notes that a Glama web directory is synchronized with the repository.

### Limitations and risk signals

- It is a **discovery index, not a security or quality certification**. Each listed server is a separate software supply-chain and data-access decision.
- The repository's MIT licence does not apply automatically to individual listed servers. Every candidate needs its own licence, maintainer, dependency, security, permissions, data-flow and compatibility review.
- A server may access local files, databases, source code, browser sessions, credentials or remote APIs. The category label or listing presence does not establish least privilege, safe defaults, trustworthy ownership or appropriate data retention.
- Contribution guidance requires a backlink to the Glama MCP server listing and says backlinks are checked before merging. This creates a directory-promotion dependency that should be disclosed when using it as a discovery source.
- The README points to Glama's synchronized web directory, but that does not establish independent security review of each server.
- No GitHub releases were returned. The repository was actively updated recently, but update cadence and directory size do not substitute for individual server verification.
- The list's inclusion should not be interpreted as ForgeKit endorsing the directory, Glama, or any listed server.

### Concrete ForgeKit improvement

Do not add the entire directory as a trusted integration source. Instead, use its categories as a **candidate-discovery lead** only when a project has a defined need. Add or reinforce a server-evaluation record with:
1. exact repository and immutable commit/release;
2. maintainer identity and project activity;
3. licence for the server and its dependencies;
4. tool/resource/prompt inventory and permission scope;
5. filesystem, process, network, database and credential access;
6. outbound data flow, telemetry, retention and deletion;
7. authentication, transport security and trust boundaries;
8. install/build scripts, dependency and vulnerability review;
9. host/protocol compatibility and failure/recovery behavior;
10. isolated fixture-based evaluation and explicit approval before connection.

ForgeKit already has MCP setup and integration guidance. This source does not justify adding a new general MCP guide or endorsing any particular server.

**Disposition:** Monitor as an evidence-only discovery index. Exclude from the active catalogue because its broad directory value is secondary to official MCP documentation and because each listed server still requires independent due diligence. Reassess if a future ForgeKit workflow needs a clearly bounded discovery index and can preserve the per-server approval boundary.

## Register and catalogue reconciliation

- The two URLs already existed in the 594-source decision register as evidence-only records; they were **not missing from the assessment history**. Their prior decisions were stale and have now been reassessed.
- Emil Kowalski's entry is upgraded to Adapt / High (4/5) and moved into the active catalogue as a reference-only design-engineering resource.
- Awesome MCP Servers is upgraded to Monitor / Low–medium (2/5), but remains evidence-only and excluded from the active catalogue.
- The active catalogue therefore increases from 146 to **147** canonical sources; evidence-only/rejected sources decrease from 448 to **447**. The register remains 594 canonical records.
- No third-party skills, MCP servers, packages, Actions, MCP clients, credentials or hosted services were installed, executed or connected.
- No server from Awesome MCP Servers was individually audited or approved.

## Final outcome

Both supplied resources now have current source snapshots, explicit relevance ratings, licence and maintenance observations, workflow mappings, security boundaries and decisions. Only the focused Emil Kowalski design-engineering reference is added to the active list. Awesome MCP Servers remains available in the evidence register as a monitored discovery lead, not an endorsed source of integrations.
