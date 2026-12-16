# Documentation Reconciliation — 16 December 2026

**Repository:** https://github.com/leenusdarnal/ForgeKit  
**Baseline reviewed:** `main` at `0293d64f765746940c92fa97408dea3612c4a5802b281274c11c66a57bcadc3d`  
**Purpose:** reconcile current documentation with repository structure, canonical skill content, workflow configuration, release controls and recorded project status.

## Executive result

The documentation set remains aligned with ForgeKit's guide-first, language-neutral and agent-neutral product boundary. The five canonical skills and both supported mirror locations are byte-identical by Git blob SHA. The templates, contribution instructions, quality gates, security guidance, release policy and current roadmap consistently require evidence-based reporting and preserve human ownership of consequential actions.

One material contradiction was found and corrected: the GitHub Pages deployment guide still described automatic publishing on pushes to `main`, while the repository's intended policy was owner-controlled manual publication. The Pages workflow itself still had a `push` trigger, so the mismatch was both documentary and operational. PR #100 removed that trigger; this reconciliation updates the guide and records the event history.

## Inventory and review scope

The repository tree contained **169 tracked files**, including **111 Markdown, MDX, text and YAML workflow/configuration files**.

The reconciliation covered:

- Repository entry points and governance: `README.md`, `AGENTS.md`, `CONTRIBUTING.md`, `SECURITY.md`, `CHANGELOG.md` and repository metadata.
- Normative product and engineering guidance: product charter, project starter/setup workflows, architecture, stack selection, Make No Mistakes, quality gates, security/supply chain, interface/design guidance, maintenance and retirement.
- Agent portability and integrations: agent compatibility, AI agent guide, skill contract, MCP connections, OMGSkills guidance and reference-source catalogues.
- All five canonical skills and the two mirror trees, plus the project templates and worked example.
- Roadmap, repository audit, owner-project pilot, developer-adoption pilot, cross-agent revalidation protocol and evidence archive index.
- CI, site CI, Pages, external-link monitoring, Lighthouse and Dependabot configuration.

Dated reports, screenshots, historical source reviews, task fixtures and cross-agent observations were treated as evidence snapshots, not current normative instructions. They were not rewritten merely to make their dates appear current.

## Findings and dispositions

### 1. GitHub Pages policy mismatch — corrected

The following documents already described manual owner-controlled publication: `README.md`, `CONTRIBUTING.md` and `docs/RELEASE-POLICY.md`.

The previous `docs/GITHUB-PAGES-DEPLOYMENT.md` incorrectly described automatic deployment on qualifying pushes and listed path filters. The actual policy is now reflected in that guide: the Pages workflow has `workflow_dispatch` as its only trigger; build and deploy jobs are restricted to `main`; pull-request site CI validates but does not publish; and the deploy job alone receives Pages write and OIDC permissions.

**Event history:**

- PR [#99](https://github.com/leenusdarnal/ForgeKit/pull/99) merged at `6958eadcb1b194a07e09dd4419a53b12b5e5c207559449c12a2490a1976d1c33`.
- That merge triggered Pages run [#33](https://github.com/leenusdarnal/ForgeKit/actions/runs/49835823890) with event `push`; the run completed successfully. This was an unintended trigger relative to the owner-approved manual-only policy.
- PR [#100](https://github.com/leenusdarnal/ForgeKit/pull/100) removed the `push` trigger and retained `workflow_dispatch` only. It merged at `0293d64f765746940c92fa97408dea3612c4a5802b281274c11c66a57bcadc3d`.
- Both required PR workflows passed on PR #100: [ForgeKit CI](https://github.com/leenusdarnal/ForgeKit/actions/runs/49835986114) and [site CI](https://github.com/leenusdarnal/ForgeKit/actions/runs/49835986199). ForgeKit CI also passed on the merge commit: [run #49837844703](https://github.com/leenusdarnal/ForgeKit/actions/runs/49837844703).
- No Pages push-triggered run was present for the PR #100 merge commit. No manual publication was initiated by this reconciliation.

### 2. Canonical skills and mirrors — verified, no change required

The five files in `skills/` match their corresponding files in both `.agents/skills/` and `.github/skills/` byte-for-byte, verified by identical Git blob SHAs. No skill content or mirror was changed.

The compatibility guidance correctly distinguishes native skill loading from reading a file or manually applying its instructions. Claude remains deferred from the active five-skill trial denominator; this reconciliation does not change that decision.

### 3. Product, quality and security guidance — consistent

The README, Product Charter, AGENTS instructions, Make No Mistakes standard, project workflow, quality gates and security/supply-chain guide preserve these common rules:

- ForgeKit is guide-first and does not prescribe a mandatory stack, agent, framework, cloud or runtime.
- The human owner retains approval authority for consequential, destructive, costly or externally visible actions.
- Evidence, regression testing, complete-diff review and truthful reporting are required.
- Optional integrations and external skill sources are not trusted or installed automatically.
- Repository validation does not claim to prove runtime agent skill loading, external-link freshness or third-party security.

### 4. Templates and examples — no structural conflict identified

The project brief, feature specification, plan, decision record, defect report, verification report, release checklist, handover, maintenance and retirement templates use compatible status, evidence, ownership and approval concepts. The worked example explicitly avoids invented implementation or test results and keeps its stack unselected.

### 5. Historical reports and evidence — retained as snapshots

The dated 11–16 December audits, UI captures, Lighthouse repeat-run note, reference-source archive, pilot report and cross-agent reports retain their original dates, scope and limitations. The 11 December repository audit remains a baseline audit; this report is a follow-up, not a replacement. Compatibility stubs and archive indexes remain the navigation layer for moved historical material.

## Current status that must remain open

This reconciliation does not change the following project states:

- The five-skill ChatGPT/Copilot representative task suite and independent scoring remain deferred; Claude remains deferred and outside the denominator.
- The developer-adoption pilot is prepared but has not been conducted; no independent participant feedback is claimed.
- The owner-project pilot is a bounded read-only documentation/metadata/CI-evidence review, not a full code audit or agent trial.
- Additional Lighthouse observations are still needed before introducing score budgets or score-based CI gates.
- OMGSkills remains optional discovery only; no external skill or dependency has been adopted.
- The first formal ForgeKit release remains pending a fresh release-baseline review, checklist completion, required CI on the exact release commit and explicit owner approval. No version tag or GitHub release is created by this work.
- Production documentation publication remains a separate manual owner action.

## Verification boundaries

This reconciliation uses the GitHub repository tree, file contents, Git blob identities, workflow definitions, pull-request metadata and Actions run records. It does not certify every external URL as currently reachable, independently re-review every third-party license, conduct a security audit, execute the five-skill agent trials, run the developer-adoption pilot or initiate a production deployment.

The repository validator and documentation-site CI remain the required automated checks for the resulting pull request. Their fresh results must be inspected before merge; historical green runs are not substitutes.
