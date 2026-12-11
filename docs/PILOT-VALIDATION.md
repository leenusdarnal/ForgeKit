# ForgeKit Real-Project Pilot Validation

**Review date:** 11 December 2026  
**Purpose:** Test whether ForgeKit's guide-first workflow maps to two materially different existing projects.  
**Method:** Read-only inspection of current default-branch trees, project documentation, representative configuration and CI evidence. No files were changed in the pilot repositories.

## Pilot A — Bible Study Repo

- Repository: https://github.com/leenusdarnal/bible-study
- Branch: main
- Observed head: 7872d3df7929cd1fcf9dd372c7822bfc50fb3003
- Latest observed workflow run on that exact head: [run #45 — success](https://github.com/leenusdarnal/bible-study/actions/runs/45441911768)
- Project type: documentation- and architecture-led data platform; the README explicitly says application implementation is maintained separately/not started in this repository.

### Evidence of fit

- A clear project vision, audience, scope and non-goals.
- A long-lived technical architecture and numbered Architecture Decision Records.
- Explicit data provenance, translation rights and publication gates.
- A phased delivery roadmap with implementation specifications.
- Multiple focused test suites, fixture data, SQL migrations and GitHub Actions workflows.
- A fail-closed approach to licensing and import publication.
- AI deliberately deferred until trusted content and citation foundations exist.

### ForgeKit workflow mapping

| ForgeKit stage | Observed project evidence | Assessment |
|---|---|---|
| Problem and scope | Vision, audiences, release scope and non-goals | Strong |
| Repository inspection | Extensive docs, decisions, tools, tests and workflows | Strong |
| Technology selection | Accepted stack ADR plus open integration verification | Strong; continue to verify vendor limits |
| Requirements/specification | Detailed domain and import specifications | Strong |
| Architecture | Modular architecture, schema and ADRs | Strong |
| Agent setup | AI standards and project instructions exist; agent portability not independently tested | Partial |
| Delivery planning | Phased release roadmap and implementation stages | Strong |
| Incremental implementation | Tools, migration checks and focused test suites | Strong |
| Verification | Several unit suites and automated source/database checks | Strong |
| Release and operation | Staging boundaries and operational/security requirements documented; public app not started | Partial; appropriate to project stage |

### Findings and recommendations

1. Keep the distinction between the documentation/architecture repository and the eventual application repository explicit. ForgeKit should not mistake a detailed specification repository for a shipped product.
2. Preserve the fail-closed translation-rights and source-publication gates. This is a strong example of converting legal/data constraints into testable requirements.
3. Add an explicit project-level agent instruction file and test instruction discovery with the chosen agent before claiming agent readiness.
4. Keep open technical checks (R2 availability, exact translation permissions, versification review, marker coverage and recovery) visible as blockers; do not infer completion from the presence of implementation documents.
5. The README documentation table contains two literal backslash-n sequences at line boundaries in the later entries, which render as visible text rather than Markdown line breaks. Replace those with actual line breaks in the Bible Study Repo when that repository is next edited.

## Pilot B — PixelCutout

- Repository: https://github.com/leenusdarnal/pixelcutout
- Branch: main
- Observed head: 95ffcb6af5cb2a3ff1488dbb4fd055c14cd2939f
- Latest observed workflow run for that exact head: [run #18 — success](https://github.com/leenusdarnal/pixelcutout/actions/runs/48178393801)
- Project type: browser-based image-processing application with explicit privacy, model provenance and performance constraints.

### Evidence of fit

- Clear one-image workflow, product scope and non-goals.
- Explicit browser-only image processing and privacy boundaries.
- Current stack and reproducible package scripts in README/package.json.
- Locked dependencies and dependency update automation.
- CI checks for dependency audit, tests, Svelte/TypeScript diagnostics, benchmark validation and production build.
- Source-level privacy contract tests and UI behavior tests.
- Model provenance, benchmark methodology, project tracker and a documented framework migration.

### ForgeKit workflow mapping

| ForgeKit stage | Observed project evidence | Assessment |
|---|---|---|
| Problem and scope | README describes core workflow, limits and non-goals | Strong |
| Repository inspection | Source tree, manifests, lockfile, tests, CI and docs | Strong |
| Technology selection | Explicit stack with recorded migration and dependency rationale | Strong |
| Requirements/specification | Product tracker, privacy contract and UI acceptance tests | Strong |
| Architecture | Worker-based processing, lazy model load and runtime fallback | Strong |
| Agent setup | No cross-agent discovery test evidenced in this read-only review | Partial |
| Delivery planning | Phased project tracker and benchmark plans | Strong |
| Incremental implementation | Focused tests and documented PR/commit history | Strong |
| Verification | CI, audits, unit tests, type checks and production build | Strong |
| Release and operation | Static hosting and privacy/monitoring plans; some browser/device acceptance checks remain open | Partial |

### Findings and recommendations

1. The project demonstrates why privacy claims need more than source inspection: the README itself distinguishes code review from live network inspection. Keep browser network evidence and representative device tests as separate acceptance criteria.
2. docs/BASELINE.md has a contradictory toolchain statement: its current-main section records SvelteKit 3, but the later toolchain paragraph says SvelteKit 2. Correct the stale paragraph.
3. docs/BASELINE.md records a November 2026 snapshot and docs/PROJECT_TRACKER.md last updated 24 November 2026, while the inspected main head and CI evidence are from 8 December. Review dates, current-state claims and outstanding tasks before treating these documents as current.
4. docs/MODEL_PROVENANCE.md says it was last checked 22 November 2026. Recheck the upstream model/runtime issues and revision behavior before any model update; do not infer current upstream state from the older record.
5. Preserve the separation between model downloads and user image pixels, the explicit user action before inference, and the benchmark-before-model-switch decision rule.

## Cross-project conclusions

The two pilots cover different project types and show that ForgeKit's lifecycle structure can accommodate both:

- A documentation-first, data-governance-heavy project with rights, provenance and import gates.
- A browser application with a concrete framework, dependency supply chain, privacy boundary, tests, CI and deployment considerations.

The strongest common practices are explicit non-goals, written decisions, incremental delivery, evidence-based acceptance criteria, automated tests and honest reporting of unverified work.

The main gap that remains is agent-specific execution: this review did not run two coding agents against either repository. Therefore cross-agent compatibility is not marked complete.

## Limitations

- This was a read-only documentation/configuration/metadata review, not a full source-code audit or security assessment of either project.
- CI run success is cited only for the exact observed head where the run SHA matched.
- The pilot did not independently verify live application behavior, cloud resources, private previews, external rights, model-host responses or browser network traces.
- No changes were made to Bible Study Repo or PixelCutout.
