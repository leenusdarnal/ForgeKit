# ForgeKit evidence archive

This directory stores dated audit outputs, implementation records and cross-agent evaluation evidence separately from normative guides and current operating instructions.

## Visual and implementation evidence

- [Visual UI audit — 14 December 2026](2026-12-14/UI-AUDIT-2026-12-14.md)
- [UI implementation and verification status — 14 December 2026](2026-12-14/UI-IMPLEMENTATION-STATUS-2026-12-14.txt)

## Cross-agent inspection records

These are historical repository-inspection reports, not proof of native skill loading or completion of the later five-skill task suite.

- [ChatGPT inspection report — 11 December 2026](cross-agent/2026-12-11/CROSS-AGENT-CHATGPT-REPORT.md)
- [Claude inspection report — 11 December 2026](cross-agent/2026-12-11/CROSS-AGENT-CLAUDE-REPORT.md)
- [GitHub Copilot inspection report — 11 December 2026](cross-agent/2026-12-11/CROSS-AGENT-COPILOT-REPORT.md)

## Canonical resource catalogue

- [ForgeKit Resource Catalogue](../REFERENCE-SOURCES.md) is the active relevance-filtered list: 149 unique URLs retained from the 596-record canonical inventory (current snapshot: 20 December 2026). The catalogue is a shortlist of directly useful references, not a full mirror of every collected URL.
- [Complete reference catalogue archive — 16 December 2026](2026-12-16/REFERENCE-SOURCES-ARCHIVE-2026-12-16.md) remains preserved as historical source evidence. Its original 190 archive-only URLs were rechecked in 20 batches; 97 were retained in the active catalogue and 93 were removed from it. The complete recheck remains in [the legacy reference link revalidation CSV](2026-12-19/LEGACY-REFERENCE-LINK-REVALIDATION.csv). Two formatting variants were normalised and deduplicated.
- [Resource catalogue pruning report — 19 December 2026](2026-12-19/RESOURCE-CATALOGUE-PRUNING.md) explains the relevance criteria and retention/removal totals. The two decision manifests preserve a reason for each of the 407 current-source rows and 190 historical URLs.

## Complete AI and product engineering resource audit — 19 December 2026

- [Resource source assessment and decision register](2026-12-19/RESOURCE-SOURCE-ASSESSMENT.md) and [596-source decision CSV](2026-12-19/RESOURCE-SOURCE-ASSESSMENT.csv) — canonical URL/alias consolidation, relevance ratings, workflow mappings, Adopt/Adapt/Monitor/Reject dispositions and explicit pre-adoption gates.

- [Legacy reference URL revalidation — 19 December 2026](2026-12-19/LEGACY-REFERENCE-LINK-REVALIDATION.csv) — 190 unique archive-only URLs checked in batches of 10; includes resolved destination, page title, evidence excerpt and non-page-result handling.
- [Resource catalogue pruning report](2026-12-19/RESOURCE-CATALOGUE-PRUNING.md) — 146 URLs retained and 450 removed from the active catalogue, with category totals and selection criteria.
- [Current-source pruning manifest](2026-12-19/RESOURCE-CATALOGUE-PRUNING.csv) — retention/removal reason for all 407 original current-source rows.
- [Historical-source pruning manifest](2026-12-19/LEGACY-RESOURCE-CATALOGUE-PRUNING.csv) — retention/removal reason for all 190 archive-only URLs.

- The original owner-supplied resource collection was consolidated for review, then relevance-curated. The active [ForgeKit Resource Catalogue](../REFERENCE-SOURCES.md) now contains 149 unique URLs; 447 canonical records are evidence-only or rejected. The earlier 146-URL/450-exclusion figures are preserved as the 19 December access-gate snapshot. The full original source records and pruning reasons remain in dated audit CSVs. The duplicate uploaded source copy was removed after approval; no original audit evidence was deleted.
- [Complete resource link audit](2026-12-19/COMPLETE-RESOURCE-LINK-AUDIT.md) — 406 distinct URL extraction and cross-source research review.
- [Resource link page-extraction CSV](2026-12-19/RESOURCE-LINK-AUDIT.csv) — 407 source rows, including duplicate occurrence traceability.
- [Resource link deep-research CSV](2026-12-19/RESOURCE-LINK-DEEP-RESEARCH.csv) — 340 source rows covering all 339 distinct non-GitHub URLs, classified by lifecycle, rights, hosted-service and description risks.

- [Live resource-link audit](2026-12-19/RESOURCE-LINK-AUDIT.md) — 155 candidate URLs checked; nine inaccessible links subsequently excluded, leaving 146 directly reachable public references.
- [Resource documentation reconciliation](2026-12-19/RESOURCE-DOCUMENTATION-RECONCILIATION.md) — reconciles the active catalogue, assessment register, pruning manifests, evidence index, roadmap, tests and automation after access-based cleanup.

## Current catalogue reconciliation — 20 December 2026

The current active catalogue contains **149 canonical URLs**. The 19 December strict-accessibility snapshot of 146 URLs is historical; subsequent approved reference additions and reassessments are recorded in PRs [#118](https://github.com/leenusdarnal/ForgeKit/pull/118), [#119](https://github.com/leenusdarnal/ForgeKit/pull/119) and [#120](https://github.com/leenusdarnal/ForgeKit/pull/120). The current source register contains 599 source rows, 596 unique canonical records, 149 active sources and 447 evidence-only/rejected records. The active catalogue and register are the current source of truth; dated pruning and link-audit reports retain their original historical counts.

## Additional reference review

- [Security scanner and skill-linter candidate review — 19 December 2026](2026-12-19/SECURITY-SCANNER-AND-SKILL-LINTER-CANDIDATE-REVIEW.md). Read-only assessment of Razin, SkillClash, NVIDIA SkillSpector, agents-md-kit and a security-skill collection; synthetic-fixture testing remains pending, with no adoption or execution.
- [GitHub repository path revalidation — 19 December 2026](2026-12-19/GITHUB-REPOSITORY-PATH-REVALIDATION.md). Reconciles all 50 original GitHub repository entries to source-review evidence; current path status is 45 confirmed or corrected and five unresolved. Preserves the dated 19 December snapshot and records later canonical URL corrections.
- [Manual revalidation of unclear resource URLs — 19 December 2026](2026-12-19/UNCLEAR-URL-MANUAL-REVALIDATION.md). Rechecks nine unclear page fetches and one not-found destination, distinguishing retired products, moved destinations, live resources, stale listings and the remaining Forge Icons uncertainty.
- [AI learning and agent-skill resource review — 19 December 2026](2026-12-19/AI-LEARNING-AND-AGENT-SKILLS-AUDIT.md). Classifies five learning/discovery resources and preserves the complete 50-entry owner-supplied repository list with canonical URLs; source-level evidence mapping is complete for all 50; deeper per-skill licence/security/runtime verification remains incomplete. No skills or dependencies were adopted.
- [Selected resource technical verification — batch 1](2026-12-19/RESOURCE-TECHNICAL-VERIFICATION-BATCH-01.md). Initial source-level review of ten retained repositories, including exact commit/release snapshots, licence scope, toolchain and vendor/data-flow limitations; no adoption or execution approval.
- [Selected resource technical verification — batch 2](2026-12-19/RESOURCE-TECHNICAL-VERIFICATION-BATCH-02.md). Source-level review of ten additional references covering SDD, agent instruction/skill formats, skill provenance, accessibility, supply-chain scoring, LLM evaluation and threat modelling; includes explicit relevance ratings and two focused guide improvements.
- [Selected resource technical verification — batch 3](2026-12-20/RESOURCE-TECHNICAL-VERIFICATION-BATCH-03.md). Source-level review of ten further PM, UI/UX, engineering workflow and vendor skill resources; records licence restrictions, toolchain/data-flow boundaries and evidence-quality recommendations.
- [Selected resource technical verification — batch 4](2026-12-20/RESOURCE-TECHNICAL-VERIFICATION-BATCH-04.md). Source-level review of ten security, application-assurance and software-supply-chain references; records licence conflicts, maintenance caveats and distinct control/evidence boundaries.
- [Supplemental resource technical verification — batch 5](2026-12-20/RESOURCE-TECHNICAL-VERIFICATION-BATCH-05.md). Reassesses two owner-supplied sources: includes Emil Kowalski's focused design-engineering skills in the active catalogue and keeps Awesome MCP Servers evidence-only as a discovery lead.
- [Selected resource technical review — 19 December 2026](2026-12-19/SELECTED-RESOURCE-TECHNICAL-REVIEW.md). Read-only verification of nine selected agent-workflow/skill-validation resources, including release metadata, licences, maintenance signals, tests/workflows and security-policy presence. Identifies Razin, SkillSpector and Ratchet as distinct pilot candidates with explicit blockers/controls; no installation, execution or adoption approval. See also the [earlier deeper scanner/linter source review](2026-12-19/SECURITY-SCANNER-AND-SKILL-LINTER-CANDIDATE-REVIEW.md) for artifact hashes, dependency and data-egress details.

- [Animation repository review — 19 December 2026](2026-12-19/ANIMATION-REPOSITORY-REVIEW.md). This read-only assessment covers 14 owner-shared animation repositories; it does not approve dependencies or third-party skill imports.

## Five-skill revalidation evidence

- [Independent review worksheet](skill-revalidation/INDEPENDENT-REVIEW-WORKSHEET.md)
- [ChatGPT task report](skill-revalidation/chatgpt/REPORT.md)
- [GitHub Copilot task report](skill-revalidation/copilot/REPORT.md)

The [revalidation protocol](../CROSS-AGENT-SKILL-REVALIDATION.md) defines the controls and evidence states. The worksheet remains pending independent review. Claude's five-skill run remains deferred and is not included in the current denominator.

## Evidence handling

- Preserve original reports and their stated limitations; do not silently edit historical observations.
- Distinguish source files, generated captures, independent reviews and maintainer conclusions.
- Do not treat a read-only inspection, a successful build or a single agent response as a security certification or universal compatibility proof.
- Keep normative, maintained guidance in the main `docs/` directory; keep dated observations and run records here.

## Documentation reconciliation

- [Documentation reconciliation — 16 December 2026](2026-12-16/DOCUMENTATION-RECONCILIATION.md). Records the current documentation inventory, cross-document consistency checks, manual-only Pages correction, skill mirror parity and outstanding limitations.


- [Onlook and GitHub starred-repository review — 20 December 2026](2026-12-20/ONLOOK-AND-STARRED-REPOSITORY-REVIEW.md). Technical review of Onlook, Repomix and MarkItDown, plus ForgeKit relevance decisions for all 180 repositories in the public starred list.
- [GitHub starred-repository triage CSV — 20 December 2026](2026-12-20/GITHUB-STARRED-REPOSITORY-TRIAGE.csv). Row-level relevance ratings, workflow mappings and dispositions for the complete 180-repository public Stars inventory.

- [Original 50-repository technical verification — batch 7](2026-12-20/RESOURCE-TECHNICAL-VERIFICATION-BATCH-07.md). Ten further exact shortlist entries reviewed; eight public repositories inspected and two exact paths retained as unresolved 404s.
- [Original 50-repository technical verification — batch 9](2026-12-20/RESOURCE-TECHNICAL-VERIFICATION-BATCH-09.md). Seven further exact, accessible shortlist repositories reviewed; two evidence-based workflow patterns adapted into ForgeKit-owned guidance, two sources monitored and three rejected. No third-party skills or dependencies adopted.
- [Skill discovery-directory review — 20 December 2026](2026-12-20/SKILL-DISCOVERY-DIRECTORY-REVIEW.md). Adds current source snapshots and licence/operational boundaries for Agentic Awesome Skills, VoltAgent's directory and Heilcheng's index; all remain Low (1/5), Reject/evidence-only, with no active catalogue change.


## Scanner candidate reassessment — 20 December 2026

- [Static scanner candidate reassessment](2026-12-20/SCANNER-CANDIDATE-REASSESSMENT.md). Rechecks Razin 1.6.0 and SkillClash 0.1.0 against current source and package metadata; records a shell-injection concern and Action threshold bug in SkillClash, release metadata discrepancies for Razin, and the ten-case offline synthetic fixture pack under `tests/fixtures/scanner-benchmark/`. No candidate was executed or adopted.
- [Static scanner benchmark fixtures](../../tests/fixtures/scanner-benchmark/README.md). Ten synthetic cases, negative controls, safety constraints and scoring guidance; no candidate benchmark results are claimed.


## Design and UI-skill source deep review — 20 December 2026

- [Design and UI-skill source deep review](2026-12-20/DESIGN-AND-UI-SKILL-DEEP-REVIEW.md). Reviews selected current source files from Emil Kowalski's skills, Vercel Web Interface Guidelines and Impeccable; records licences, installer/hooks, network/privacy boundaries and adaptation decisions. Two original-wording improvements were made to ForgeKit's Research skill and Design System Guide. No third-party tools or skills were installed.


## Anthropic skills repository deep review — 20 December 2026

- [Anthropic skills repository deep review](2026-12-20/ANTHROPIC-SKILLS-DEEP-REVIEW.md). Inspects selected skill-authoring, frontend design, MCP builder, webapp testing, PDF and documentation-coauthoring materials at immutable commit `c82f95bc9d46711013adb11f692bcd915f559ce0`. Finds 18 of 19 skill folders carry Apache-2.0 licence files; `doc-coauthoring` has no per-skill licence and there is no root licence. Records subprocess, shell execution, credential/network and test-harness boundaries. Recommends adapting evaluation and design methods only; no upstream code or skills executed or adopted.


## NVIDIA SkillSpector deep source review — 20 December 2026

- [NVIDIA SkillSpector deep source review](2026-12-20/SKILLSPECTOR-DEEP-SOURCE-REVIEW.md). Reviews the pinned 2.14.0 source architecture, static-only trust boundary, SSRF and resource limits, optional dependency inspection sandbox, LLM/OSV data egress and packaging reproducibility. Retained as an isolated benchmark candidate only; no install or benchmark performed.


## Addy Osmani Agent Skills deep review — 20 December 2026

- [Addy Osmani Agent Skills deep review](2026-12-20/ADDY-OSMANI-AGENT-SKILLS-DEEP-REVIEW.md). Reviews the 26-skill workflow pack, skill evaluation model, opt-in Claude behavioral runner, multi-host manifests and optional shell hooks. Recommends adapting test/plan/review methods only; do not import the full pack or its file-mutating hooks.


## Repomix deep technical review — 20 December 2026

- [Repomix deep technical review](2026-12-20/REPOMIX-DEEP-TECHNICAL-REVIEW.md). Reviews pinned source commit `bff06827107ebbb55cff2c61e1089bab670cbce2`, including MCP sandbox/path controls, executable configuration and processor boundaries, remote trust, security regression tests, CI, CodeQL and OIDC npm publishing. Retains Adapt/Medium, reference-only; no install, build, runtime test or integration.


## ast-grep technical source review — 20 December 2026

- [ast-grep technical source review](2026-12-20/AST-GREP-TECHNICAL-REVIEW.md). Pinned review of structural scan/rules, configuration, native custom-language trust, rewrite behavior, security policy, CI and multi-platform release workflows. Follow-up fit assessment found no suitable current ForgeKit use case because the candidate checks are YAML/Markdown rather than code ASTs; retain Monitor / High relevance (4/5), reference-only, with no pilot, install, execution or CI gate.


## Goose agent runtime technical review — 20 December 2026

- [Goose agent runtime technical review](2026-12-20/GOOSE-AGENT-RUNTIME-TECHNICAL-REVIEW.md). Reviews Goose at pinned commit `d7dcf763dfddd8e2fe123320fcee593c555406e6`, including Apache-2.0 scope, Rust/oi-kit architecture, tool permission persistence, shell and MCP process launch, optional fail-open adversary inspection, egress logging, message-content telemetry opt-in, security guidance and CI. Retains Monitor/reference-only; adds an explicit ForgeKit distinction between tool-level checks and OS-enforced isolation. No runtime or installer was installed or executed.


## E2B runtime and deployment-security review — 20 December 2026

- [E2B runtime technical security review](2026-12-20/E2B-RUNTIME-TECHNICAL-SECURITY-REVIEW.md). Reviews the pinned Go runtime and SDK metadata, Firecracker microVM architecture, per-sandbox nftables egress controls, network defaults, secret/identity handling, sandbox lifecycle, Embed host-port exposure warning and default daily usage telemetry. Adapts generic per-task sandbox guidance; E2B remains reference-only. No service, SDK, image, script or account was used.


## Spec-driven development comparative review — 20 December 2026

- [Spec-driven development comparative source review](2026-12-20/SPEC-DRIVEN-DEVELOPMENT-COMPARATIVE-REVIEW.md). Pinned reviews of GitHub Spec Kit and OpenSpec; adapts prioritized independent user journeys, measurable success criteria, pre-implementation review gates and optional file-based change records into ForgeKit's existing SDD skill. Both upstream CLIs remain reference-only; no packages or extensions installed or executed.


## Agent interoperability and protocol-boundary review — 20 December 2026

- [Agent interoperability and protocol-boundary review](2026-12-20/AGENT-INTEROPERABILITY-AND-PROTOCOL-BOUNDARY-REVIEW.md). Pinned review of AGENTS.md, Agent Skills, MCP/SEP-2640 and A2A. Distinguishes repository instructions, portable skills, tool/resource access and remote-agent delegation; adapts stable compatibility metadata and external trust-boundary guidance. No SDK, server, CLI or remote endpoint was used.


## Agent interoperability and protocol-boundary review — 20 December 2026

- [Agent interoperability and protocol-boundary review](2026-12-20/AGENT-INTEROPERABILITY-AND-PROTOCOL-BOUNDARY-REVIEW.md). Pinned review of AGENTS.md, Agent Skills, MCP/SEP-2640 and A2A. Distinguishes repository instructions, portable skills, tool/resource access and remote-agent delegation; adapts stable compatibility metadata and external trust-boundary guidance. No SDK, server, CLI or remote endpoint was used.


## Deeper verification methods comparative review — 20 December 2026

- [Deeper verification methods comparative review](2026-12-20/DEEPER-VERIFICATION-METHODS-COMPARATIVE-REVIEW.md). Compares property-based testing, consumer/provider contract testing and mutation testing; adds risk-based, language-neutral selection guidance to ForgeKit quality gates. No testing framework or broker was installed or executed.
