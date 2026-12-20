# ForgeKit Owner-Project Pilot Validation

**Review date:** 11 December 2026 (UTC)  
**Selection rule:** Five owner repositories with the latest observed default-branch HEAD commits, excluding every repository where GitHub reports `fork: true`.  
**Method:** Read-only review of GitHub repository metadata, default-branch commit records, README/product documentation, selected package manifests, workflow definitions and Actions runs tied to the exact inspected HEAD SHA.  
**Scope boundary:** No source-project files were changed. No project build, test suite, deployment, production service, or coding-agent session was executed by this review.

## Selection and evidence snapshot

The cohort below is ranked by the committer timestamp of the latest commit on each default branch—not repository creation time or the repository `pushed_at` field. GitHub reported `fork: false` for all five selected repositories. The forked `awesome-free-ai-apis` repository was explicitly excluded.

| Rank | Repository | Default branch | Latest HEAD | Commit date (UTC) | Matching Actions evidence |
|---:|---|---|---|---|---|
| 1 | [GuitarLab](https://github.com/leenusdarnal/guitarlab) | `main` | [`c6d6979`](https://github.com/leenusdarnal/guitarlab/commit/c6d69797133ca49c9dad6ceb30376968e9668c00) | 2026-12-11 17:26:11 | [GuitarLab CI — success](https://github.com/leenusdarnal/guitarlab/actions/runs/48836225429) |
| 2 | [Sikkim Gazette Research Desk](https://github.com/leenusdarnal/sikkim-gazette-research-desk) | `main` | [`ae93905`](https://github.com/leenusdarnal/sikkim-gazette-research-desk/commit/ae9390598b687b7aad6900f2a675a6964d4aa9b8) | 2026-12-09 12:45:42 | [CI — success](https://github.com/leenusdarnal/sikkim-gazette-research-desk/actions/runs/48304963808) |
| 3 | [PDF Utils](https://github.com/leenusdarnal/pdf-utils) | `main` | [`5eb1dc0`](https://github.com/leenusdarnal/pdf-utils/commit/5eb1dc0bd90ae6a41af3adce4a3cad479a07fa7d) | 2026-12-07 20:40:16 | [CI — success](https://github.com/leenusdarnal/pdf-utils/actions/runs/47914074234); [Pages deployment — success](https://github.com/leenusdarnal/pdf-utils/actions/runs/47914073717) |
| 4 | [StillLex](https://github.com/leenusdarnal/stilllex) | `main` | [`bca7c9b`](https://github.com/leenusdarnal/stilllex/commit/bca7c9b7c5a2119951f27b0ea8af1c5d2bf16e96) | 2026-12-01 14:14:12 | [CI — success](https://github.com/leenusdarnal/stilllex/actions/runs/46665072433) |
| 5 | [WatchMovie](https://github.com/leenusdarnal/WatchMovie) | `main` | [`dd39bab`](https://github.com/leenusdarnal/WatchMovie/commit/dd39babc140046a130a52bfda3a322a261df229f) | 2026-11-30 14:35:03 | [Documentation validation — success](https://github.com/leenusdarnal/WatchMovie/actions/runs/46440583014) |

All listed Actions runs reported the same HEAD SHA shown in the table and completed successfully. This means the observed run(s) succeeded; it does not prove that every possible workflow, manual gate, production acceptance step or runtime behavior was exercised. WatchMovie's only matching workflow is documentation validation, not an application build or test workflow.

## Pilot 1 — GuitarLab

- Repository: https://github.com/leenusdarnal/guitarlab
- Product: local-first guitar learning and practice application with curriculum, learner progress, practice planning and interactive music tools.
- Documented stack: SvelteKit 3, Svelte 5, TypeScript, Tailwind CSS 4, Cloudflare Workers/D1, Drizzle, Zod, Vitest and Playwright.
- Evidence reviewed: README, package scripts/dependencies, CI workflow, product/engineering quality tracker and exact-HEAD Actions run.

### Findings

1. **Clear separation of public and private data.** The README distinguishes versioned public curriculum from browser-local learner profiles and practice history. Cloud learner-data sync is explicitly not enabled.
2. **Explicit audio privacy boundary.** Microphone access is opt-in and audio analysis is described as on-device by default; uploading recordings requires an explicit user action.
3. **Strong local verification surface.** The package scripts expose formatting, lint, type/Svelte checks, unit tests, browser acceptance, accessibility checks, curriculum validation, local database tests and production build steps.
4. **Database environment boundaries are documented.** Local D1 commands are explicitly local-only; production deployment is a guarded manual workflow.
5. **Important release/legal caveats remain visible.** Production account activation is gated on production migrations and provider configuration; cloud learner sync is disabled. The repository README states that no open-source license has been selected, so public visibility must not be mistaken for permission to reuse the code.

**ForgeKit lesson:** Encourage explicit local-vs-cloud data boundaries, opt-in device permissions, separate product and release trackers, and clearly documented commands for progressively broader verification. Treat license presence as a project-readiness check, not an optional footer detail.

**Limit:** The successful exact-HEAD CI run is evidence for the configured automated workflow only. This review did not independently execute browser, accessibility, database or production acceptance procedures.

## Pilot 2 — Sikkim Gazette Research Desk

- Repository: https://github.com/leenusdarnal/sikkim-gazette-research-desk
- Product: SvelteKit research interface for discovering Sikkim Government Gazette records.
- Documented stack: SvelteKit 3, Svelte 5, TypeScript, Tailwind CSS 4, Vercel, Neon PostgreSQL and Drizzle.
- Evidence reviewed: README, package scripts/dependencies, CI workflow, operations runbook reference and exact-HEAD Actions run.

### Findings

1. **Metadata-only archive decision is precise.** The archive stores Gazette listing metadata, official PDF URLs, SHA-256 fingerprints, file size and provenance. It explicitly excludes PDF binaries, extracted page text, persistent OCR and full-text page indexing.
2. **Primary-source integrity is preserved.** The interface links to the official Gazette PDF and describes itself as an independent research interface, not an official Government website. The original Gazette document remains authoritative.
3. **Bounded background processing is documented.** Cron workers have page/document limits, shared time budgets and authentication requirements. The README warns that scheduled invocation does not prove historical backfill completion.
4. **Operational caveats are explicit.** Historical ingestion/fingerprint coverage, backup and restore rehearsal, monitoring ownership, independent security review, accessibility/device QA and access-policy decisions remain release gates unless newer evidence is recorded.
5. **Useful automated coverage is visible in the repository.** The tree includes ingestion, archive identity/provenance, PDF range handling, redirect controls, OCR limits, security headers, accessibility announcements and browser-navigation tests. Package scripts distinguish test, lint, type-check, build, archive audit and live smoke checks.

**ForgeKit lesson:** Record data-retention decisions as architectural constraints, preserve provenance to primary sources, and distinguish worker invocation from completed/reconciled work. Operational runbooks should identify bounded work, secrets, evidence and remaining release gates.

**Limit:** The matching CI run passed, but this review did not connect to the production database, inspect secret values, invoke cron endpoints, or independently reconcile Gazette records and PDF fingerprints.

## Pilot 3 — PDF Utils

- Repository: https://github.com/leenusdarnal/pdf-utils
- Product: privacy-first browser PDF toolkit.
- Documented stack: SvelteKit, TypeScript, Vite, Vitest and Playwright; static GitHub Pages deployment.
- Evidence reviewed: README, package scripts/dependencies, CI/deployment workflow inventory and exact-HEAD CI plus deployment runs.

### Findings

1. **Privacy claims are tied to architecture.** Core PDF workflows are documented as local browser processing; the README explains which limited metadata/presets may be stored locally and states that PDF bytes are not uploaded to an application server for core workflows.
2. **Document-fidelity limitations are unusually explicit.** The README distinguishes lossy compression, CropBox changes, overlay annotations versus true redaction, permission flags versus DRM, and signature invalidation after encryption/decryption.
3. **Unsafe feature claims are resisted.** Redaction is explicitly unavailable and will not be simulated with a black rectangle, crop or visual overlay.
4. **Verification is layered.** Package scripts separate lint, Svelte/TypeScript checks, unit tests, Playwright tests, production build, license checks, privacy-boundary checks and dependency audits.
5. **Dependency policy is differentiated.** The README describes a moderate-or-higher production dependency gate and a stricter scheduled full-tree audit, rather than treating development-only advisories as equivalent to runtime exposure.
6. **Manual assurance is not overstated.** The README still lists physical-device, manual screen-reader, keyboard-only and independent-PDF-reader verification as open work.

**ForgeKit lesson:** Require feature claims to disclose data-flow, fidelity and security limits. Treat manual acceptance and independent-reader/device verification as separate evidence from automated tests. Document why dependency policies differ by runtime exposure and severity.

**Limit:** Exact-HEAD CI and Pages deployment runs succeeded. This review did not open the deployed application, execute document fixtures, inspect generated PDFs in independent readers, or run the dependency audit locally.

## Pilot 4 — StillLex

- Repository: https://github.com/leenusdarnal/stilllex
- Product: private-team legal and regulatory knowledge repository for Sikkim liquor-regulatory material.
- Documented stack: SvelteKit 3, Svelte 5, TypeScript, Vite, Tailwind CSS 4, Cloudflare Workers and D1/SQLite FTS5.
- Evidence reviewed: README, package scripts/dependencies, CI workflow and exact-HEAD Actions run.

### Findings

1. **Access and legal-data scope are explicit.** The product is intended for a private team with role-based permissions and no public registration; initial AI scope is search only, not generated legal opinions.
2. **A zero-budget constraint is operationalized.** The README rules out paid services and payment commitments, makes R2 optional/unconfigured, and prefers official document URLs plus metadata over storing PDF binaries until a no-cost private storage option exists.
3. **Legal-source integrity is treated as a first-class requirement.** Records should preserve official source URL, retrieval/publication/effective dates, issuing authority and verification status. OCR is described as a search aid, not authoritative legal text.
4. **Implementation and production readiness are separated.** The README reports database and search functionality implemented while stating that Cloudflare Access still needs configuration, no production deployment has occurred, and no official legal source documents have been imported.
5. **Security gates precede real data.** The README explicitly says authentication and server-side role enforcement must be completed before real legal records are made available. It also warns against committing confidential records and private data.
6. **CI checks more than compilation.** The workflow runs formatting, Svelte/TypeScript checks, database migration/FTS history validation, role authorization tests and a Cloudflare build.

**ForgeKit lesson:** Turn budget ceilings into enforceable architecture decisions, preserve legal-source provenance, and prevent real sensitive data from entering a system until authentication and server-side authorization are verified.

**Limit:** The exact-HEAD CI run passed. This review did not inspect the live Cloudflare account, test Access policy enforcement, query D1, deploy the application or import legal records.

## Pilot 5 — WatchMovie

- Repository: https://github.com/leenusdarnal/WatchMovie
- Product status: documentation and architecture stage; no implemented application was evidenced in the inspected repository snapshot.
- Evidence reviewed: README, architecture, implementation roadmap, documentation-validation workflow and exact-HEAD Actions run.

### Findings

1. **The architecture separates distinct trust and runtime boundaries.** Catalogue metadata, provider discovery, stream resolution, playback transport and browser playback are treated as separate components.
2. **Authorization is an explicit product constraint.** The README and architecture limit the application to content and sources users are authorized to access and prohibit DRM, paywall, subscription and other access-control circumvention.
3. **The security design identifies concrete risks.** Architecture guidance calls out SSRF, private/loopback destinations, DNS rebinding/redirects, arbitrary provider code, credential exposure, rate limits, response-size limits and resource exhaustion.
4. **The roadmap sequences risky work.** It prioritizes catalogue and authorized HTTP/HLS playback before more resource-intensive transport and defers broad torrent participation, browser WebRTC as a primary transport and unreviewed executable plugins.
5. **Acceptance criteria are stated as future requirements, not completed features.** The roadmap explicitly says phases are dependencies and are complete only when their acceptance criteria pass.

**ForgeKit lesson:** For early-stage products, distinguish architecture decisions from implemented behavior. Define trust boundaries and explicit non-goals before choosing infrastructure; make acceptance criteria measurable and never convert a design checklist into a completion claim.

**Limit:** The only matching Actions run validates documentation and design tokens. No application build, unit test, integration test, playback test, SSRF test or runtime security control was evidenced. This pilot is therefore a documentation/architecture review only.

## Cross-project findings for ForgeKit

The five projects demonstrate several reusable practices without establishing a default technology stack:

- **State the real system boundary.** Identify what runs locally, what is sent to a server, what is persisted, and what is deliberately not enabled.
- **Preserve provenance.** Legal, regulatory, curriculum and document products need traceable source/version/evidence relationships.
- **Make security constraints actionable.** Translate privacy, authorization, SSRF, secret-handling and resource limits into testable controls and release gates.
- **Separate implemented, automated, manual and deferred work.** A README, roadmap or passing CI run is not proof that a feature or release is complete.
- **Use layered verification.** Formatting, linting, type checking, unit tests, database tests, browser tests, deployment checks and human acceptance answer different questions.
- **Document constraints and non-goals.** Licensing, cost, data-retention, copyright, supported formats and intentionally unavailable features should be visible before implementation.
- **Report CI per exact SHA and workflow.** Do not collapse one successful run into a blanket green status; absence of a run is unknown, not a pass.

These findings support ForgeKit's existing language-, framework-, platform- and vendor-neutral principles. They do not justify prescribing SvelteKit, TypeScript, Cloudflare, Vercel, D1, Neon, Playwright, Vitest or any other project-specific technology to future ForgeKit users.

## Exclusion record

[awesome-free-ai-apis](https://github.com/leenusdarnal/awesome-free-ai-apis) was excluded because GitHub reports `fork: true` and identifies `RitOnchain/awesome-free-ai-apis` as its parent/source. A fork remains excluded even when it contains owner-authored commits. No changes were made to the fork or its upstream.

## Limitations and follow-up

- This report is a bounded read-only documentation, metadata and workflow-evidence review—not a full source-code, security, privacy, architecture, accessibility or operational audit.
- No source repository was modified. No local dependency installation, build, test, browser run, production access or coding-agent trial was performed.
- A matching successful Actions run proves only that the observed workflow run completed successfully on the recorded SHA. It does not certify every workflow, environment or release gate.
- No test result has been inferred from the existence of a test file or package script.
- The top-five selection is a point-in-time snapshot. Reconfirm repository ownership, `fork` status, default branches and exact HEAD commit timestamps before a future re-audit.
- The separate ForgeKit roadmap requirement for end-to-end validation using at least two coding agents on implemented projects remains open. This read-only review does not satisfy that milestone.

**Status:** Read-only owner-project pilot review documented. Source projects remain untouched.
