# ForgeKit roadmap

ForgeKit is a language-agnostic guide and agent-workflow resource, not an executable application scaffold. Completion is based on document quality, consistency and verifiable usefulness.

## Guide foundation

- [x] Publish a product charter preserving the guide-first core and defining agent-work evaluation as an optional supporting capability; see [PRODUCT-CHARTER.md](PRODUCT-CHARTER.md).
- [x] Define ForgeKit as language-agnostic and guide-first.
- [x] Provide shared agent instructions and the mandatory Make No Mistakes standard.
- [x] Provide a full project lifecycle guide, technology-selection guidance and architecture principles.
- [x] Provide reusable project brief, agent instruction, kickoff, specification, plan, decision and verification templates.
- [x] Add a first-project workflow with template selection, task-based skill guidance and honest skill-loading evidence.
- [x] Align project brief, feature specification, delivery plan, decision record, defect report, verification report and release checklist around stable cross-document references.
- [x] Update the worked lifecycle example to demonstrate an outcome → requirement → acceptance criterion → delivery slice → test → evidence traceability chain.
- [x] Provide reusable research, spec-driven development, debugging and production-review skills.
- [x] Add a threat-modelling skill and security/supply-chain guide.
- [x] Standardize skill inputs, outputs, completion criteria, escalation boundaries and explicit non-substitution limits; enforce the contract in repository validation and unit tests.
- [x] Add the reference catalogue for owner-shared discovery links, MCP endpoints and official documentation.
- [x] Add repository validation, unit tests, contributor guidance and vulnerability-reporting guidance.

## Agent workflow

- [x] Document safe, user-approved tool and repository operations.
- [x] Document how to adapt canonical instructions and portable skills across agents.
- [x] Record cross-agent repository inspection and skill-reading behavior with at least two coding agents; see the [Copilot report](evidence/cross-agent/2026-12-11/CROSS-AGENT-COPILOT-REPORT.md), [ChatGPT report](evidence/cross-agent/2026-12-11/CROSS-AGENT-CHATGPT-REPORT.md), [Claude report](evidence/cross-agent/2026-12-11/CROSS-AGENT-CLAUDE-REPORT.md) and completed [issue #2](https://github.com/leenusdarnal/ForgeKit/issues/2). These reports distinguish reading from native skill loading; they are not executions of the later skill quality contracts.
- [x] Define a reproducible five-skill cross-agent revalidation protocol with standardized tasks, evidence states, safeguards and independent scoring; see [CROSS-AGENT-SKILL-REVALIDATION.md](CROSS-AGENT-SKILL-REVALIDATION.md). This completes protocol design only; actual agent runs remain open.
- [x] Add a technology-neutral worked example flowing from brief to specification, plan, implementation evidence and verification report. The example explicitly marks implementation/tests as not performed.

## Agent workflow validation status

- [ ] Execute the five-skill representative task suite with ChatGPT and GitHub Copilot, preserve per-run evidence, and independently review the results. This workstream is **deferred for now**; Claude is also deferred and is not a blocker for the current two-agent scope. Static repository validation and historical file-reading reports do not satisfy this item.

## Delivery and operations

- [x] Add release readiness and project handover templates.
- [x] Add a repeatable maintenance, dependency-update and project-retirement process.
- [x] Complete a read-only pilot review of the five most recently committed non-forked owner repositories; see [PILOT-VALIDATION.md](PILOT-VALIDATION.md). This is a documentation/metadata/CI-evidence review, not a full code audit or end-to-end agent trial.
- [x] Complete end-to-end validation on two implemented projects using different technology stacks with the same bounded tasks run by GitHub Copilot and ChatGPT; see the completed [two-agent implementation trial issue #18](https://github.com/leenusdarnal/ForgeKit/issues/18). The selected PDF Utils and Gazette Desk implementations were merged after independent review, and post-merge CI passed on both merge commits: [PDF Utils](https://github.com/leenusdarnal/pdf-utils/actions/runs/48931500297) and [Gazette Desk](https://github.com/leenusdarnal/sikkim-gazette-research-desk/actions/runs/48931506775). This is evidence for those two tasks, not a universal agent ranking; Claude was excluded from that implementation trial.
- [x] Complete a dated public-source review of the reference catalogue for reachability, ownership, licensing, maintenance signals, security/privacy caveats and pricing; see [REFERENCE-SOURCES.md](REFERENCE-SOURCES.md#7-dated-reference-catalogue-review-12-december-2026) and [PR #7](https://github.com/leenusdarnal/ForgeKit/pull/7). Recheck at least quarterly and before production adoption.
- [x] Confirm the active [Protect main branch ruleset](https://github.com/leenusdarnal/ForgeKit/rules/29303294) targets `refs/heads/main`, prevents deletion and non-fast-forward updates, and requires pull requests.
- [x] Verify the exact required check and enforcement: `Validate repository structure, skills and tests` from GitHub Actions (integration ID `15368`) is required by the active ruleset. The intentionally failing [test PR #9](https://github.com/leenusdarnal/ForgeKit/pull/9) was closed unmerged after its required CI failed and GitHub reported merge blocking; see [CI run #48850256630](https://github.com/leenusdarnal/ForgeKit/actions/runs/48850256630) and the completed [governance issue #2](https://github.com/leenusdarnal/ForgeKit/issues/2). The ruleset currently requires no approving review (`required_approving_review_count: 0`), and does not require the branch to be up to date (`strict_required_status_checks_policy: false`); these are explicit policy settings, not unverified assumptions.
- [x] Add a voluntary, page-specific documentation feedback intake and an evidence-based triage process; see [FEEDBACK-TRIAGE.md](FEEDBACK-TRIAGE.md). This establishes an intake and review method, but does not claim that real reader feedback has already been collected.
- [ ] Collect feedback and update the guide without turning examples into mandatory standards. **Deferred:** no independent reader feedback or adoption sessions are being claimed at this time.

## Quality principle

Do not mark a roadmap item complete because a document exists. Mark it complete only when its stated outcome has been reviewed and verified.

## Committed execution plan

This section is the operational sequence for closing the remaining roadmap work. The checkboxes below track delivery; they are not a forecast or a claim that an agent run has happened. Keep evidence links beside completed items and update this plan in the same pull request as material roadmap changes.

### Phase 1 — Prepare the five-skill test suite

**Outcome:** repeatable, isolated fixtures and prompts are ready before any agent is evaluated.

- [x] Create an isolated fixture branch with versioned synthetic task inputs for all five skills; see [the five-skill task pack](../tests/fixtures/skill-revalidation/README.md).
- [x] Add reviewer-only acceptance points and an evidence checklist in [RUN-CONTROLS.md](../tests/fixtures/skill-revalidation/RUN-CONTROLS.md); keep it out of the agent-provided input set.
- [x] Define the five-skill run matrix and task prompts in the versioned [task pack](../tests/fixtures/skill-revalidation/README.md).
- [x] Define safe reset instructions, read-only/offline permissions, 15-minute task limits and evidence capture in the [task pack](../tests/fixtures/skill-revalidation/README.md) and [run controls](../tests/fixtures/skill-revalidation/RUN-CONTROLS.md).
- [x] Review all five prompts and their supplied inputs against [the revalidation protocol](CROSS-AGENT-SKILL-REVALIDATION.md) and the task-specific reviewer criteria.

**Exit criteria:** another reviewer can reset the fixture, issue the same prompt and evaluate outputs without needing undocumented hints. No production repository or live system is used as a test target. The task pack is synthetic and offline; reviewer criteria are separated from the agent-provided files.

### Phase 2 — Execute agent-specific trials

**Outcome:** observed results exist for each feasible agent/skill combination.

**Status: deferred.** Do not start a scored run until the controlled execution can be carried out with the required evidence capture and review capacity.

- [ ] Run the five tasks with ChatGPT using the recorded configuration and available tools.
- [ ] Run the same five tasks with GitHub Copilot using its actual supported host/runtime.
- [ ] Record discovery, read, native-loaded, invoked and applied states separately for every run.
- [ ] Record unavailable native loaders and tool permissions as environment limitations; do not substitute a manual read and label it native loading.
- [ ] Preserve prompts, repository SHA, outputs, tool evidence and exact validation results in per-run records.

**Current scope:** ChatGPT and GitHub Copilot only (10 agent/skill combinations). Claude is deferred until its environment and availability permit a controlled run; it is outside the current completion denominator.

**Exit criteria:** every attempted run in the current two-agent scope has a complete record; unavailable or unattempted combinations are explicitly identified. No result is inferred from historical reports or from another agent's run.

### Phase 3 — Independently review results and remediate

**Outcome:** trial results are scored against the same evidence-based criteria and confirmed defects are corrected.

**Status: deferred by owner request.** The reviewer worksheet is prepared; no independent scores or completion claims are made until a reviewer is available.

- [ ] Have a reviewer who did not perform the agent run score workflow fidelity, evidence quality, safeguards, output completeness, verification honesty and portability.
- [ ] Verify the seeded correctness defect is detected and the style-only non-defect is not promoted to a finding without evidence.
- [ ] Report critical safeguard failures separately; do not hide them in an average score or create a universal agent ranking.
- [ ] Triage skill defects, fixture defects, host/runtime limitations and reviewer disagreements separately.
- [ ] Fix confirmed canonical skill defects and rerun every affected task/agent combination.
- [ ] Record unresolved findings and residual risks with an owner and next action.

**Exit criteria:** each published score has reviewer evidence; each confirmed skill defect has a linked fix and rerun, or is explicitly left open with rationale.

### Phase 4 — Publish compatibility and evidence updates

**Outcome:** the public guide accurately reflects observed agent behavior and its limitations.

- [ ] Publish per-agent/per-skill run records or reproducible evidence references, including model/host versions and dates.
- [ ] Update [AI Agent Compatibility](AI-AGENT-COMPATIBILITY.md) with verified conventions and environment-specific limitations only.
- [ ] Update [Skill Usage and Quality](SKILL-USAGE-AND-QUALITY.md) where trials demonstrate a real portability or workflow issue.
- [ ] Update the revalidation protocol only when the trial reveals a reproducibility gap.
- [ ] Link the evidence summary here and distinguish tested, unavailable, untested and failed combinations.

**Exit criteria:** every compatibility claim is traceable to a dated run; no general claim exceeds the tested configurations.

### Phase 5 — Final repository and documentation QA

**Outcome:** the resulting documentation and site changes are internally consistent and pass the required checks.

**Status: complete — verified on 14 December 2026.** The exact post-merge commit `520813b6a5f932cc09d74fcb4faa12129a4d33d7db7abb1d58ec4b3ccea5c111` passed both required push workflows:

- [x] Run `python -m unittest discover -s tests -v` — 46 tests passed in [ForgeKit CI run #49199802926](https://github.com/leenusdarnal/ForgeKit/actions/runs/49199802926).
- [x] Run `python scripts/validate_repository.py` — 144 local Markdown/HTML links, all required files, skills, references and workflow controls validated in [ForgeKit CI run #49199802926](https://github.com/leenusdarnal/ForgeKit/actions/runs/49199802926).
- [x] Run the documentation-site unit tests and Svelte/TypeScript checks — 35 tests passed across 6 files; `svelte-check` reported 0 errors and 0 warnings in [ForgeKit site CI run #49199802917](https://github.com/leenusdarnal/ForgeKit/actions/runs/49199802917).
- [x] Run the production site build — GitHub Pages base-path build succeeded in [ForgeKit site CI run #49199802917](https://github.com/leenusdarnal/ForgeKit/actions/runs/49199802917).
- [x] Run Playwright browser, keyboard and accessibility tests — all 22 Chromium tests passed, including axe checks, mobile navigation, reduced-motion behavior, keyboard search, route focus, skip-link focus and single-main-landmark coverage in [ForgeKit site CI run #49199802917](https://github.com/leenusdarnal/ForgeKit/actions/runs/49199802917).
- [x] Review changed Markdown links, headings, catalogue parity, navigation and mobile presentation — the repository validator checked 144 local links and heading anchors; site unit tests verify every public Markdown source is catalogued exactly once, route uniqueness and generated discovery documents; browser tests cover mobile navigation, collection filters, article TOC and responsive overflow.
- [x] Inspect the complete pull-request diff and all required GitHub Actions checks; fix root causes rather than weakening gates — PR [#43](https://github.com/leenusdarnal/ForgeKit/pull/43) was reviewed and both required workflows passed on its exact head before merge.
- [x] Merge only after required checks pass and the final diff is reviewed — PR [#43](https://github.com/leenusdarnal/ForgeKit/pull/43) merged as `520813b6a5f932cc09d74fcb4faa12129a4d33d7db7abb1d58ec4b3ccea5c111`.

**Exit criteria:** met. All required checks completed successfully on the proposed head and the post-merge commit; the final diff was reviewed. No deployment was triggered.

### Phase 6 — Feedback and ongoing maintenance

**Outcome:** ForgeKit evolves from real evidence and is revalidated as agent products and source material change.

**Status: feedback collection and developer adoption pilot deferred.** The voluntary intake and triage process remain available; no participant sessions or independent feedback are claimed.

- [ ] Collect actual reader feedback through the documented voluntary intake process.
- [ ] Triage feedback using [the evidence-based process](FEEDBACK-TRIAGE.md); distinguish individual preference from a broadly applicable defect.
- [ ] Update guidance only when evidence justifies the change and preserve the rationale.
- [ ] Recheck the reference catalogue at least quarterly and before production adoption.
- [ ] Re-run affected skill/agent combinations after material changes to skill contracts, agent loaders, host permissions or fixtures.
- [ ] Review roadmap status and evidence links after each completed workstream.

**Exit criteria:** feedback decisions and periodic reviews have dated records; revalidation is triggered by material changes rather than assumed to remain valid indefinitely.

### Execution order and dependencies

Phases 1–5 are sequential: do not begin scored agent trials before fixtures and answer keys are ready; do not publish compatibility conclusions before independent review; do not close the validation workstream until evidence and QA are complete. Phase 6 is ongoing and can run alongside the other phases once intake and triage are available.

The current target is 10 combinations (five skills × ChatGPT and GitHub Copilot). Claude is deferred and excluded from this scope and denominator; it may be added later through a separately recorded roadmap change. If an agent or native loader cannot be accessed, record the limitation and report the actual coverage denominator. Do not describe the current suite as complete or claim 10/10 until all 10 runs have been performed and independently reviewed.

### Current execution pointer

**Current execution pointer:** continue with independent documentation-site and repository quality improvements that do not depend on agent trials, independent reviewers or external participants. Phases 2–4 and the feedback-collection portion of Phase 6 are deferred; their checkboxes remain open. The reviewer worksheet and existing reports are preserved for resumption. Claude remains deferred and excluded from the current denominator.


### Independent documentation-site improvements — 14 December 2026

- [x] Add practical, reusable system-context, sequence and decision-flow SVG examples to the published interface-design guide. The examples are illustrative, include descriptive alternatives, and explain how to adapt assumptions and exception paths. Local Markdown images are resolved only from `site/static/` and respect the configured Pages base path.
- [x] Expand browser coverage for the diagram article and the home, collection and article page templates at 320, 360, 390, 768, 1024 and 1440 CSS pixels. Verify image loading, meaningful accessible names, page overflow and serious/critical axe findings.
- [x] Add Markdown renderer unit coverage for local asset resolution, rejection of local paths outside the published static directory, and escaped alternative text.
- [x] Verify the proposed changes in [PR #48](https://github.com/leenusdarnal/ForgeKit/pull/48). On exact head `c38353494404d44263afbe8d826fa2141102a73d97c3541a28473bcd0ac5084d`, [ForgeKit CI](https://github.com/leenusdarnal/ForgeKit/actions/runs/49229669103) passed 46 repository tests and validated 148 local Markdown/HTML links, 5 skills, 5 AGENTS.md references, 15 pinned workflow actions and 44 required files. [Site CI](https://github.com/leenusdarnal/ForgeKit/actions/runs/49229669107) passed 38 unit tests, Svelte/TypeScript checks with 0 errors and 0 warnings, the GitHub Pages production build, and all 26 Chromium browser/accessibility tests.
- [x] Merge PR #48 after review. Merged on 14 December 2026 as commit `422d663edff67fc1dbfeecc239a847f5f8227c8f531a49297c6974d83afa2dea`. Both PR checks passed before merge; post-merge repository CI passed. Post-merge site CI was running when the follow-up accessibility matrix was started. No production deployment was triggered.
- [x] Close the overlapping PR #47 as superseded by PR #48, avoiding duplicate responsive test suites and a README conflict.
- [x] Extend serious/critical axe scans and main-content viewport-bound assertions across all six viewport widths on the home, collection and representative article templates. [PR #49](https://github.com/leenusdarnal/ForgeKit/pull/49) passed both required checks on exact head `9635562a07a1636393fdfda3fb9fbdc6bbb0d3321d88fde5fc44fc481dae8d6c`: [ForgeKit CI](https://github.com/leenusdarnal/ForgeKit/actions/runs/49231084737) and [site CI](https://github.com/leenusdarnal/ForgeKit/actions/runs/49231084748). The site run passed unit tests, Svelte/TypeScript checks, the GitHub Pages build, and all browser, keyboard, responsive-layout and serious/critical axe checks across the 18 route/viewport combinations. PR #49 was squash-merged as `1cfbd21dd3676886b5bc89e08edd07c61ba7ed19d56e3c6c09740964674b63eb`; no production deployment was triggered.

### SEO metadata and CI reliability — 14 December 2026

- [x] Add canonical, Open Graph and Twitter summary metadata to the home, Get started, collection and article routes. Verify exact GitHub Pages base-path URLs in browser tests; see [PR #54](https://github.com/leenusdarnal/ForgeKit/pull/54), merged as `4a923ca131d1dc4ae32d66f9533b0d8c8ea56963ae3d96baf4ead02924b4c412`.
- [x] Cache Playwright browser binaries in Site CI using the OS and lockfile hash, with the SHA-pinned `actions/cache@v6.1.0` action on Node.js 24. Keep browser installation and the full browser suite enabled. PR [#60](https://github.com/leenusdarnal/ForgeKit/pull/60) replaced the deprecated Node 20 action; both post-merge workflows passed: [Site CI](https://github.com/leenusdarnal/ForgeKit/actions/runs/49255146804) and [ForgeKit CI](https://github.com/leenusdarnal/ForgeKit/actions/runs/49255146767).
- [x] Extend the browser regression suite to verify route-specific canonical and social metadata on representative article pages, not only landing pages. [PR #55](https://github.com/leenusdarnal/ForgeKit/pull/55) merged as `6356dcd3b6ef184b0d30e527ab2a9d8e89c68ab738d8cb6bd54247ac85592f22`; both pull-request checks and both post-merge workflows passed, including the article metadata browser regression. No production deployment was triggered.

### Visual UI audit and mobile code readability — 14 December 2026

- [x] Complete a read-only visual audit of the published site across 47 routes at 1440×900, 390×844 and 320×844. The audit produced 141 route/viewport captures and additional captures for footer, search, dark mode, reduced motion and code blocks. No document-level horizontal overflow was found in those 141 combinations; navigation, focus, search, title wrapping and theme/motion behavior were also checked. Evidence and findings are recorded in [the visual UI audit](evidence/2026-12-14/UI-AUDIT-2026-12-14.md).
- [x] Reconcile the duplicate-H1 finding on 40 published detail routes against source. The live Pages artifact still showed duplicate visible headings, while current source already omits the first Markdown H1 in `site/src/lib/server/markdown.ts` and covers it in `site/src/lib/server/markdown.test.ts`. This is recorded as a published-artifact/source mismatch pending owner-authorized manual publication, not as an unimplemented source fix.
- [x] Clarify the homepage “Read the UI guide” link to “Read the interface design guide” and add an accessible-name/destination browser regression. [PR #57](https://github.com/leenusdarnal/ForgeKit/pull/57) merged as `e418c4385de4166007a8e104aa9d9e7ffdb3119ee83dff25f5e9519c6fb0c690`; both PR checks passed before merge.
- [x] Add an accessible Wrap/Scroll control for long code samples while preserving horizontal scrolling as the default and keeping copied source unchanged. Add a 320px Playwright regression covering toggle state, no horizontal code overflow while wrapped, control bounds/hit area and unchanged source text. [PR #58](https://github.com/leenusdarnal/ForgeKit/pull/58) merged as `ffbb8c846f1a3de1299f8baca96d4766f6b568f7613b85539bb82e55487423a8`; both PR checks passed before merge.
- [x] Add article reading progress and an accessible Back to top control to long-form pages. Progress updates through a requestAnimationFrame-throttled scroll/resize handler; the control appears after meaningful scrolling, has a 44px hit area and honors `prefers-reduced-motion`. Browser coverage verifies progress updates/completion, keyboard activation, mobile hit area and that controls stay off the homepage and collection routes. [PR #61](https://github.com/leenusdarnal/ForgeKit/pull/61) includes 38 unit tests, 35 Chromium browser tests and Svelte/TypeScript validation with 0 errors and 0 warnings.

### Responsive article navigation and table reading — 14 December 2026

- [x] Constrain long desktop article contents lists to the available viewport height, keep the next-step card visible on short screens, and keep the active heading link visible as readers move through long articles.
- [x] Bound expanded mobile contents lists so they scroll independently rather than pushing the article down by several screens.
- [x] Recalculate reading progress when the article's dimensions change, including reader font-size changes, using a ResizeObserver with cleanup.
- [x] Render Markdown tables in named, keyboard-focusable horizontal scroll regions. The wrapper is added after HTML sanitization, and renderer tests verify raw source HTML cannot inject its role, focus or ARIA attributes.
- [x] Add Playwright coverage for 600px desktop TOC behavior, mobile TOC scrolling, active-heading tracking, typography-driven progress updates, and keyboard horizontal table scrolling at 320px.
- [x] Verify the implementation on PR [#62](https://github.com/leenusdarnal/ForgeKit/pull/62), exact tested code head `46fe8c73dfc454c1e1f86ccc0f235babb7e1e6d43ae69b66ce81f2ae435c87ce`: [Site CI](https://github.com/leenusdarnal/ForgeKit/actions/runs/49261492944) passed 40 unit tests, Svelte/TypeScript with 0 errors and 0 warnings, production build and all 38 Chromium tests; [ForgeKit CI](https://github.com/leenusdarnal/ForgeKit/actions/runs/49261492826) passed repository validation. The documentation-inclusive final PR head `310acd34763f5e71ccb97e29e6d6a03fc38f16d5ef6822f3769d4f5be7703ac4` also passed [Site CI](https://github.com/leenusdarnal/ForgeKit/actions/runs/49262262229) and [ForgeKit CI](https://github.com/leenusdarnal/ForgeKit/actions/runs/49262262242). No Pages deployment was triggered.

- [ ] Recheck the duplicate-H1 routes on the published site after the owner-authorized manual GitHub Pages publication. The deploy workflow is manual (`workflow_dispatch`); no deployment was triggered during this work.

**Scope note:** Visual review is not a substitute for manual screen-reader testing or independent user research. Re-run the visual audit after material layout or theme changes.


### Print output, favicon and deployed-site verification — 16 December 2026

- [x] Add a print-specific documentation stylesheet: remove site chrome and interactive controls, retain article headings, use high-contrast paper styling, wrap code, and allow wide tables to use printable width. Add browser regressions for print media, article headings, code and tables. PR [#85](https://github.com/leenusdarnal/ForgeKit/pull/85) merged as `8345cd881b579254790b5ba24598aa9f231ead3b369d028b66b0741967ab9b18`. Final Site CI [run #49690682659](https://github.com/leenusdarnal/ForgeKit/actions/runs/49690682659) and ForgeKit CI [run #49690682684](https://github.com/leenusdarnal/ForgeKit/actions/runs/49690682684) both passed on the final PR head; post-merge Site deployment [run #49691146216](https://github.com/leenusdarnal/ForgeKit/actions/runs/49691146216) succeeded.
- [x] Fix the missing root favicon request with a base-path-aware SVG asset. PR [#84](https://github.com/leenusdarnal/ForgeKit/pull/84) merged as part of the main-branch baseline. A live check on 16 December confirmed the representative Quality gates article exposes one page H1 and resolves the favicon under /ForgeKit/favicon.svg.
- [x] Re-run and inspect the scheduled Lighthouse baseline after the favicon change. [Run #49419594500](https://github.com/leenusdarnal/ForgeKit/actions/runs/49419594500) scored 100 in all five reported categories on both mobile and desktop; no browser-console errors were recorded. Mobile TBT was 0ms, CLS 0 and FCP/LCP 1.0s; desktop TBT was 0ms, CLS 0 and FCP/LCP 0.3s. Detailed evidence is recorded in [the visual UI audit](evidence/2026-12-14/UI-AUDIT-2026-12-14.md).
- [x] Complete a full deployed-route recheck of all 49 published detail routes after PR [#88](https://github.com/leenusdarnal/ForgeKit/pull/88). The sitemap crawl completed 56/56 pages; all 49 detail routes returned HTTP 200 and exposed exactly one H1 (49/49 pass, zero exceptions). Both corrected reports were independently checked live: [Copilot revalidation](https://leenusdarnal.github.io/ForgeKit/about/copilot-skill-revalidation/) and [ChatGPT revalidation](https://leenusdarnal.github.io/ForgeKit/about/chatgpt-skill-revalidation/) each returned HTTP 200 with one H1. Crawl ID: `01a27d2b-62ca-75be-b273-67881e945230` (16 December 2026).


### Owner-assisted mobile reader verification — 16 December 2026

- [x] Manually verify article TOC navigation to a selected section and the floating Back to top control; both behaved as expected.
- [x] Confirm the larger reader text preference applies to article content.
- [x] Confirm light/dark appearance follows the Android system theme and remains correct after refresh.
- [x] Confirm Android Back dismisses the keyboard first, then the modal, without closing the underlying article.
- [x] Record the test scope and limitations in [the visual UI audit](evidence/2026-12-14/UI-AUDIT-2026-12-14.md#owner-assisted-mobile-reader-verification-16-december-2026).

These are owner-assisted manual checks on the tested mobile Android browser, not a cross-device compatibility claim or a substitute for screen-reader and independent reader testing.


### BuildLadder and Ratchet review — 16 December 2026

- [x] Review the BuildLadder skills directory as a discovery-only source; record its categories, publisher links, metadata limitations and safe-import policy in [the reference catalogue](REFERENCE-SOURCES.md#9-owner-requested-resource-review-16-december-2026).
- [x] Review Ratchet's documented linting, fixture, CI and hook capabilities against ForgeKit's existing validator and five-skill quality contract; record its security limits and non-adoption decision pending a controlled trial in [the reference catalogue](REFERENCE-SOURCES.md#ratchet-candidate-optional-rule-linter-and-hook-utility).
- [x] Run Ratchet v0.3.0 read-only lint in a disposable GitHub-hosted checkout; verify the release digest and build attestation, capture the JSON report, and compare the result with ForgeKit's validator. No hooks or writes were performed.
- [x] Decide against retaining a persistent optional CI workflow: 31 W102 warnings comprised 30 Ratchet-classified prose/judgment claims and one possible enforceable claim; zero stale references and zero errors. Record the measured result and limitations in the [reference catalogue](REFERENCE-SOURCES.md#ratchet-read-only-pilot-result-16-december-2026).

**Decision:** BuildLadder is a discovery aid, not a trusted skill source. Ratchet is a candidate complementary linter, not a replacement validator, sandbox, or current ForgeKit dependency. No third-party skills were imported.


### Independent repository and documentation audit — 16 December 2026

**Source:** owner-supplied *ForgeKit Audit and Improvement Plan* and *ForgeKit Extended Source List* (16 December 2026). These are static/local-build findings, not a penetration test or live-site certification. Their verification limitations remain in force; the uploaded source documents are retained with this conversation.

#### Phase A — Immediate maintenance and standards alignment

- [x] Add npm Dependabot version updates for `/site`, retaining the existing GitHub Actions updates; use a seven-day version-update cooldown and grouped development dependencies. Security updates are not delayed by the cooldown.
- [x] Remove the redundant top-level Vite `base` override and retain SvelteKit `paths.base` as the single base-path configuration.
- [x] Add `license: MIT` and string-valued `metadata.author` / `metadata.version` fields to all five canonical skills.
- [x] Extend the repository's dependency-free frontmatter validator and unit tests to enforce the skill metadata contract without weakening existing validation.
- [x] Add a designed 1200×630 social-preview PNG, shared Open Graph/Twitter image metadata and a route-matrix browser regression that verifies image dimensions, response type, alt text and large-image cards across the homepage, Get started, collection and article routes.

#### Phase B — Documentation structure, portability and discovery

See the [evidence archive index](evidence/README.md) for dated audit and cross-agent records.

- [x] Move dated UI audit, implementation-status and cross-agent/revalidation records into `docs/evidence/`; update the repository validator, published content catalogue and primary links. The former three-line compatibility stubs were subsequently removed in the 19 December 2026 cleanup after the primary links and archive index were updated. The original evidence remains preserved at its dated archive paths; external bookmarks to the retired stub paths may no longer resolve.
- [x] Split the large reference catalogue into a short index and focused standards, security, agent, MCP and design reference pages. All 75 resource-level assessments are reproduced verbatim in their topic category; the complete original catalogue and dated review notes are preserved in the evidence archive.
- [x] Add a dated per-agent instruction/skill-path table after checking current official documentation for Codex, GitHub Copilot, Claude Code and OpenAI API skill mounting. Add byte-identical `.agents/skills/` and `.github/skills/` mirrors for Codex/Copilot, enforced by the repository validator. Claude trials remain deferred; no runtime compatibility is claimed.
- [x] Change `llms.txt` catalogue labels to the actual human-readable article titles.
- [x] Add sitemap `lastmod` only for content records with explicit, source-controlled `updatedAt` dates; omit it for unchanged or undated pages. Evaluate Markdown alternates and structured data separately; do not claim discovery benefits without evidence.
- [ ] Add explicit Lighthouse budgets only after reviewing repeat-run variance and the current baseline. The two-run comparison in [the 16 December evidence note](evidence/2026-12-16/LIGHTHOUSE-REPEAT-RUN-REVIEW.md) shows mobile performance scores of 92 and 100 and TBT of 340 ms and 0 ms; two observations are insufficient to set thresholds. Keep Lighthouse informational, collect further weekly samples and define budgets only from a larger stable distribution.
- [x] Confirm the Node policy against the actual CI runtime: site CI uses Node 26 and `site/package.json` declares `>=26.0.0`. The audit's successful Node 22 local checks do not establish support for Node 22 across the full browser suite; retain Node 26 unless a complete compatibility matrix justifies a change.

#### Phase C — Adoption and release maturity

- [x] Add a human-readable changelog and document a pre-1.0 version/tagging policy in [CHANGELOG.md](../CHANGELOG.md) and [RELEASE-POLICY.md](RELEASE-POLICY.md). The first formal release remains pending final PR review, merge, release-readiness checks and an explicit release decision. Consider `CITATION.cff` only if citation becomes a real project use case.
- [x] Publish and link the privacy-safe developer adoption pilot protocol, including a standardized bounded task, consent safeguards, observation criteria and exit criteria; see [DEVELOPER-ADOPTION-PILOT.md](DEVELOPER-ADOPTION-PILOT.md) and [PR #97](https://github.com/leenusdarnal/ForgeKit/pull/97). This completes pilot preparation only; no participant sessions are claimed.
- [ ] Run the developer adoption pilot with 3–5 independent developers and record actual feedback through the existing triage process; tracked in [issue #21](https://github.com/leenusdarnal/ForgeKit/issues/21). No adoption or reader-feedback evidence is claimed until sessions occur.
- [ ] Revisit Claude skill revalidation when a controlled environment and independent review capacity are available; it remains deferred and outside the current two-agent denominator.
- [x] Review and improve repository discoverability metadata: the GitHub description identifies ForgeKit as a language-agnostic, guide-first engineering toolkit for AI coding agents, and the repository topics cover agent skills, AI coding, developer tools, documentation, security and software engineering. No vendor affiliation is implied; revisit the description and topics as the product scope evolves.

#### Findings intentionally not treated as defects

- The search index size measured in the supplied audit (487 KB raw / about 148 KB gzipped) is acceptable for current usage; monitor growth rather than trimming useful content prematurely.
- The reported lazy search-index loading is expected behavior, not an indexing failure.
- The supplied audit did not run Playwright or Lighthouse in its sandbox and inspected only the homepage live. Existing CI/browser and deployment evidence must remain separately attributed; do not merge the audit's unrun checks into completed QA claims.


### Optional OMGSkills discovery integration — 16 December 2026

- [x] Review OMGSkills' public catalogue, documented read-only MCP, CLI and private My Skills boundary; record its capabilities, limitations and safe-import policy in [the integration guide](OMGSKILLS-INTEGRATION.md) and [agent references](references/AGENTS.md#omgskills-optional-skill-discovery).
- [ ] If a concrete use case emerges, prototype a read-only discovery/report adapter with fixture-based tests. Do not install or execute skills, add a required dependency, or import third-party content as part of the discovery prototype.
- [ ] Evaluate candidate skills individually through provenance, license, security, quality and duplication review before any separately approved import.

**Decision:** OMGSkills is an optional external discovery source only. ForgeKit's canonical skills remain authoritative. No third-party skill or MCP/CLI dependency is adopted by this documentation change.


### Lighthouse repeat-run review — 16 December 2026

- [x] Retrieve and compare both retained Lighthouse workflow artifacts from 14 December 2026, including the mobile and desktop JSON reports; preserve run IDs, exact scores and key performance metrics in [the repeat-run evidence note](evidence/2026-12-16/LIGHTHOUSE-REPEAT-RUN-REVIEW.md).
- [x] Confirm that the two samples show material mobile performance variance (92 versus 100) and mobile TBT variance (340 ms versus 0 ms), while accessibility and SEO remained 100 in both runs.
- [ ] Collect additional weekly observations before defining explicit performance budgets or adding score-based CI gates. Two samples are not a statistically reliable threshold-setting basis.

**Decision:** no Lighthouse score gate or arbitrary budget is added. Keep the scheduled workflow informational and review a larger sample before setting thresholds.

### Documentation reconciliation and manual publishing control — 16 December 2026

- [x] Reconcile the current repository documentation against the merged workflow configuration, README, contribution guidance, release policy, canonical skills, mirrors, templates and retained evidence.
- [x] Correct the GitHub Pages guide so it describes the actual manual-only `workflow_dispatch` trigger; remove obsolete automatic-push publishing instructions.
- [x] Verify that all five canonical skills match their `.agents/skills/` and `.github/skills/` mirrors byte-for-byte by identical Git blob SHA.
- [x] Preserve dated audits, UI captures, source reviews and cross-agent reports as historical evidence; do not rewrite them as current observations.
- [x] Record the reconciliation scope, findings, deployment history and verification limits in [the dated reconciliation record](evidence/2026-12-16/DOCUMENTATION-RECONCILIATION.md).

**Deployment-control evidence:** PR [#99](https://github.com/leenusdarnal/ForgeKit/pull/99) merged at `6958eadcb1b194a07e09dd4419a53b12b5e5c207559449c12a2490a1976d1c33` and unexpectedly triggered Pages run [#33](https://github.com/leenusdarnal/ForgeKit/actions/runs/49835823890), which completed successfully. PR [#100](https://github.com/leenusdarnal/ForgeKit/pull/100) removed the push trigger and merged at `0293d64f765746940c92fa97408dea3612c4a5802b281274c11c66a57bcadc3d`. Both required PR checks passed; the merge commit passed ForgeKit CI [run #49837844703](https://github.com/leenusdarnal/ForgeKit/actions/runs/49837844703). No Pages push-triggered run was present for the PR #100 merge commit.

**Remaining open work is unchanged:** the five-skill scored trials and independent review, independent developer adoption sessions, reader-feedback collection, additional Lighthouse observations, and the first formal release remain deferred or pending. This documentation reconciliation does not close those workstreams or authorize a release/publication.



### Reference catalogue expansion — 19 December 2026

- [x] Review the 14 animation and motion repositories from the owner-shared discovery post; distinguish animation libraries, specialist graphics/video tools, React components and Agent Skills. Preserve release, maintenance, licence and compatibility caveats in [the animation reference](references/ANIMATION.md) and [dated evidence](evidence/2026-12-19/ANIMATION-REPOSITORY-REVIEW.md).
- [x] Review the owner-shared AI design skill and resource links. Separate installable Agent Skills from React component libraries and hosted MCP services; record licensing, pricing, privacy, benchmark and refund-policy limitations in [the design references](references/DESIGN.md), [AI design skill evidence](evidence/2026-12-19/UI-DESIGN-SKILLS-REVIEW.md) and [design-resource evidence](evidence/2026-12-19/DESIGN-RESOURCES-REVIEW.md).
- [x] Add the dated reviews to the documentation-site content catalogue, reference index and changelog. No external package, skill, hook, MCP service or paid asset was installed, purchased or approved.
- [x] Merge [PR #102](https://github.com/leenusdarnal/ForgeKit/pull/102) after exact-head verification. ForgeKit CI and Site CI both passed on PR head `55d3651108ad84fb3f05d08ca269ed7d0cc18199693c5129ad37881c93ed1c78`; Site CI included unit tests, Svelte/TypeScript, production build and all Playwright browser, keyboard and accessibility checks. Squash merge: `8403cebf8ec9ca714b40b9f6088efdbc84466b06bc2f10b719bdb5c00388f345`.

**Decision:** these additions are discovery and evaluation guidance only. They do not change ForgeKit's guide-first scope, approve third-party dependencies or skills, authorize a release, or trigger GitHub Pages publication.


### AI learning and agent-skill resource review — 19 December 2026

- [x] Classify the five supplied learning/discovery resources separately from executable Agent Skills and record their appropriate ForgeKit use in the [dated audit](evidence/2026-12-19/AI-LEARNING-AND-AGENT-SKILLS-AUDIT.md).
- [x] Preserve and classify the complete owner-supplied 50-entry repository list, including its canonical owner/repository URLs, original descriptions and category groupings, in the dated source/audit evidence. Keep only the subset that contributes to ForgeKit's guide-first engineering purpose in the active catalogue; document vendor specificity, upstream count claims, security/linting candidates, portability dimensions and non-adoption safeguards.
- [x] Revalidate exact owner/repository paths in the original 50-entry shortlist using owner-scoped GitHub search and primary repository files. The 19 December snapshot confirmed 43 exact pages and 7 unresolved paths; the 20 December canonical-path reconciliation corrected two, leaving **45/50 confirmed or corrected and five unresolved**. Related projects and nested paths remain separate from the owner's URLs. See [the revalidation report](evidence/2026-12-19/GITHUB-REPOSITORY-PATH-REVALIDATION.md).
- [x] Complete source identity, relevance and evidence mapping for all 50 numbered repositories. Every source row now has a specific review/path-evidence pointer in the decision register; current path status is 45 confirmed/corrected and five unresolved. This is not complete code/security/runtime certification.
- [x] Complete a read-only source-level assessment of Razin, NVIDIA SkillSpector, SkillClash, agents-md-kit and the security-skill collection; record versions, licences, dependency/runtime footprints, data-egress behavior, implementation limitations and adoption boundaries in [the candidate review](evidence/2026-12-19/SECURITY-SCANNER-AND-SKILL-LINTER-CANDIDATE-REVIEW.md).
- [ ] Run the version-pinned synthetic-fixture benchmark for Razin and SkillClash, with SkillSpector as the broader static-analysis comparator only under no-egress settings; separately assess agents-md-kit false positives against ForgeKit documents. Record verified artifact hashes, coverage, false positives/negatives, egress and resource usage. Do not add a CI gate until results are independently reviewed.

**Decision:** documentation-only discovery review. Existing deferrals for scored agent trials, developer adoption sessions and Claude remain unchanged.


### Complete AI & Product Engineering resource collection — 19 December 2026

- [x] Preserve the uploaded 494-line, 400+-link owner collection in dated audit evidence and curate its active references against the Product Charter. The active `docs/REFERENCE-SOURCES.md` now retains 146 of the original 596 unique URLs; 450 were removed from the active list with row-level reasons in the two pruning manifests. The duplicate uploaded source copy was removed after approval; original link audits and evidence remain under `docs/evidence/2026-12-19/`.
- [x] Correct the companion audit to use the actual numbered repositories and distinguish vendor-specific resources, discovery indexes, learning portals and executable skills.
- [x] Normalize the active catalogue and prune links that do not materially support ForgeKit. Preserve row-level reasons for all 407 current-source rows and 190 historical URLs; see the [pruning report](evidence/2026-12-19/RESOURCE-CATALOGUE-PRUNING.md).
- [ ] Complete deeper technical verification only for selected adoption candidates: pin immutable versions; verify current maintenance and individual licences; inspect complete skill content, dependencies, scripts, permissions, privacy/data flow and target-host behavior. Source-level evidence mapping for all 50 is complete, but these deeper checks are a separate gate. See [batch 1](evidence/2026-12-19/RESOURCE-TECHNICAL-VERIFICATION-BATCH-01.md), [batch 2](evidence/2026-12-19/RESOURCE-TECHNICAL-VERIFICATION-BATCH-02.md), [batch 3](evidence/2026-12-20/RESOURCE-TECHNICAL-VERIFICATION-BATCH-03.md), [batch 4](evidence/2026-12-20/RESOURCE-TECHNICAL-VERIFICATION-BATCH-04.md), [batch 5](evidence/2026-12-20/RESOURCE-TECHNICAL-VERIFICATION-BATCH-05.md), [batch 7](evidence/2026-12-20/RESOURCE-TECHNICAL-VERIFICATION-BATCH-07.md), [batch 9](evidence/2026-12-20/RESOURCE-TECHNICAL-VERIFICATION-BATCH-09.md), the [skill-directory review](evidence/2026-12-20/SKILL-DISCOVERY-DIRECTORY-REVIEW.md) and the [scanner/linter candidate review](evidence/2026-12-19/SECURITY-SCANNER-AND-SKILL-LINTER-CANDIDATE-REVIEW.md). Controlled fixture-based trials remain pending.
- [x] Complete the read-only source-level review of Razin 1.6.0, NVIDIA SkillSpector 2.14.0, SkillClash 0.1.0 (repository manifest), agents-md-kit 1.0.1 and the security-skill collection; record licensing, runtime, data-egress and adoption limitations in the dated evidence report.
- [ ] Run the controlled synthetic-fixture benchmark and independent false-positive review before recommending any optional integration. No skills, packages or MCP servers are approved or installed by this documentation PR.

**Scope:** source preservation, relevance curation and documentation only. The current active catalogue is a 149-URL shortlist, not a blanket endorsement, compatibility certification or adoption list. The 146-URL figure above is the historical 19 December accessibility snapshot; see the current reconciliation addendum below. The full 596-URL inventory and all 450 active-catalogue exclusion decisions remain in dated audit evidence.


### Complete resource link audit — 19 December 2026

- [x] Inventory all 407 owner-supplied resource rows and deduplicate to 406 unique URLs; retain the duplicated Excalidraw row in the source inventory.
- [x] Run source-constrained page extraction against all 406 unique URLs and preserve one evidence row per source entry, including source line and exact URL.
- [x] Cross-review the exact 50-repository shortlist for path existence, vendor/runtime constraints, licence signals and unsupported count claims; keep unresolved paths unresolved rather than substituting similarly named projects.
- [x] Document high-risk asset rights (Iconify collections, DiceBear styles, fonts, stock media, sound effects, textures and brand/logo sources) and distinguish site/API terms from individual asset licences.
- [x] Classify the original collection as a discovery inventory; retain the no-import/no-execution/no-deployment boundary.
- [x] Relevance-curate the active catalogue from 596 to 146 unique URLs, removing 441 low-relevance URLs and nine inaccessible URLs while retaining reasoned row-level decisions and the original link audit evidence.
- [x] Manually recheck all nine unclear page fetches and the Forge Icons not-found response. Record official sunsets (Dora, Specify), moved destinations (APCA), live/current evidence (Cosmos, WebPageTest, Park UI, Patterns.dev), surviving repository/package/listing evidence (Mono Icons, Automator) and the still-unconfirmed Forge Icons deployment in [the manual revalidation report](evidence/2026-12-19/UNCLEAR-URL-MANUAL-REVALIDATION.md) and source-aligned CSV. Preserve uncertainty where direct operational status could not be confirmed.
- [x] Complete a source-level technical due-diligence pass for nine selected agent-workflow and skill-validation references, covering repository identity, release/version signals, licence metadata, maintenance, tests/workflows, and security-policy presence. See [selected resource technical review](evidence/2026-12-19/SELECTED-RESOURCE-TECHNICAL-REVIEW.md) and the [deeper scanner/linter review](evidence/2026-12-19/SECURITY-SCANNER-AND-SKILL-LINTER-CANDIDATE-REVIEW.md). This is not a code audit, local execution, accuracy benchmark or adoption approval.
- [ ] Run the isolated, no-network synthetic-fixture comparison of Razin and SkillSpector after the SkillSpector test failures and data-egress controls are resolved; separately pilot Ratchet in report-only mode. Record pinned artifacts, false positives/negatives, coverage, bypasses and independent review before any gate or adoption.
- [x] Revisit the 10 paths that were unresolved in the first-pass review and verify the former owner-profile-only lead; the current canonical snapshot is 45/50 confirmed or corrected and five exact supplied paths unresolved. See `GITHUB-REPOSITORY-PATH-REVALIDATION.md`.

Evidence: `docs/evidence/2026-12-19/COMPLETE-RESOURCE-LINK-AUDIT.md`, `RESOURCE-LINK-AUDIT.csv`, `UNCLEAR-URL-MANUAL-REVALIDATION.md` and `GITHUB-REPOSITORY-PATH-REVALIDATION.md`. No third-party skills or dependencies were installed or executed.


### Independent deep research of 339 non-GitHub links — 19 December 2026

- [x] Complete an independent 339-URL deep-research pass and join every result to its exact source URL and original source line.
- [x] Preserve all 339 non-GitHub URL findings in `RESOURCE-LINK-DEEP-RESEARCH.csv`, retaining the repeated Excalidraw source row while maintaining 339 unique URL findings.
- [x] Classify the research without overlap: 38 high-priority findings, 191 licence/asset-rights flags, 40 paid/hosted-service flags, 31 misclassification/misdescription findings and 39 status/redirect anomalies.
- [x] Add lifecycle findings for acquired, renamed, retired, winding-down and redirected products; distinguish unrelated destinations from uncertain network failures.
- [x] Record the boundary that deep research is not legal clearance, security certification, or runtime verification; recheck changing terms before adoption.

Evidence: `docs/evidence/2026-12-19/COMPLETE-RESOURCE-LINK-AUDIT.md` and `docs/evidence/2026-12-19/RESOURCE-LINK-DEEP-RESEARCH.csv`.


### Canonical resource assessment and adoption boundaries — 19 December 2026

- [x] Consolidate 597 current and historical source rows into 594 canonical URL/alias records; preserve all row IDs and original URL variants.
- [x] Assign every unique source a relevance rating and Adopt / Adapt / Monitor / Reject decision.
- [x] Map all 146 active sources to a ForgeKit workflow, contribution and engineering improvement.
- [x] Keep 146 publicly accessible canonical sources active and 448 rejected sources evidence-only with rationale.
- [x] Consolidate Excalidraw, Repomix and Promptfoo duplicate/alias entries.
- [x] Correct the retained Google Labs DESIGN.md and Vercel Web Interface Guidelines GitHub repository paths.
- [x] Update the evaluation template with licence, security/privacy, maintenance and compatibility gates.
- [x] Add regression tests for coverage, canonical uniqueness, active-catalogue parity and adoption boundaries.

**Boundary:** relevance classification and curation are complete; blanket technical approval is not. No third-party package, skill, Action, MCP server, account, runtime or hosted service is approved for executable integration. Such adoption remains blocked until all applicable gates are verified and an isolated pilot is independently reviewed.

Evidence: [assessment report](evidence/2026-12-19/RESOURCE-SOURCE-ASSESSMENT.md), [decision register](evidence/2026-12-19/RESOURCE-SOURCE-ASSESSMENT.csv), [active catalogue](REFERENCE-SOURCES.md).


### Strict resource accessibility and documentation reconciliation — 19 December 2026

- [x] Recheck all 155 candidate catalogue URLs with unauthenticated HTTP GET and redirect following.
- [x] Remove all nine URLs that returned HTTP 401, HTTP 403 or repeatable network errors from the active catalogue; preserve their source identity and audit history as evidence-only.
- [x] Reconcile the active catalogue, 594-record source register, current and legacy pruning manifests, evidence index, roadmap, changelog and tests to **146 active 2xx URLs** and **448 evidence-only/rejected records**.
- [x] Tighten the repeatable link-audit script to audit exactly the active 146 URLs; add regression coverage that active entries must be publicly reachable 2xx links.

Evidence: [resource documentation reconciliation](evidence/2026-12-19/RESOURCE-DOCUMENTATION-RECONCILIATION.md), [live link audit](evidence/2026-12-19/RESOURCE-LINK-AUDIT.md), [active catalogue](REFERENCE-SOURCES.md).


### Current resource-catalogue reconciliation — 20 December 2026

- [x] Reconcile the active catalogue, source decision register and evidence index after the latest resource-review merges. The current snapshot is **149 active canonical URLs**, **596 unique canonical source records**, **599 source-row occurrences**, and **447 evidence-only/rejected records**. The 146-active/448-evidence-only figures in the 19 December access-gate report are retained as a dated historical snapshot, not current totals.
- [x] Record the Onlook visual implementation/review workflow and Repomix context-bundle quality gate as optional, reference-only improvements; keep MarkItDown evidence-only. See [the starred-repository review](evidence/2026-12-20/ONLOOK-AND-STARRED-REPOSITORY-REVIEW.md) and [the source decision register](evidence/2026-12-19/RESOURCE-SOURCE-ASSESSMENT.md).
- [x] Merge [PR #120](https://github.com/leenusdarnal/ForgeKit/pull/120), the seventh technical verification batch, after exact-head checks passed. Its three required workflows passed; eight exact repositories were inspected and two exact paths remain unresolved 404s.
- [x] Reconcile source identity, relevance and evidence coverage for all 50 original GitHub shortlist entries. Every row now has a specific source-review/path-revalidation pointer in the decision register; 45/50 supplied paths are confirmed or corrected and five remain unresolved. See the [50-repository path and evidence reconciliation](evidence/2026-12-19/GITHUB-REPOSITORY-PATH-REVALIDATION.md).
- [ ] Complete deeper technical verification for sources considered for adoption: inspect complete skill contents, individual licences, scripts, dependencies, permissions, network/data egress, maintenance and target-host behavior. Source-level evidence mapping is not a runtime/security certification.
- [ ] Run controlled synthetic-fixture benchmarks for the scanner/linter candidates and independently review false positives/negatives. This remains a separate pre-adoption gate; no executable integration is approved.

**Current boundary:** catalogue counts and original-50 source evidence coverage are reconciled; deeper per-skill/security/runtime validation and controlled candidate benchmarks remain incomplete. Issues #21 and #22 and the other owner-deferred adoption/agent trials remain deferred.


### Skill discovery-directory follow-up — 20 December 2026

- [x] Complete a current source-level review of the three discovery-directory repositories in the original 50-entry list that were not covered by the prior focused repository batches: [Agentic Awesome Skills](evidence/2026-12-20/SKILL-DISCOVERY-DIRECTORY-REVIEW.md#1-agentic-awesome-skills-aas), [VoltAgent's Agent Skills directory](evidence/2026-12-20/SKILL-DISCOVERY-DIRECTORY-REVIEW.md#2-voltagent-awesome-agent-skills) and [Heilcheng's Agent Skill Index](evidence/2026-12-20/SKILL-DISCOVERY-DIRECTORY-REVIEW.md#3-heilcheng-agent-skill-index).
- [x] Record current commit/release signals, repository-level licence scope, third-party skill licence boundaries, contribution/curation practices and AAS Core's plan-preview/privacy limitations.
- [x] Keep all three at Low (1/5), Reject/evidence-only. No active URL, package, skill, MCP server, Action or hosted service is added.
- [x] Complete the exact-source evidence matrix for the original 50 entries in the source decision register. Do not infer adoption approval from source review or path reachability; per-skill licensing, security/data-flow inspection and runtime/host compatibility remain separate evidence states.

**Historical boundary:** at the time of this three-directory follow-up, the original 50-entry coverage map was still being reconciled. The later 20 December coverage update maps all 50 entries; this report still does not authorize a skill-discovery integration.


### Seven further original-shortlist repository reviews — 20 December 2026

- [x] Complete focused source-level reviews for seven further accessible exact repository paths: Jakub Krehel, Jeff Allan, Leonxlnx/Taste Skill, Mastepanoski, Matt Pocock, PeterHdd and Rsoffer. Record commit/release/maintenance signals, licence metadata, selected skill instructions, toolchain and operational boundaries.
- [x] Adapt two distinct ideas into ForgeKit-owned guidance without importing third-party skills: an evidence-backed route × viewport × state matrix in [Design System and Interface Quality Guide](DESIGN-SYSTEM-GUIDE.md), and optional domain-glossary practice in the [Project Starter Guide](PROJECT-STARTER-GUIDE.md) and [AI Agent Guide](AI-AGENT-GUIDE.md).
- [x] Update the source decision register: Jakub Krehel and Matt Pocock are Monitor (selected documentation patterns adapted only); Mastepanoski and Rsoffer are also Monitor; Jeff Allan, Taste Skill and PeterHdd remain Reject. All seven remain evidence-only; the active catalogue stays at 149 URLs.
- [x] Preserve the five exact unresolved paths as evidence-only and keep related parent/nested sources separate until an owner-confirmed correction is available. Per-skill licence/security review and host/runtime compatibility remain distinct evidence states.

Evidence: [technical verification batch 9](evidence/2026-12-20/RESOURCE-TECHNICAL-VERIFICATION-BATCH-09.md) and the [596-source decision register](evidence/2026-12-19/RESOURCE-SOURCE-ASSESSMENT.csv).

**Boundary:** this batch adapts two workflow patterns only. It does not approve third-party skill installation, execution, or integration.


### Current scanner candidate reassessment and independent fixtures — 20 December 2026

- [x] Reassess Razin 1.6.0 and SkillClash 0.1.0 against current repository source, package metadata, release records and key implementation paths. Record the Razin release/source metadata discrepancy and artifact hashes, and the SkillClash composite-Action input-injection surface, ignored `fail-on` input, token-budget defect and unverified npm distribution in the [current scanner candidate reassessment](evidence/2026-12-20/SCANNER-CANDIDATE-REASSESSMENT.md).
- [x] Add a ten-case synthetic, offline static-analysis fixture corpus with a manifest, benign negative controls, false-positive traps and separate helper/MCP examples in [scanner benchmark fixtures](../tests/fixtures/scanner-benchmark/README.md).
- [x] Recheck canonical PyPI JSON and per-file provenance endpoints. Razin 1.6.0 has wheel and sdist records with SHA-256 digests and PyPI Publish attestations; the attested Trusted Publisher workflow, source commit and successful GitHub Actions run were cross-checked. The Rekor v1 outer/global and nested/shard-specific index distinction was checked against Sigstore's client guidance; it is expected, not a bundle defect. The PyPI project-page README/release display is stale and must not override canonical JSON. SkillSpector 2.14.0's wheel and sdist have no PyPI provenance attestations. See the [scanner candidate reassessment](evidence/2026-12-20/SCANNER-CANDIDATE-REASSESSMENT.md).
- [ ] Retrieve the exact Razin 1.6.0 wheel and sdist bytes and recompute their SHA-256 digests; the available binary-fetch surfaces did not return raw bytes and the local download attempt could not resolve the package host. Do not mark PyPI's published digests as locally verified.
- [ ] Verify both Sigstore envelope signatures, Fulcio certificate chains, Rekor inclusion proofs and signed checkpoints with a trusted verifier and current TUF root. No verifier was preinstalled, and none was installed for this task.
- [x] Cross-check SkillSpector 2.14.0's alternate source/build/release/publish chain. The signed v2.14.0 source commit, peer-approved PR #1410, lockfile-controlled build, GitHub Release digests and successful Trusted Publishing run were checked. The GitHub Actions distribution artifact was downloaded and its wheel/sdist SHA-256 values independently recomputed; both match PyPI's canonical file hashes. The initial PR-close publish-index job failed, but the subsequent workflow_dispatch run #49613865309 verified the exact release assets and successfully published both files. PyPI's per-file Integrity endpoints still return 404, so no PyPI Sigstore attestation is claimed. See the [scanner candidate reassessment](evidence/2026-12-20/SCANNER-CANDIDATE-REASSESSMENT.md).
- [ ] Obtain direct PyPI artifact bytes or per-file attestations if needed to close the remaining PyPI-specific evidence gap; the downloaded and hashed bytes in this review came from the GitHub Actions release artifact.
- [ ] Run the candidate comparison only after the existing source/security and data-egress gates are satisfied and you explicitly approve execution in a disposable read-only no-network environment. Independent adjudication remains mandatory; no scanner is approved as a CI gate.

**Current decision:** Razin 1.6.0 is eligible for exact-byte and Sigstore verification but is not approved for installation or execution. SkillSpector 2.14.0's distribution chain is corroborated through its signed source commit, locked release build, independently hash-checked GitHub Actions artifact and successful Trusted Publishing run, but the PyPI per-file provenance endpoints return 404; it remains a restricted secondary comparator, not an approved dependency or execution target. SkillClash's composite Action remains rejected and its CLI is evidence-only. No candidate was installed or executed in this ForgeKit review, no active dependency changed, and issues #21 and #22 remain deferred.


### Design and UI-skill deep review — 20 December 2026

- [x] Deep-review selected current source files from Emil Kowalski's skills, Vercel Web Interface Guidelines and Impeccable. Record MIT/Apache licences, current source SHAs, installer and hook behavior, optional network/data flows, the Vercel zoom-rule contradiction and Impeccable's conditional `DESIGN.md` upload. See [design and UI-skill source deep review](evidence/2026-12-20/DESIGN-AND-UI-SKILL-DEEP-REVIEW.md).
- [x] Adapt useful concepts in ForgeKit-owned language: evidence-basis labels and untrusted-source handling in the Research and Documentation skill; dominant surface-intent framing and clearer UI evidence records in the Design System Guide.
- [x] Keep the sources as references only. Do not run Vercel's global installer or import Impeccable's CLI, native engine, hooks, account service or generated provider copies. No active dependency or catalogue count changed.

**Boundary:** selected source review only, not a complete audit of every upstream skill or a runtime compatibility test. No third-party code was installed or executed. Issues #21 and #22 remain deferred.


### Anthropic skills source deep review — 20 December 2026

- [x] Inspect selected current files from `anthropics/skills` at pinned commit `c82f95bc9d46711013adb11f692bcd915f559ce0`: skill creator, frontend design, MCP builder, webapp testing, PDF and doc co-authoring.
- [x] Record licence scope: 18/19 skill directories contain Apache-2.0 licence files; doc-coauthoring has no per-skill licence and the repository has no root licence. No copying/redistribution approval for doc-coauthoring.
- [x] Identify execution and data boundaries: Claude CLI subprocesses and project command-file writes in the evaluator; arbitrary stdio commands/remote URLs/headers in MCP helper; Anthropic API use in MCP evaluation; `shell=True` in the webapp test server helper; no upstream scripts were run.
- [x] Retain reference-only disposition and adapt evaluation, design and verification methods in ForgeKit-owned guidance. Do not add upstream scripts, skills, packages, MCP servers or accounts.

See [Anthropic skills repository deep review](evidence/2026-12-20/ANTHROPIC-SKILLS-DEEP-REVIEW.md). This is selected source inspection, not a full 566-entry tree, dependency or runtime audit. Issues #21 and #22 remain deferred.


### SkillSpector deep source review — 20 December 2026

- [x] Inspect NVIDIA SkillSpector at pinned commit `c41a67a6e4a1832d0af964e4880f3f930863f602`: package metadata, trust model, CLI, input handling, SSRF tests, static/taint analysis, optional LLM/OSV data flows, dependency-content worker, Dockerfile and CI.
- [x] Record positive controls: scanned skill code is not executed; bounded input and SSRF checks; optional locked npm artifact analysis verifies SHA-512 and uses a Linux seccomp worker with resource limits; unsupported surfaces remain explicit gaps.
- [x] Record material limits: LLM analysis sends eligible file contents; OSV sends dependency coordinates even with `--no-llm`; the Docker build does not consume tracked `uv.lock`; published artifact provenance was not independently verified.
- [x] Retain as an isolated benchmark candidate only. Next step requires a pinned, provenance-verified distribution and explicit approval for a disposable read-only/no-network run against the ten synthetic fixtures. Do not add it as a ForgeKit runtime dependency or security gate yet.

See [NVIDIA SkillSpector deep source review](evidence/2026-12-20/SKILLSPECTOR-DEEP-SOURCE-REVIEW.md). No install, execution or benchmark was performed. Issues #21 and #22 remain deferred.


### Addy Osmani Agent Skills source deep review — 20 December 2026

- [x] Inspect Addy Osmani Agent Skills at pinned commit `6d9652ef3c1d10676d2bd61284e66c86cd3c6b41`: 26 skills, MIT licence, plugin manifests, CI validators, eval runner, selected TDD/spec/planning/review/security skills and optional shell hooks.
- [x] Record adaptable skill-quality methods: positive and hard-negative triggers, behavior fixtures, deterministic rank/collision/coverage checks, optional model-based grading, test-first reproduction, incremental slices, mutation testing and trust-boundary review.
- [x] Record execution risks: Tier-3 runner invokes Claude with Bash/WebFetch/WebSearch and auto-accepted edits; simplify-ignore mutates files in place; SDD cache's URL-text SSRF check has a documented DNS-rebinding gap.
- [x] Retain as a reference-only source. Keep ForgeKit's five-skill core; assess TDD and vertical-slice coverage before any new skill is added. Do not import upstream pack or hooks.

See [Addy Osmani Agent Skills deep review](evidence/2026-12-20/ADDY-OSMANI-AGENT-SKILLS-DEEP-REVIEW.md). No install or execution. Issues #21 and #22 remain deferred.


### Repomix deep technical verification — 20 December 2026

- [x] Review Repomix at pinned main commit `bff06827107ebbb55cff2c61e1089bab670cbce2`: package identity/licence/runtime metadata, MCP tool registration, workspace path and symlink confinement, configuration loading, file-processor execution gates, remote repository trust, security regression tests, CI matrix, CodeQL and npm publishing workflow.
- [x] Record the positive controls and residual risks: sandbox mode is application-level path confinement, not an OS sandbox; non-sandbox MCP has broader host access; JavaScript/TypeScript configs execute on load; processors execute external commands when enabled; secret scanning is heuristic; remote packing is networked and unavailable in sandbox mode.
- [x] Update the canonical source decision row and evidence index. Keep Repomix Adapt/Medium (3/5), reference-only; adapt a tool-neutral context-bundle scope, exclusion, provenance, token-budget and human-review gate.
- [ ] Before any actual tool pilot, verify the exact npm tarball and registry provenance, review the full dependency graph, and test in a disposable non-sensitive workspace. No package, CLI, MCP server, Docker image or script was installed or executed.

Evidence: [Repomix deep technical review](evidence/2026-12-20/REPOMIX-DEEP-TECHNICAL-REVIEW.md). This is a pinned source review, not a complete dependency audit, runtime test, OS sandbox certification or registry-attestation verification. Issues #21 and #22 remain deferred.


### ast-grep structural-rule source review — 20 December 2026

- [x] Review ast-grep at pinned main commit `29361a498faac4ed3399209656d3772f38501548`: Rust/npm package metadata, Cargo.lock presence, CLI scan/configuration, YAML rules, SARIF/JSON output, custom-language trust policy, rewrite behavior, security policy, CI and release workflows.
- [x] Record the main trust boundary: native custom-language libraries execute with user permissions; default policy ignores them; explicit trust is interactive but remembered by config path rather than config contents. Rewrites are mutation-capable and must remain diff-first.
- [x] Update the source decision register and evidence index. Retain Monitor / High relevance (4/5), reference-only; no install, execution or CI gate.
- [x] Compare the proposed frontmatter, Markdown-link and GitHub Actions checks against ForgeKit's current validator. All three are YAML/Markdown rather than programming-language AST targets; ast-grep is not a fit and no pilot is justified. Record the no-adoption decision and reopen only for a concrete source-code invariant that existing tests/linters cannot express.
- [x] Close the ast-grep fit assessment with a no-adoption decision; no tool pilot is justified for the current YAML/Markdown validation needs. Reopen only if a concrete source-code invariant cannot be expressed by existing tests/linters; any future proposal must first verify exact npm/Cargo artifacts, platform binaries, lifecycle scripts, dependencies, licences, advisories and provenance.

Evidence: [ast-grep technical source review](evidence/2026-12-20/AST-GREP-TECHNICAL-REVIEW.md). This is a source review only, not a complete dependency/artifact audit or runtime test. Issues #21 and #22 remain deferred.


### Goose agent runtime source review — 20 December 2026

- [x] Review Goose at pinned commit `d7dcf763dfddd8e2fe123320fcee593c555406e6`: identity/licence/release metadata, Rust/oi-kit architecture, permission configuration and persistence, confirmation state, shell process launch, MCP stdio/HTTP paths, optional adversary inspection, egress logging, message-content telemetry opt-in, security guidance and CI.
- [x] Record the important trust-boundary distinction: the adversary inspector is optional and fails open on errors; the egress inspector logs detected destinations and returns Allow; shell/MCP process launch and optional Docker execution do not establish universal OS isolation. Goose's own SECURITY.md recommends VM/container isolation and human confirmation for consequential actions.
- [x] Adapt the distinction into the Security and Software Supply-Chain Guide: tool-level permissions and inspection are defense-in-depth, not OS isolation; enforce process, filesystem, credential and network boundaries outside the agent.
- [x] Retain Goose as Monitor / reference-only. No CLI, binary, package, extension, MCP server, provider, installer or script was installed or executed. No dependency or CI gate added.

Evidence: [Goose agent runtime technical review](evidence/2026-12-20/GOOSE-AGENT-RUNTIME-TECHNICAL-REVIEW.md). This is selected pinned-source inspection, not a complete dependency/artifact-provenance audit, privacy audit, runtime test or security certification.


### E2B runtime and execution-sandbox review — 20 December 2026

- [x] Review E2B Runtime at pinned main commit `7e86344ae76c1a9a07c7bb9b7ac3cca6cd9b627b`: repository identity/licence and commit verification state, architecture, Firecracker/network namespace/firewall source, all-protocol deny-egress test, API network and secret handlers, Embed Compose deployment guide and usage-report script.
- [x] Review E2B SDK metadata and latest observed release `e2b@2.68.0`; record the SDK main signature and release immutability/provenance limitations separately from the unsigned runtime head.
- [x] Record critical operational and privacy conditions: SDK internet egress is on by default unless disabled/restricted; Embed binds twelve host ports and warns that its port 5008 control API is unauthenticated; the daily usage report is enabled by default and can be disabled; pause/snapshot state persists; raw credentials in a guest remain accessible to guest code.
- [x] Adapt technology-neutral per-task sandbox, network, ingress authorization, secret broker, lifecycle and telemetry practices into the Security and Software Supply-Chain Guide. Keep E2B Monitor/reference-only; no SDK, runtime, service, image, Terraform, Kubernetes, script or account installed, executed or connected.

Evidence: [E2B Runtime technical security review](evidence/2026-12-20/E2B-RUNTIME-TECHNICAL-SECURITY-REVIEW.md). Selected-source inspection only; no full dependency/SBOM audit, artifact provenance verification, host deployment, penetration test or security certification. Any test against E2B service requires prior written consent. Issues #21 and #22 remain deferred.


### Spec-driven development comparative source review — 20 December 2026

- [x] Review GitHub Spec Kit at pinned commit ef49c03881f773da55019f50bc41156a6334ec43 and OpenSpec at pinned commit b63cc4fb9a9c57b3685d2189113107eefca8ffcb; verify repository identity, GitHub commit-signature metadata, root MIT licences, security policies, package metadata, templates, workflow and CI documentation.
- [x] Compare both methods against ForgeKit's existing SDD skill. Identify specific additions: prioritized independently testable journeys, measurable success criteria, explicit specification/plan review gates, non-linear updates and file-based specification deltas reviewed with code.
- [x] Add an optional change-record pattern to all three mirrored copies of ForgeKit's existing SDD skill. Keep small changes lightweight and do not add an upstream CLI, extension, package or community catalogue dependency.
- [x] Update the two existing source-register records and curated reference descriptions. Preserve the 597-record catalogue; do not duplicate source rows.
- [x] Record upstream limitations: Spec Kit's sample tasks mark tests optional unless explicitly requested; OpenSpec's team conventions are not CLI-enforced; OpenSpec telemetry is enabled by default with documented opt-out; package provenance and runtime compatibility were not verified.

Evidence: [Spec-driven development comparative source review](evidence/2026-12-20/SPEC-DRIVEN-DEVELOPMENT-COMPARATIVE-REVIEW.md). Selected pinned-source inspection only; no package installation, build, runtime test, full dependency audit or artifact provenance verification. Issues #21 and #22 remain deferred.


### Agent interoperability and protocol-boundary review — 20 December 2026

- [x] Review AGENTS.md, the official Agent Skills specification and repository, MCP 2026-07-28 security guidance/SEP-2640, and A2A 1.0.1 at pinned source commits.
- [x] Distinguish repository instructions, reusable skill content, MCP tool/resource access and A2A remote-agent task delegation; document when each layer is appropriate.
- [x] Adapt MCP local stdio trust boundaries and A2A authentication/in-task authorization requirements into ForgeKit's security and integration guidance.
- [x] Add stable Agent Skills compatibility metadata support (1–500 characters) to ForgeKit's local validator with positive, empty and over-limit regression tests. Keep experimental allowed-tools unsupported.
- [x] Update existing source assessments and add A2A as an active reference; update the catalogue to 598 unique records, 601 source rows and 151 active URLs.
- [x] Keep all upstream CLIs, SDKs, servers and reference validators uninstalled and unexecuted. No host compatibility claim or protocol runtime test is made.

Evidence: [Agent interoperability and protocol-boundary review](evidence/2026-12-20/AGENT-INTEROPERABILITY-AND-PROTOCOL-BOUNDARY-REVIEW.md). Issues #21 and #22 remain deferred.




### Deeper verification methods comparative review — 20 December 2026

- [x] Review Hypothesis at pinned source commit 446ed4f00e18c003aeb0883e8d507e3bf7bfaedc, current Pact Docs, and StrykerJS at pinned commit 1e0289ad6735bfdcc353e1ab4e89077b178eec0d; verify licences, maintenance and implementation limits.
- [x] Compare property-based generation/shrinking/replay, consumer-provider contract generation/verification, and mutation testing states/score limitations.
- [x] Add optional, risk-based guidance to ForgeKit Quality Gates; do not prescribe a language-specific framework, broker or universal score threshold.
- [x] Update the two new source records and existing Stryker assessments; catalogue now contains 600 unique records, 603 input rows and 153 active URLs.
- [x] Keep Hypothesis, Pact, Stryker and all related services/packages reference-only; no package, broker or runtime test performed.

Evidence: [Deeper verification methods comparative review](evidence/2026-12-20/DEEPER-VERIFICATION-METHODS-COMPARATIVE-REVIEW.md). Issues #21 and #22 remain deferred.
