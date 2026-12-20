# Technical verification — seven further owner-supplied repositories

**Review date:** 20 December 2026  
**Source set:** Seven further accessible exact repository paths from the original owner-supplied 50-repository shortlist that had not yet received a focused source-level review.  
**Method:** GitHub repository metadata, default-branch commit and release metadata, README, repository licence metadata, and selected skill/workflow files where available.  
**Boundary:** Read-only inspection. No repository was cloned, installed, built or executed. No skill, plugin, script, browser workflow or external service was run. This is not a complete code/security audit, a per-skill licence audit, a runtime/host compatibility test or independent quality validation.

## Executive decisions

| Repository | Relevance | Decision | Finding |
|---|---:|---|---|
| [jakubkrehel/skills](https://github.com/jakubkrehel/skills) | Medium (3/5) | **Monitor** (pattern adapted) | Distinct evidence-first UI verification workflows: route/viewport sweeps and component scenario harnesses. Adapt the method into ForgeKit's design guide; keep the skill pack evidence-only. |
| [mattpocock/skills](https://github.com/mattpocock/skills) | Medium (3/5) | **Monitor** (pattern adapted) | Domain modeling pattern: clarify overloaded terms, maintain a lightweight glossary, and record only consequential trade-offs as ADRs. Add an optional glossary practice to ForgeKit's starter/agent guides; do not import the pack. |
| [mastepanoski/claude-skills](https://github.com/mastepanoski/claude-skills) | Low (2/5) | **Monitor** | Useful WCAG/heuristics audit structure and untrusted-page-input warning, but overlaps ForgeKit's existing accessibility guidance and makes broad legal-compliance claims that require qualification. |
| [rsoffer/linus-level-skill](https://github.com/rsoffer/linus-level-skill) | Low (2/5) | **Monitor** | Explicit risk/autonomy/decision-ownership calibration and a clear instruction-precedence rule. ForgeKit already has task classification and human-approval boundaries; a numeric dial would add false precision and is not adopted. |
| [Jeffallan/claude-skills](https://github.com/Jeffallan/claude-skills) | Low (1/5) | **Reject** | Large Claude Code plugin/workflow system overlaps ForgeKit's lifecycle and is host-specific; its own goal-run documentation notes that a shell write is not denied merely by the tool deny list. |
| [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | Low (1/5) | **Reject** | Design/art-direction and browser-check skill with a very large media/example repository; overlaps the existing design guide and already reviewed visual/design references. |
| [PeterHdd/agent-skills](https://github.com/PeterHdd/agent-skills) | Low (1/5) | **Reject** | Nine engineering skills with runnable Bash/Python scripts, low adoption and stale activity; several framework/performance thresholds are presented as general decision rules without project-specific calibration. |

The two Monitor decisions mean selected workflow ideas are adapted in ForgeKit-owned documentation only; the original repositories remain evidence-only and are not approved for integration. No third-party dependency or skill is approved.

## Repository snapshots

Counts and popularity are time-of-review observations, not quality or security evidence.

| Repository | Commit / release / maintenance snapshot | Licence signal and footprint |
|---|---|---|
| jakubkrehel/skills | Head `2c72762dbc0c87b787ee4ec3e8c9de2579e57c5a`, 19 Dec 2026, verified commit; pushed 19 Dec; no release returned; 14,329 stars, 573 forks, 6 open issues. | GitHub metadata and README badge report MIT; 1,037 KB repository. |
| Jeffallan/claude-skills | Head `216cf97b4be26dfcac65edd07e11c8c0001ed32b`, 20 Dec, verified commit; release `v0.6.2` published 18 Dec; pushed 20 Dec; 12,751 stars, 1,275 forks, 26 open issues. | GitHub metadata and README badge report MIT; root `package.json` was not found at the inspected path; documented setup requires Claude Code and `uv`. |
| Leonxlnx/taste-skill | Head `bada7b70eb0c0f0d59ebfeac5c3022d54646b0eb`, 17 Dec, verified commit; release `v2.6.0` published 17 Dec; pushed 20 Dec; 131,374 stars, 8,926 forks, 36 open issues. | GitHub metadata and README badge report MIT; repository size 193,746 KB. README's packaging instructions require Node.js 22+. |
| mastepanoski/claude-skills | Head `ac3023830834f9c7c181649f31fbfd48c91837d3`, 29 Oct, unsigned commit; release `v1.10.0` published 29 Oct; last push 29 Oct; 79 stars, 13 forks, no open issues. | GitHub metadata and README badge report MIT; README advertises 14 skills. |
| mattpocock/skills | Head `6634aff3416b6cd9cc6ac825ab68349096ff35eb`, 19 Dec, verified commit; latest release returned `v1.3.2` (29 Oct); pushed 19 Dec; 353,073 stars, 29,930 forks, 230 open issues. | GitHub metadata and README badge report MIT; 2,746 KB repository. README documents pinned installation and `skills-lock.json`, alongside plugin paths with automatic updates. |
| PeterHdd/agent-skills | Head `0c9ba14756abcd07f109728458f78201cd770969`, 9 Mar 2026, unsigned commit; no release returned; last push 9 Mar; 13 stars, no forks and no open issues. | GitHub metadata reports MIT; 431 KB repository; nine skills with Bash/Python scripts. |
| rsoffer/linus-level-skill | Head `6837cd8bf844863aab887017f006fbd67036ccad`, 8 May 2026, unsigned commit; tag `v0.1.15`; last push 8 May; 17 stars, 1 fork and 2 open issues. | Root MIT licence inspected; 1,921 KB repository. |

## Findings and ForgeKit mapping

### 1. Jakub Krehel — evidence-first interface verification

The repository's `better-interface` skill requires a declared review scope, project-specific recon, inspection of documented conventions, and findings supported by source locations or rendered evidence. It explicitly distinguishes observed failures from taste preferences.

The `viewport-audit` workflow enumerates routes and hidden interaction states, derives widths from the project's actual breakpoints, tests breakpoint edges, and records before/after screenshots. If no browser is available, it reports the limitation rather than claiming a visual audit. The `break` workflow builds a temporary harness for one component using production-relevant scenarios, keeps production state isolated, observes rendered failures, and does not fix issues unless asked.

**Adaptation made in this PR:** add a repeatable route × viewport × state coverage matrix to ForgeKit's [Design System and Interface Quality Guide](../../DESIGN-SYSTEM-GUIDE.md). Require named widths, realistic state fixtures, observed browser evidence, and explicit Not verified/Not reviewed coverage. Do not copy or install the third-party skills.

**Operational boundary:** the repository also advertises workflows such as `afk` and `upskill` that can create local changes or use prior agent sessions. These were not executed; no permissions, data handling or runtime behavior is certified here.

### 2. Matt Pocock — domain language and discovery discipline

The README presents a composable, multi-agent skill set and documents pinning a selected skill revision; it distinguishes plugin-managed auto-updates from copied editable skill files. The inspected `domain-modeling` skill asks the agent to challenge overloaded terms, compare user statements with code, test concrete domain scenarios, and update a lightweight `GLOSSARY.md` when a term is resolved. It separates business/domain meaning from implementation details and recommends ADRs only for difficult-to-reverse, surprising trade-offs. The inspected `grill-with-docs` wrapper delegates to grilling and domain-modeling skills; the referenced grilling implementation was not independently inspected.

**Adaptation made in this PR:** add an optional, lightweight `GLOSSARY.md` practice to the [Project Starter Guide](../../PROJECT-STARTER-GUIDE.md) and [AI Agent Guide](../../AI-AGENT-GUIDE.md). Keep it optional for simple domains; record canonical terms, definitions, aliases, examples and boundaries only when they matter. Resolve ambiguity with the project owner rather than inventing domain meaning.

**Operational boundary:** no third-party skill files or auto-updating plugin were installed. Pin and review exact skill content before any future use.

### 3. Mastepanoski — UX and accessibility audit pack

The README advertises 14 skills covering UX heuristics, WCAG, Don Norman principles, AI governance and security. The inspected WCAG audit skill combines automated tools with keyboard and screen-reader checks, states that automated tools catch only a subset of accessibility issues, and explicitly treats live URLs/screenshots as untrusted input rather than instructions.

The skill is labelled a "Legal Compliance Checker" and mentions certification, but its own text acknowledges that legal obligations vary by jurisdiction. A skill cannot certify legal compliance or replace expert/legal review.

**ForgeKit mapping:** Monitor as a checklist reference only. ForgeKit's existing interface guides already cover keyboard, focus, contrast, reduced motion, WCAG-oriented checks and manual verification. No new feature or source link is needed now.

### 4. Rsoffer — autonomy calibration

The inspected skill uses a 1.0–10.0 dial to describe agency, assumption budget, decision ownership, verification depth and security posture. It explicitly says the dial is a tuning layer, not an authority layer, and places system/developer/tool/safety rules, current user instructions and repository rules above it.

**ForgeKit mapping:** Monitor the underlying principle, not the numeric scale. ForgeKit's [AI Agent Guide](../../AI-AGENT-GUIDE.md) already classifies task types, requires proportionate planning, and reserves destructive, irreversible, costly or externally visible actions for approval. A second numeric autonomy system would duplicate that policy and risk confusing users about which instruction has authority.

### 5. Jeff Allan — Claude Code workflow plugin

The repository advertises 71 specialized skills and 13 workflows. Its v0.6.2 documentation covers project intake, specs, ticket execution, rubric-based review and unattended goal runs. Goal runs use the Claude CLI and `uv`, start fresh sessions and deny selected GitHub and tool writes. The documentation explicitly notes that a shell command that writes to a protected path is not denied by the tool-level restriction alone.

**ForgeKit mapping:** Reject as a dependency or workflow standard. Its spec/ticket lifecycle overlaps ForgeKit's technology-neutral lifecycle, while its plugin/runtime is Claude Code-specific. The permission boundary is useful as a caution: tool deny lists do not replace filesystem, process and environment isolation.

### 6. Leonxlnx — Taste Skill

Taste Skill v2.6 combines art direction, reference imagery, copywriting and browser review for generated websites. It offers release ZIPs and Node-based packaging instructions. The repository is approximately 194 MB and includes substantial example/media assets; the README also lists commercial sponsors.

**ForgeKit mapping:** Reject from the active catalogue. Its design direction overlaps the existing design-system guide and the previously reviewed focused design-engineering/visual-review references. No example assets, sponsored services or packaging workflow are imported.

### 7. PeterHdd — engineering skill pack

The README advertises nine engineering skills with `SKILL.md`, reference files and runnable Bash/Python scripts. The inspected frontend skill gives useful examples, but also presents hard-coded defaults such as treating LCP above 2.5 seconds as a blocking bug and a 200 KB gzipped JavaScript bundle as a budget. These can be reasonable project thresholds, but they are not universal rules. The README primarily describes Claude Code usage, with Codex listed as an option.

**ForgeKit mapping:** Reject from the active catalogue. Its framework-specific prescriptions and low/stale maintenance signals add no unique, agent-neutral method. Do not run its scripts or treat its numeric thresholds as universal acceptance criteria.

## Changes to ForgeKit

1. **Responsive UI QA:** a route × viewport × state matrix now makes visual coverage explicit. A screenshot or browser observation is required for visual findings; source inspection alone is not a visual test. Missing browser access or inaccessible routes must be reported as not verified.
2. **Domain terminology:** the starter and agent guides now recommend an optional domain glossary when terms are overloaded or important. The glossary records meaning and boundaries, not implementation details; ADRs remain reserved for consequential trade-offs.
3. **No autonomy dial:** the underlying risk-calibration idea is already covered by ForgeKit's task classification and approval policy. No competing numeric level is introduced.
4. **No dependencies:** no third-party skill, plugin, package, browser tool, MCP server or hosted service is installed or executed.

## Reconciliation

- These seven exact source URLs already exist in the original 50-repository source collection and current decision register.
- The source decision register is updated: Jakub Krehel and Matt Pocock are **Monitor** (selected documentation patterns adapted only); Mastepanoski and Rsoffer are also **Monitor**; Jeff Allan, Taste Skill and PeterHdd remain **Reject**.
- All seven remain evidence-only; the active 149-source catalogue is unchanged.
- This batch closes focused source-level review for these seven accessible paths only. It does not resolve the five exact paths that remain unresolved after the two canonical URL corrections recorded in the current source assessment, nor does it complete per-skill code/licence/security review or runtime compatibility testing.
