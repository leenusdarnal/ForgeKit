# Selected resource technical verification — batch 2

**Review date:** 19 December 2026  
**Scope:** Source-level technical verification of ten additional retained ForgeKit references spanning specification-driven development, agent instruction formats, skill authoring, skill distribution, accessibility, supply-chain assessment, LLM evaluation and threat modelling.  
**ForgeKit baseline:** `main` at `8c7904f815341f9a91769eb2e53274a3158388a3043cf575679d6be57c146537`.  
**Method:** Primary GitHub repository metadata, current default-branch commit, release metadata, README, selected package/build manifests and licence files where available.  
**Boundary:** No repository was cloned, installed, executed, connected to an account or approved for adoption. This is not a complete dependency audit, legal opinion, security assessment, runtime test or benchmark.

## Executive result

This batch reviews ten resources that may inform ForgeKit's guide-first engineering workflows. Their value is uneven: the Agent Skills specification and AGENTS.md format are high-value standards/context references; OpenSpec and Spec Kit are substantial alternative process implementations; Vercel's skills CLI offers useful provenance and lock-file ideas but is executable tooling with telemetry; axe-core is a credible accessibility testing engine; Scorecard, Promptfoo and Threat Dragon are specialist tools whose ideas can inform guidance without becoming ForgeKit dependencies. The Mgechev guide is useful editorial advice but has no root licence file in the inspected tree and must not be treated as normative specification.

| Source | ForgeKit relevance | Verified source snapshot | Licence evidence | Decision and concrete contribution |
|---|---|---|---|---|
| [Fission-AI/OpenSpec](https://github.com/Fission-AI/OpenSpec) | **High (4/5)** | `b63cc4fb9a9c57b3685d2189113107eefca8ffcb` (19 Dec 2026); release `v2.4.1` (12 Dec 2026) | MIT at root and package manifest | **Adapt concepts, not CLI.** Its iterative change folders, requirements/scenarios, design and task artifacts, plus archive/update lifecycle, are useful examples for spec-to-delivery traceability. ForgeKit already has a language-neutral SDD skill and templates; avoid duplicating another mandatory process. |
| [github/spec-kit](https://github.com/github/spec-kit) | **High (4/5)** | `ef49c03881f773da55019f50bc41156a6334ec43` (17 Dec 2026); release `v1.5.1` (15 Dec 2026) | MIT at root | **Adapt concepts, not CLI/extensions.** Independent entry points, composable process primitives, presets, workflow overlays, local overrides and offline catalog snapshots inform optional workflow composition. Add a clear warning that community catalog entries are not endorsements; preserve ForgeKit's technology-neutral, guide-first scope. |
| [agentskills/agentskills](https://github.com/agentskills/agentskills) | **Critical (5/5)** | `83021e2be457a9b6679148719c1f6074f0ad975e` (4 Nov 2026); no GitHub release | Apache-2.0 for code; documentation is CC-BY-4.0; individual directories may differ | **Use as the primary format reference.** The folder/metadata model and progressive-disclosure explanation can anchor skill-format guidance and validator conformance. The specification does not prove that any host discovers, loads, invokes or safely executes a skill. Preserve the distinction already made in ForgeKit's cross-agent protocol. |
| [agentsmd/agents.md](https://github.com/agentsmd/agents.md) | **High (4/5)** | `d001185d792eb6402a58e4cbef1c228b309ec25d` (10 Sep 2026); no GitHub release | MIT at repository root | **Use as a format/context reference.** A predictable repository-level instruction file and concrete examples of development, testing and PR guidance reinforce ForgeKit's shared-instructions approach. The repository also contains a Next.js/React website; its site stack and analytics are not requirements of the AGENTS.md format. |
| [mgechev/skills-best-practices](https://github.com/mgechev/skills-best-practices) | **Medium (3/5)** | `a0bfa56bbcd676383f6ca57bb7e344d0856bc38e` (27 Jul 2026); no GitHub release | No root `LICENSE` found in inspected tree; reuse rights for text/examples are not established | **Reference only; do not copy.** Concise triggers, progressive disclosure, relative paths, deterministic helper scripts and task-based evaluation are useful review prompts. The guide explicitly points readers to Claude documentation and presents opinions such as a 500-line limit as recommendations, not Agent Skills specification requirements. Check licensing before reproducing any material. |
| [vercel-labs/skills](https://github.com/vercel-labs/skills) | **High (4/5)** | `97dc068369c333513f644050f39315cb745d73d4` (17 Dec 2026); release `v1.11.0` (14 Dec 2026) | MIT at root and package manifest | **Adapt integrity concepts; do not adopt CLI by default.** The lock format records source commits and a SHA-256 digest over installed skill files, supporting reproducible restore and change detection. The CLI requires Node.js >=22.20, installs into agent-specific directories and sends anonymous usage telemetry unless disabled. A lock/hash is integrity evidence, not a safety or quality review. |
| [dequelabs/axe-core](https://github.com/dequelabs/axe-core) | **High (4/5)** | `a2d21d2becd4d3c6fe391b5b54f48b71119e744d` (17 Dec 2026); release `v4.14.1` (16 Nov 2026) | MPL-2.0 in package manifest | **Use as an optional test-engine example.** Browser-based automated accessibility rules can run alongside existing functional tests. The upstream README says automated checks find only an average portion of WCAG issues and marks uncertain results incomplete for manual review; automated passes must not replace keyboard, screen-reader, visual and expert checks. Review MPL obligations before bundling or redistributing. |
| [ossf/scorecard](https://github.com/ossf/scorecard) | **Medium (3/5)** | `315fcf486ec33d15721263037cf7d5394251e386` (8 Dec 2026); release `v5.7.0` (19 Nov 2026) | Apache-2.0 at root | **Adapt check-level reasoning, not aggregate scores.** Its checks can help structure dependency and repository trust questions. The project explicitly describes checks as heuristics with false positives and false negatives and says aggregate scores are not definitive. ForgeKit should ask for relevant control evidence and applicability rather than impose a score threshold. |
| [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo) | **Medium (3/5)** | `475fbc6464577f8443862c9d1ddd14d982c6382d` (19 Dec 2026); release `0.128.0` (13 Dec 2026) | MIT at root and package manifest | **Use evaluation design ideas only.** The README states Promptfoo is now part of OpenAI while remaining MIT-licensed. Declarative task evaluations, regression assertions, provider comparisons and red-team cases could inform future skill/agent evaluation. The CLI/library is a substantial Node application; supported Node engines are `^22.22.2 || ^24.15.0 || >=26`. Many provider evaluations require API keys and send requests to external model providers, so the README's local-evaluation claim must not be generalized to every provider/data flow. |
| [OWASP/threat-dragon](https://github.com/OWASP/threat-dragon) | **Medium (3/5)** | `8368466f62fa8d02964729669a11aedb8d76e735` (13 Dec 2026); release `v2.6.2` (10 May 2026) | Apache-2.0 at root and package manifest | **Use as a threat-modelling workflow reference, not a required tool.** Data-flow diagrams, threat annotations and mitigation tracking can help teams communicate models. It is a full Vue/server/desktop application; the web variant can connect to external source-control accounts and the project advertises Plausible analytics. Desktop storage is local. These operational choices are not needed to apply ForgeKit's threat-modeling skill. |

## Source-specific findings and engineering implications

### 1. Specification-driven development: OpenSpec and Spec Kit

Both projects demonstrate mature, repeatable ways to turn a change into requirements, design decisions, tasks and archived evidence. Spec Kit additionally separates process entry points and supports extension/preset/workflow composition. OpenSpec emphasizes iterative, brownfield-friendly change management.

**ForgeKit fit:** Existing `skills/spec-driven-development/SKILL.md`, feature templates and first-project workflow already cover the core lifecycle. Importing either CLI would add a competing process and toolchain without a demonstrated gap. Keep both as comparison references. If ForgeKit later adds workflow variants, make them optional, composable and compatible with existing templates rather than requiring a wholesale migration.

**Important source caveats:** OpenSpec's README documents host-specific invocation forms and an installer that pipes remote shell content to an interpreter. Spec Kit requires Python 3.11+ and uv, bundles scripts/extensions/workflows/presets, and supports community catalogs. Its latest GitHub release is v1.5.1, while the inspected default-branch `pyproject.toml` reports `1.5.2.dev0` and includes the MCP SDK among its dependencies; do not confuse the development branch with the released artifact. Its README explicitly tells users to review community source code before installing or running it. Neither should be represented as a no-dependency or risk-free format.

### 2. Agent instruction and skill formats

The Agent Skills repository is the strongest standards reference in this batch. It describes a skill directory with `SKILL.md`, metadata, optional scripts/references/assets and progressive disclosure. The AGENTS.md repository illustrates repository-level instructions with concrete development, test and PR conventions.

**ForgeKit fit:** Keep the format layer distinct from host behavior. A valid `SKILL.md` or `AGENTS.md` file proves only that the file follows a documented structure; it does not prove host discovery, native loading, invocation, tool access, or correct application. ForgeKit's current `SKILL-USAGE-AND-QUALITY.md` and cross-agent revalidation protocol already preserve these distinctions. No duplicate format guide is warranted.

**Licence boundary:** Agent Skills code is Apache-2.0 while its documentation is CC-BY-4.0; check individual directories and assets. The AGENTS.md repository reports MIT at root. Do not assume the same terms apply to third-party examples linked from either project.

### 3. Skill authoring and distribution

Mgechev's guide offers practical advice on concise triggers, just-in-time references, relative paths, deterministic scripts and evaluation. Its root licence was not found, and some recommendations are subjective. Vercel's CLI has a stronger engineering contribution: commit pinning plus a computed hash over installed skill files, with frozen restore behavior.

**ForgeKit fit:** Add an explicit provenance-and-integrity step to the security guide: record the immutable upstream commit and verify a content digest of the installed skill tree; review the diff on update. Do not treat a lockfile or hash as proof that instructions are benign, licensed, useful or compatible. Keep the CLI optional and do not add it as a ForgeKit dependency.

### 4. Accessibility verification

Axe-core is a well-established browser UI accessibility engine, but its own documentation distinguishes automatically detectable issues from uncertain cases requiring manual review. The repository is MPL-2.0, which is not interchangeable with MIT or Apache-2.0.

**ForgeKit fit:** Existing quality gates already require keyboard, focus, contrast, assistive-technology labels, zoom and reduced-motion review. Keep the guidance tool-neutral and state plainly that automated scans are one evidence source, not accessibility certification. No dependency change is justified by this source review.

### 5. Supply-chain scoring and LLM evaluation

Scorecard's most useful lesson is to inspect the individual checks and their applicability instead of trusting a single aggregate score. Promptfoo demonstrates repeatable evaluations and red-team testing for LLM applications, but its provider-based runs may transmit prompts and data to external services.

**ForgeKit fit:** The security guide already requires evidence-based dependency triage; add an explicit warning against treating aggregate repository scores as security verdicts. The existing cross-agent task suite already uses standardized tasks and independent review. Promptfoo could be evaluated later if automated model-output regression becomes a documented need, but it is not justified as a core dependency now.

### 6. Threat modelling

Threat Dragon makes data-flow and threat/mitigation diagrams tangible, but its web/desktop application, repository integrations and analytics are operational choices rather than requirements of threat modelling.

**ForgeKit fit:** The existing threat-modeling skill already requires scope, assets, actors, flows, trust boundaries, credible threats, mitigations, verification and residual risk. A visual tool can remain an optional project choice. No new mandatory diagram format or tool dependency is justified.

## Prioritized ForgeKit improvements

| Priority | Improvement | Source basis | Implementation disposition |
|---|---|---|---|
| P1 | For external skills/plugins, record immutable source commit plus content digest; verify the digest and inspect the complete diff before updates. Explicitly state that integrity does not prove safety, licence, usefulness or host compatibility. | Vercel Skills lock file | **Applied in this PR** to `docs/SECURITY-AND-SUPPLY-CHAIN.md`. |
| P1 | Evaluate repository/security scanners using applicable individual checks and evidence; do not use aggregate scores as release or adoption gates. | OpenSSF Scorecard | **Applied in this PR** to `docs/SECURITY-AND-SUPPLY-CHAIN.md`. |
| P2 | Preserve the distinction between format conformance and host discovery/loading/invocation/application. | Agent Skills specification; AGENTS.md | Already covered by `docs/SKILL-USAGE-AND-QUALITY.md` and `docs/CROSS-AGENT-SKILL-REVALIDATION.md`; no duplicate document added. |
| P2 | Keep automated accessibility checks supplementary to manual and assistive-technology verification. | axe-core | Already covered by `docs/QUALITY-GATES.md`; no tool dependency added. |
| P2 | Keep spec-driven workflows iterative and optional; do not require a third-party CLI to follow ForgeKit's lifecycle. | OpenSpec; Spec Kit | Already covered by ForgeKit's SDD skill and first-project workflow; no competing process imported. |
| P3 | Consider automated LLM/skill-output evaluations only when a defined product requirement needs repeatable model/provider regression testing and an explicit data-flow policy. | Promptfoo | Research candidate only; no package, API key or external provider call used. |

## Remaining verification and limitations

- No dependency graph or lockfile was installed or audited for these candidates.
- No workflow, installer, CLI, Action, MCP server, browser integration or hosted service was executed.
- No independent benchmark was run for skill quality, accessibility detection, repository scoring or LLM evaluation.
- Licence observations are limited to the inspected repository/package files; bundled assets, nested directories and transitive dependencies may have separate terms.
- Current commits, releases and package metadata are dated snapshots. Recheck exact revisions and terms before any adoption.
- A repository's popularity, recent push, release tag, self-reported feature list or green upstream CI is not proof of safety, quality or ForgeKit fit.

## Result

Ten additional resources now have explicit ForgeKit relevance ratings, feature/workflow mappings, concrete engineering implications and adoption boundaries. The batch led to two small, tool-neutral improvements to ForgeKit's security guidance. No third-party code, skill, package, Action, MCP server or service was adopted. The broader 50-repository technical review and any controlled fixture-based trials remain incomplete.
