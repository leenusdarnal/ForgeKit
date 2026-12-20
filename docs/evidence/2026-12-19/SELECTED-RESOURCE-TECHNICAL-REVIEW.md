# Technical review of selected agent-workflow and skill-validation resources

**Review date:** 19 December 2026  
**Scope:** Read-only technical due diligence of selected retained catalogue sources.  
**Repository under review:** ForgeKit  
**Decision boundary:** No package, skill, CLI, GitHub Action, MCP server or hosted service was installed, executed, connected or adopted by this review.

## Executive decision

The most directly relevant candidates are the Agent Skills specification, the AGENTS.md convention, NVIDIA SkillSpector, Razin and Ratchet. They serve different purposes and should not be treated as interchangeable:

- **Agent Skills specification** and **AGENTS.md** are documentation/format references. Keep them as standards references; no runtime dependency is needed.
- **SkillSpector** and **Razin** are candidate static security scanners for a future isolated comparison. Do not use either as a security guarantee or blocking gate until false positives, false negatives, file-type coverage and bypass cases are independently tested.
- **Ratchet** is a candidate deterministic policy/type-checking tool. Its ability to enforce tool-call and file-access restrictions is potentially useful, but it is also a high-impact enforcement layer. Pilot only in report-only mode in a disposable repository; do not enable fail-closed or tool interception in ForgeKit based on this review.
- **Vercel Skills CLI** is a useful optional distribution/install workflow, but it can fetch and install third-party instructions and has a Node.js runtime requirement. It should remain user-invoked guidance, never a ForgeKit setup prerequisite.
- **Superpowers**, **agents-md-kit** and **skillclash** are optional alternatives/examples. Their overlapping scope or maturity means there is no current case to adopt them into ForgeKit.

No candidate is approved for installation, production use or a required CI gate.

## Method and limitations

For each candidate, this pass inspected the public GitHub repository metadata, default branch, last push/update timestamps, repository licence metadata, release endpoint where available, top-level README, selected project files, workflow/test directory presence, and available GitHub Actions/check-run summaries. A SECURITY.md check was performed for selected repositories.

This is a source-level due-diligence pass, not a source-code audit, reproducible local build, dependency audit, penetration test, behavioural benchmark or legal review. GitHub stars and badges are not treated as quality or security evidence. A missing SECURITY.md check means no root-level SECURITY.md was found at the checked path; it does not prove that the project has no private disclosure process.

## Candidate findings

### 1. NVIDIA SkillSpector — pilot candidate, with a current test blocker

- Source: https://github.com/NVIDIA/SkillSpector
- Repository metadata: Apache-2.0; not archived; default branch `main`; pushed 18 December 2026.
- Latest published release observed: `v2.14.0`, published 15 December 2026.
- Root README documents scanning repositories, URLs, ZIPs, directories and individual files; Python 3.12/3.13 is recommended for installation due to prebuilt YARA wheels. It includes baseline/false-positive suppression, multiple formats and a documented SECURITY.md reporting route.
- CI/workflow evidence: the latest main-branch check summary inspected (run 50367236273) showed lint and several platform/type checks passing, but `test-unit` failed. The job log reported two failures in `tests/nodes/test_security_remediation.py`: PDF and GIF binary-structure cases expected `opaque_content` but returned `binary_text_projection_limit`. The same run reported 28,923 passed, 28 skipped, 265 deselected and 4 xfailed. This is a real unresolved signal in the inspected run, not a claim about all releases.
- Additional boundary: the earlier [candidate review](SECURITY-SCANNER-AND-SKILL-LINTER-CANDIDATE-REVIEW.md) documents optional LLM analysis that can send eligible file contents to a configured provider and static-mode dependency lookups to OSV.dev. A no-egress test must disable LLM submission and use an offline OSV snapshot.
- Assessment: strongest breadth comparator for a controlled scanner comparison because it has a recent release, an explicit security policy, broad input support and a visible test suite. However, the observed main-branch unit-test failures and egress controls must be investigated before pilot approval.
- Decision: **defer pilot pending upstream test resolution and independent review**. Do not add as a ForgeKit CI gate.

### 2. Razin — pilot candidate, narrower static-analysis alternative

- Source: https://github.com/theinfosecguy/razin
- Repository metadata: MIT; not archived; default branch `main`; latest observed push 11 November 2026.
- Latest GitHub tagged release endpoint observed: `v1.3.1`, published 18 February 2026. **Do not confuse this with the current package version:** the checked `main` branch `pyproject.toml` declares `1.6.0`, and the earlier PyPI provenance review records PyPI 1.6.0 published 11 November 2026. The README's install/version text is stale/inconsistent. Before a pilot, pin the PyPI 1.6.0 artifact and independently verify its provenance and SHA-256 against the existing [candidate review](SECURITY-SCANNER-AND-SKILL-LINTER-CANDIDATE-REVIEW.md).
- README describes local static analysis of SKILL.md files without executing skill code, deterministic findings, JSON/CSV/SARIF output, configuration validation and optional sandbox-artifact workflows. It documents Python 3.12+, tests, lint and type-check commands, plus a SECURITY section.
- Latest scheduled main-branch analysis inspected (12 December 2026) showed Python, JavaScript/TypeScript and Actions analysis jobs succeeding.
- Assessment: relevant, local-first alternative to SkillSpector. Its release is older than the latest repository activity; reconcile the documented install/version guidance against the actual package release before use. Static analysis cannot establish that a skill is safe.
- Decision: **candidate for the same isolated comparative benchmark**, not a production approval.

### 3. Ratchet — promising deterministic policy candidate, high-impact enforcement

- Source: https://github.com/itsthecsguy/ratchet
- Repository metadata: MIT; not archived; default branch `main`; latest observed push 19 December 2026.
- Latest published release observed: `v0.4.0` (release/build evidence observed 13 December 2026).
- README describes validation of AGENTS.md, CLAUDE.md and SKILL.md rules, stale references, cross-file contradictions and enforcement around shell commands, file reads/writes and tool/MCP calls. It documents Linux, macOS and Windows builds, checksum verification and Cargo/Homebrew installation paths.
- The inspected repository contains CI and release workflows; a recent multi-platform release build and cargo-audit run completed successfully on 13 December. The newest main-branch commit check summary did not provide a fresh full CI result for that exact head; a separate 19 December release-preparation branch run had a failed CI result. Do not generalize either result to all releases.
- Assessment: potentially the most directly aligned with deterministic enforcement, but the ability to block tool calls, reads and writes creates significant compatibility and lockout risk. The advertised enforcement latency and coverage are project claims, not independently reproduced results here.
- Decision: **report-only sandbox pilot candidate**. Test policy coverage, bypasses, opaque tool calls, false blocks, cross-agent differences and recovery/disable procedures before considering enforcement. Do not run installer shell pipelines or turn on fail-closed mode in ForgeKit.

### 4. Vercel Skills CLI — useful optional distribution workflow, not a security boundary

- Source: https://github.com/vercel-labs/skills
- Repository metadata: MIT; not archived; default branch `main`; latest observed push 17 December 2026.
- Latest published release observed: `v1.11.0`, published 14 December 2026.
- README documents discovery, adding skills from Git repositories/URLs/local paths, selecting target agents, `skills-lock.json`, restoring pinned skills and syncing dependency-provided skills. It states Node.js >=22.20.
- Latest inspected end-to-end runs passed on Ubuntu with Node 22.20 and Node 24 and macOS with Node 24; the 17 December main-branch checks included successful security-review jobs.
- Assessment: technically active and useful for users who choose the Agent Skills ecosystem. However, its central function is to install third-party instructions into agent environments. Locking versions improves repeatability but does not establish trust or prevent malicious skill behaviour.
- Decision: **retain as optional user guidance only**. Never make it a ForgeKit bootstrap dependency or automatically install skills.

### 5. Agent Skills specification — retain as a format reference

- Source: https://github.com/agentskills/agentskills
- Repository metadata: Apache-2.0 for code; README states documentation is CC-BY-4.0; not archived; last observed push 4 November 2026.
- README defines the folder-based SKILL.md format, required name/description metadata, optional scripts/references/assets and progressive disclosure. No latest GitHub release was returned by the checked endpoint.
- Assessment: directly relevant to ForgeKit's agent-neutral skill guidance. A format specification does not prove every host implements every feature consistently.
- Decision: **retain as a normative/format reference**, with compatibility claims separately evidenced.

### 6. AGENTS.md convention — retain as a format reference

- Source: https://github.com/agentsmd/agents.md
- Repository metadata: MIT; not archived; last observed push 10 September 2026. No latest GitHub release was returned by the checked endpoint.
- Assessment: relevant to repository-level agent instruction files. Treat the format as a convention and verify host-specific discovery, precedence and loading behaviour rather than claiming universal runtime support.
- Decision: **retain as a reference; no dependency or installation**.

### 7. obra/superpowers — optional methodology example, not core dependency

- Source: https://github.com/obra/superpowers
- Repository metadata: MIT; not archived; last observed push 18 December 2026.
- Latest published release observed: `v7.1.0`, published 12 December 2026.
- README describes an agentic development methodology with composable skills, design approval, planning, TDD and code review, and gives separate installation paths for multiple agent harnesses.
- Assessment: overlaps with ForgeKit's own guide-first lifecycle and introduces a methodology/agent-harness opinion. Importing it would risk making ForgeKit's core dependent on a particular workflow ecosystem.
- Decision: **keep as an optional comparison/example only**; do not adopt its skills wholesale.

### 8. reaatech/agents-md-kit — useful but low-priority alternative

- Source: https://github.com/reaatech/agents-md-kit
- Repository metadata: MIT; not archived; latest observed push 14 December 2026.
- Latest published release endpoint returned `@reaatech/agents-markdown-scaffold@1.0.1`, published 7 June 2026. README describes Zod-based schema validation, 18 lint rules, scaffolding and examples. Tests and CI workflows are present; no root SECURITY.md was found at the checked path.
- Assessment: overlaps with ForgeKit's existing repository validation and skill metadata checks. Small project footprint and independently versioned packages require additional package-level maturity and maintenance review.
- Decision: **do not adopt unless a documented gap in ForgeKit's own validators is demonstrated**.

### 9. iamtatenda/skillclash — defer as immature/overlapping

- Source: https://github.com/iamtatenda/skillclash
- Repository metadata: MIT; not archived; created December 2026; latest published release observed `v0.1.0` (4 December 2026).
- README describes routing-collision, token-budget and security linting with a zero-dependency Node CLI; tests and CI workflows are present. No root SECURITY.md was found at the checked path.
- Assessment: relevant problem area, but this is a very early project and overlaps with other candidates. No comparative accuracy or false-positive evidence was established.
- Decision: **defer; retain reference only**.

## Recommended next actions

1. Resolve or independently explain SkillSpector's two failing binary-content tests before any pilot.
2. Create a small, fixed, expert-reviewed skill corpus containing benign, intentionally malicious, obfuscated, boundary and false-positive fixtures. Include different frontmatter variants, scripts, links, archives and binary attachments.
3. Run SkillSpector and Razin in an isolated, no-network, read-only environment; compare detection coverage, false positives/negatives, runtime, reproducibility and report quality. Do not execute the skills being scanned.
4. Evaluate Ratchet separately in report-only mode against ForgeKit's existing instructions and test fixtures. Measure compatibility and false-block risk before considering any enforcement.
5. Keep Agent Skills and AGENTS.md as documentation standards, and keep installation tools optional and user-controlled.
6. Record exact artifact hashes, tool versions, environment, commands and raw outputs in a follow-up benchmark report. No scanner becomes a blocking gate until independently reviewed.

## Overall disposition

| Resource | Disposition | Reason |
|---|---|---|
| Agent Skills specification | Retain reference | Format guidance; no runtime adoption |
| AGENTS.md convention | Retain reference | Portable instruction convention; host behaviour still varies |
| NVIDIA SkillSpector | Defer pilot | Strong fit, but inspected main CI had two binary-content test failures |
| Razin | Pilot candidate | Local deterministic static analysis; validate current package/version first |
| Ratchet | Report-only pilot candidate | Strong potential, but enforcement is high impact |
| Vercel Skills CLI | Optional user guidance | Installs third-party skills; Node >=22.20; not a trust boundary |
| Superpowers | Optional example | Methodology overlap; avoid core coupling |
| agents-md-kit | Defer | Overlaps existing validators; low independent adoption value |
| skillclash | Defer | Very early release and overlapping scope |

**No adoption approvals are granted by this report.** All findings are a dated snapshot and must be rechecked before any future pilot or adoption.
