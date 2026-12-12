# ForgeKit SvelteKit Documentation Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an intuitive, distinctive, searchable SvelteKit documentation website for ForgeKit while keeping the repository's existing Markdown as the canonical content.

**Architecture:** Add an isolated `site/` SvelteKit application that reads a curated, explicit catalogue of Markdown files from the repository at build time, sanitizes and prerenders every known page, and emits a local search index. The UI uses task-first navigation, a guided project-journey motif, keyboard-accessible search and copy actions, and a responsive reading layout; it remains a static presentation layer, not a new ForgeKit application scaffold.

**Tech Stack:** SvelteKit 3.5.2, Svelte 5, TypeScript, Vite, Tailwind CSS 4.3.5 with `@tailwindcss/vite` 4.3.5, `@sveltejs/adapter-static` 4.0.1, Node.js 26 LTS, npm lockfile, Marked, sanitize-html, Vitest, Playwright and axe-core. Recheck peer compatibility and pin the exact package graph in `site/package-lock.json`.

**Spec:** `docs/superpowers/specs/2026-12-12-sveltekit-docs-site-design.md`

## Global Constraints

- Keep the SvelteKit app isolated under `site/`; do not add SvelteKit dependencies or a framework default to the repository root.
- Keep existing Markdown in `docs/`, `skills/`, `templates/` and `examples/` as the only canonical documentation content.
- Preserve ForgeKit's language-, framework-, provider- and agent-neutral core guidance.
- Use an explicit content catalogue; never expose arbitrary filesystem paths or load unlisted files.
- Sanitize rendered Markdown and reject unsafe HTML attributes and URL schemes before using Svelte `{@html}`.
- Prerender all known pages; keep SSR enabled, use `trailingSlash: 'always'`, configure `paths.base` from `BASE_PATH`, and generate the GitHub Pages `404.html` fallback.
- Keep search local; it must not call an external search service or transmit user queries.
- Keep the site free of accounts, database, CMS, telemetry, analytics, ratings and user progress tracking.
- Use Node.js 26 LTS and `npm ci` with the committed lockfile.
- Use Tailwind CSS v4 through `@tailwindcss/vite`; keep theme configuration CSS-first with `@theme` in `site/src/app.css`.
- Use Svelte-native transitions and CSS for motion; do not add a separate animation framework. Every motion-heavy interaction must respect the user's reduced-motion preference.
- Pin every external GitHub Action to a full 40-character commit SHA.
- Preserve the exact required CI job name: `Validate repository structure, skills and tests`.
- Allow `pages: write` and `id-token: write` only in the dedicated `deploy` job in `.github/workflows/pages.yml`; all other workflow permissions remain `read` or `none`.
- Keep Pages deployment manually triggered and do not claim the production site is live until repository Pages settings are configured and deployment succeeds.

## Review Focus

1. A catalogue path containing traversal segments or resolving through a symlink outside the repository must be rejected; test traversal and symlink escape.
2. Markdown containing script tags, event-handler attributes, or `javascript:` / `data:` links must render without executable content; test hostile raw HTML and links.
3. Duplicate, empty or Unicode headings must produce stable unique anchors and a matching table of contents; test duplicate and non-ASCII headings.
4. A missing source file or invalid route must fail the build or return a real not-found page, never silently show another article; test both.
5. The `/ForgeKit/` base path and keyboard interactions must remain correct; test generated links/search fetches and command-palette focus/escape behavior under the project base path.

---

### Task 1: Extend the workflow permission validator for GitHub Pages

**Files:**
- Modify: `scripts/validate_repository.py`
- Test: `tests/test_validate_repository.py`

**Interfaces:**
- Keep `validate_workflow_security(root: Path = ROOT) -> None` as the public validation entry point.
- Add a small private helper that identifies only the `permissions` block nested under `jobs.deploy` in the exact file `.github/workflows/pages.yml`.
- That one block may contain exactly `pages: write` and `id-token: write`; no other write permission or location is allowed.

- [ ] **Step 1: Add failing tests** named `test_accepts_exact_pages_deploy_permissions`, `test_rejects_pages_write_outside_deploy_job`, `test_rejects_pages_permissions_in_other_workflow`, `test_rejects_other_write_scope_in_pages_deploy_job`, and `test_rejects_duplicate_pages_permission_in_deploy_job`. Use temporary workflow fixtures with top-level `contents: read`.
- [ ] **Step 2: Run the focused tests** with `python -m unittest discover -s tests -p test_validate_repository.py -v`. Expected: the exact deploy case fails under the current validator; the prohibited cases remain rejected.
- [ ] **Step 3: Implement the narrow exception** in `validate_workflow_security`. Determine the job context from the constrained indentation already used by ForgeKit workflows; do not add a general YAML parser or relax checks for any other workflow/job.
- [ ] **Step 4: Run the focused tests and full Python suite** with `python -m unittest discover -s tests -p test_validate_repository.py -v` and `python -m unittest discover -s tests -v`. Expected: all pass.
- [ ] **Step 5: Commit** as `test: scope GitHub Pages permissions to deploy job`.

### Task 2: Create the isolated SvelteKit workspace

**Files:**
- Create: `site/package.json`
- Create: `site/package-lock.json`
- Create: `site/vite.config.ts`
- Create: `site/tsconfig.json`
- Create: `site/src/app.html`
- Create: `site/src/app.css`
- Create: `site/src/routes/+layout.ts`
- Create: `site/src/routes/+layout.svelte`
- Create: `site/src/routes/+page.svelte` (minimal accessible placeholder, replaced in Task 5)
- Create: `site/static/.nojekyll`
- Create: `site/README.md`
- Modify: `.gitignore`

**Interfaces:**
- npm scripts: `dev`, `build`, `preview`, `check`, `test`, and `test:e2e`.
- SvelteKit 3 configuration is passed through `sveltekit({...})` in `site/vite.config.ts`; no `svelte.config.js` is created. The `paths.base` value reads `BASE_PATH` for build/preview and is empty for development. The `test` script runs Vitest; CI/focused runs pass `--run` to avoid watch mode.
- Static adapter uses `fallback: '404.html'`; `site/src/routes/+layout.ts` exports `prerender = true` and `trailingSlash = 'always'`.

- [ ] **Step 1: Create the minimum workspace and lockfile** with SvelteKit 3.5.2, Svelte 5, TypeScript, Vite, adapter-static 4.0.1, Marked, sanitize-html, Vitest, Playwright and axe-core. Pin exact compatible package versions in the generated lockfile; do not use floating versions in the committed manifest.
- [ ] **Step 2: Add the static adapter and base-path configuration** in `site/vite.config.ts` through the SvelteKit 3 `sveltekit({ adapter, paths })` plugin options. Keep SSR enabled. Add a minimal route so the first build has a prerendered entry point.
- [ ] **Step 3: Add ignore rules and developer instructions** for `site/node_modules/`, `site/.svelte-kit/`, `site/build/`, Playwright output and local reports. Document clean install and local run commands in `site/README.md`.
- [ ] **Step 4: Verify the empty site workspace** with `cd site && npm ci && npm run check && BASE_PATH=/ForgeKit npm run build`. Expected: clean install, type/Svelte checks pass and adapter-static emits a build directory with the configured base path and `404.html`.
- [ ] **Step 5: Commit** as `build: add isolated SvelteKit static-site workspace`.

### Task 3: Build the safe canonical Markdown content layer

**Files:**
- Create: `site/src/lib/content/catalog.ts`
- Create: `site/src/lib/server/content.ts`
- Create: `site/src/lib/server/markdown.ts`
- Create: `site/src/lib/server/content.test.ts`
- Create: `site/src/lib/server/markdown.test.ts`

**Interfaces:**
- `ContentRecord`: explicit `section`, `slug`, `sourcePath`, `summary`, `related` and optional `journeyStage` fields.
- `Article`: a `ContentRecord` plus `title`, `markdown`, sanitized `html`, `plainText`, `headings` and computed `readingMinutes`.
- `SearchDocument`: `title`, `section`, `href`, `headings: string[]` and full normalized `bodyText`, so matching is not limited to the opening excerpt.
- `RouteEntry`: `{ section: string; slug: string }`; `SectionEntry`: `{ section: string }`. Duplicate route identifiers are rejected.
- `loadArticles(repositoryRoot: string, records = contentCatalog): Promise<Article[]>`.
- `loadArticle(section: string, slug: string, repositoryRoot: string, records = contentCatalog): Promise<Article | null>`.
- `renderMarkdown(markdown: string): RenderedMarkdown`, where `RenderedMarkdown` contains sanitized HTML, plain text and heading records.
- `buildSearchIndex(articles: Article[]): SearchDocument[]`, with title, section, route, heading text and normalized body text.
- `getArticleRouteEntries(records = contentCatalog): RouteEntry[]` and `getSectionRouteEntries(records = contentCatalog): SectionEntry[]`.

- [ ] **Step 1: Write failing catalogue tests** for successful loading of a known document, missing source files, unknown routes, traversal paths and symlink escape. The catalogue must include the five skills and curated entries from `docs/`, `templates/` and `examples/`; exclude build instructions and internal-only implementation artifacts unless explicitly approved for publication.
- [ ] **Step 2: Write failing Markdown tests** proving that headings, code, safe links and lists survive rendering, while script tags, inline event handlers, unsafe URL schemes and unsafe embedded HTML are removed. Test duplicate and Unicode heading IDs.
- [ ] **Step 3: Run the focused tests** with `cd site && npm test -- --run src/lib/server`. Expected: failures identify the missing loader/renderer and unsafe cases.
- [ ] **Step 4: Implement the explicit catalogue and server-only loader**. Resolve every source path against the repository root, verify it remains inside the root after real-path resolution, and read only catalogue entries. Do not accept a request-supplied filesystem path.
- [ ] **Step 5: Implement Markdown rendering** with Marked and sanitize-html. Generate consistent heading anchors, strip executable markup and unsafe protocols, and derive plain text, excerpts and reading-time metadata from the same parsed source.
- [ ] **Step 6: Implement the deterministic local search index** from loaded Articles; do not store duplicate Markdown content in the catalogue.
- [ ] **Step 7: Run focused tests and static checks** with `cd site && npm test -- --run src/lib/server && npm run check`. Expected: all content/security tests pass.
- [ ] **Step 8: Commit** as `feat: add secure Markdown content catalogue`.

### Task 4: Add prerendered content routes and route discovery

**Files:**
- Test: `site/src/lib/server/routes.test.ts`
- Create: `site/src/routes/[section]/+page.server.ts`
- Create: `site/src/routes/[section]/+page.svelte`
- Create: `site/src/routes/[section]/[slug]/+page.server.ts`
- Create: `site/src/routes/[section]/[slug]/+page.svelte`
- Create: `site/src/routes/get-started/+page.svelte`
- Create: `site/src/routes/search-index.json/+server.ts`
- Create: `site/src/routes/+error.svelte`
- Modify: `site/src/routes/+layout.svelte`

**Interfaces:**
- Section route exposes a generated `entries()` list from `getSectionRouteEntries()` and loads its article summaries.
- Article route exposes `entries()` from `getArticleRouteEntries()` for every `{ section, slug }` in the catalogue and returns one Article or a 404.
- `GET /search-index.json` returns the deterministic `SearchDocument[]` generated in Task 3 and is prerendered.
- All internal links use SvelteKit's base-path-aware path helpers.

- [ ] **Step 1: Add route tests** in `routes.test.ts` for stable section and article entries, duplicate routes, and route resolution. Add a browser-level unknown-route assertion in Task 6.
- [ ] **Step 2: Run route tests** with `cd site && npm test -- --run src/lib/server/routes.test.ts`. Expected: fail before route-entry functions exist.
- [ ] **Step 3: Implement section and article loaders** using only Task 3 interfaces and the route-entry functions. A configured catalogue record whose source is missing must fail the build; an unknown URL must show the 404 page.
- [ ] **Step 4: Implement the prerendered search-index endpoint** and a short Get Started path composed of links to existing canonical content, not copied or rewritten guide text.
- [ ] **Step 5: Build with the project base path** using `cd site && BASE_PATH=/ForgeKit npm run build`. Expected: every catalogue page and `search-index.json` is emitted as a static file; the build includes `404.html`; no unprerendered route warning remains.
- [ ] **Step 6: Commit** as `feat: prerender canonical ForgeKit guide routes`.

### Task 5: Implement the intuitive task-first UI and signature interactions

**Files:**
- Modify: `site/src/routes/+page.svelte`
- Create: `site/src/lib/search/search.ts`
- Create: `site/src/lib/search/search.test.ts`
- Modify: `site/src/routes/[section]/+page.svelte`
- Modify: `site/src/routes/[section]/[slug]/+page.svelte`
- Modify: `site/src/routes/+layout.svelte`
- Create or modify: `site/src/app.css`

**Interfaces:**
- `searchDocuments(index: SearchDocument[], query: string, limit = 8): SearchResult[]` is a pure local search function.
- Command palette consumes the local `SearchDocument[]` endpoint, opens on Ctrl/Cmd+K, supports ArrowUp/ArrowDown, Enter and Escape, and restores focus to its trigger after closing.
- The global layout owns the sticky top navigation, animated mobile drawer, reader preference dialog and local search dialog.
- Code enhancement adds accessible copy controls to sanitized rendered `<pre>` blocks; Markdown cannot inject controls or event handlers.
- The article route loader derives previous/next and related entries only from explicit catalogue records. The article view renders its TOC and contextual next-step panel.

- [ ] **Step 1: Write failing search tests** for case-insensitive matching, title/heading/body ranking, empty queries, useful snippets, result limits and no-results behavior.
- [ ] **Step 2: Run search tests** with `cd site && npm test -- --run src/lib/search/search.test.ts`. Expected: fail before the pure search function exists.
- [ ] **Step 3: Implement deterministic client-side search** without a network dependency beyond fetching the site's own prerendered index.
- [ ] **Step 4: Build the home page around “What are you trying to do?”** with three direct paths—start a project, improve an existing project, or work with an AI agent—and a compact **Understand → Plan → Build → Verify → Maintain** journey linked to relevant guides.
- [ ] **Step 5: Implement navigation and article reading flow**: sticky top navigation with clear active state, accessible animated mobile drawer, a skip link, breadcrumbs, reading time, table of contents, previous/next links, curated Next step panel, meaningful document titles and route-change announcement, and a direct **View source on GitHub** link.
- [ ] **Step 6: Implement the command palette** with visible search, Ctrl/Cmd+K shortcut, arrow-key selection, Enter navigation, Escape dismissal, focus containment/restoration and useful title/section/excerpt result rows. On mobile, provide shortcuts to search and reader preferences within the navigation drawer rather than a second full menu.
- [ ] **Step 7: Implement copy actions and reader preferences**. Add accessible code-copy controls and a copy action for canonical Markdown templates. Provide light/dark/system theme, text size, reading width and line spacing, validate persisted values, and keep preferences local to the browser. Avoid SSR hydration mismatch.
- [ ] **Step 8: Apply the visual system**: calm high-contrast developer workspace, clear typography, restrained layered surfaces, generous reading width, polished spacing, responsive breakpoints, visible focus, and reduced-motion behavior. Use task-first cards and a linked project journey on the home page; use searchable/filterable cards with visible result counts and empty states in category pages. Avoid generic dashboards, oversized marketing art and excessive gradients. Use Svelte-native transitions for the mobile drawer and CSS transitions for focus/hover/dialog states; keep motion short, prevent layout shifts, and respect `prefersReducedMotion` from `svelte/motion` and CSS media queries.
- [ ] **Step 9: Run unit and Svelte checks** with `cd site && npm test -- --run && npm run check`. Expected: search tests, component compilation and type checks pass.
- [ ] **Step 10: Commit** as `feat: build task-first ForgeKit documentation UI`.

### Task 6: Verify accessibility, mobile behavior and primary interactions in a browser

**Files:**
- Create: `site/playwright.config.ts`
- Create: `site/tests/e2e/navigation.spec.ts`
- Create: `site/tests/e2e/search.spec.ts`
- Create: `site/tests/e2e/copy-and-theme.spec.ts`
- Create: `site/tests/e2e/accessibility.spec.ts`
- Modify: `site/package.json`

**Interfaces:**
- Playwright runs against the locally built static site using the `/ForgeKit/` base path.
- axe-core checks the home page, one guide article and the command palette when open.

- [ ] **Step 1: Write browser tests** for task-first home links, mobile navigation open/close, collection search and stage filters, command-palette keyboard flow, result navigation, Escape/focus restoration, copy feedback, reader preference persistence, reduced motion, route announcements and base-path URLs.
- [ ] **Step 2: Add axe checks** for the home page, a long article and the open search dialog; assert no serious or critical violations.
- [ ] **Step 3: Run the browser tests** with `cd site && npm run test:e2e`. Expected: test failures expose any missing interactions or accessibility issues.
- [ ] **Step 4: Fix the observed defects** without suppressing axe rules or weakening assertions. Add regression coverage for each corrected issue.
- [ ] **Step 5: Re-run all browser tests** with `cd site && npm run test:e2e`. Expected: all interaction and accessibility checks pass.
- [ ] **Step 6: Commit** as `test: cover docs navigation and accessibility`.

### Task 7: Add CI, manual Pages deployment and maintainer documentation

**Files:**
- Create: `.github/workflows/site-ci.yml`
- Create: `.github/workflows/pages.yml`
- Modify: `scripts/validate_repository.py`
- Modify: `tests/test_validate_repository.py`
- Modify: `README.md`
- Modify: `site/README.md`

**Interfaces:**
- `site-ci.yml` runs on pull requests and pushes to main with top-level `contents: read`, Node 26, `npm ci`, Svelte/type checks, unit tests, browser tests and a production build.
- `pages.yml` is triggered only by `workflow_dispatch`; it builds the static site and deploys from main to the GitHub Pages environment.
- Only `jobs.deploy.permissions` in `pages.yml` may grant `pages: write` and `id-token: write`.
- The repository validator's required-file list includes `site/package.json`, `site/package-lock.json`, `site/README.md`, the site entry route and both new workflows without changing the required CI job name.

- [ ] **Step 1: Add the two workflow fixtures to validator tests** and confirm the existing validator rejects the Pages deploy permissions before the narrow exception.
- [ ] **Step 2: Add `site-ci.yml`** using full SHA-pinned checkout and setup-node actions, Node 26 and reproducible npm install. Run `npm ci`, the complete `npm test -- --run` suite, `npm run check`, `BASE_PATH=/ForgeKit npm run build`, `npx playwright install --with-deps chromium` and `npm run test:e2e`.
- [ ] **Step 3: Add manual `pages.yml` deployment** with a build job and a separate deploy job. Use the official Pages configure/upload/deploy actions pinned to verified full commit SHAs. In the build job, pass `steps.pages.outputs.base_path` from `actions/configure-pages` into `BASE_PATH`; give the workflow top-level `contents: read` and `pages: read`, and put the only write permissions on the `deploy` job. Keep deploy behind a main-branch condition. Do not add push or pull-request deployment triggers.
- [ ] **Step 4: Extend required-file validation and confirm the scoped permissions rule**. Re-run the permission tests from Task 1, including negative cases for top-level writes, wrong workflow, wrong job and extra write scopes.
- [ ] **Step 5: Update the root README** with a clearly labelled documentation-site entry and a link to `site/README.md`. Document that the repository Markdown remains canonical and that publishing requires the owner to configure GitHub Pages and manually run the workflow.
- [ ] **Step 6: Run repository checks** with `python -m unittest discover -s tests -v`, `python scripts/validate_repository.py`, and `cd site && npm ci && npm run check && npm test -- --run && npx playwright install --with-deps chromium && npm run test:e2e && BASE_PATH=/ForgeKit npm run build`. Expected: all local checks pass.
- [ ] **Step 7: Commit** as `ci: validate and manually deploy the documentation site`.

### Task 8: Final branch audit and release handoff

**Files:**
- Review all changed files; modify only defects found during verification.

- [ ] **Step 1: Inspect the complete branch diff** against the branch base. Confirm no canonical Markdown has been duplicated or silently rewritten, no generated build output or dependency directory is committed, and no secrets or telemetry were added.
- [ ] **Step 2: Verify static artifacts**: every catalogue route exists, all internal links use the configured base path, `search-index.json` is present, `404.html` is generated, and unsafe Markdown test fixtures do not appear as executable output.
- [ ] **Step 3: Run final checks**: `python -m unittest discover -s tests -v`, `python scripts/validate_repository.py`, and all site scripts from Task 7. Record full command outcomes.
- [ ] **Step 4: Review GitHub Actions on the exact PR head**. Confirm both the required repository-validation job and site CI completed successfully; do not treat queued, skipped or stale-head runs as passing.
- [ ] **Step 5: Commit any final review fix separately** and re-run the relevant tests before handoff.
- [ ] **Step 6: Open the implementation PR** with a concise summary, test evidence, preview/build artifact information where available, explicit note that Pages has not been published, and any remaining owner-side setup required.

## Implementation References Checked (12 December 2026)

- [Tailwind CSS with SvelteKit](https://tailwindcss.com/docs/installation/framework-guides/sveltekit) — the official v4 setup uses `@tailwindcss/vite`, `tailwindcss()` in `vite.config.ts`, and `@import "tailwindcss"` in `app.css`.
- [Tailwind CSS 4.3.5](https://www.npmjs.com/package/tailwindcss) and [@tailwindcss/vite 4.3.5](https://www.npmjs.com/package/@tailwindcss/vite) — current npm package versions checked 12 December 2026.
- [Svelte reduced-motion transition guidance](https://svelte.dev/docs/svelte/svelte-motion) — use Svelte's `prefersReducedMotion` for transitions driven by the Web Animations API.
- [SvelteKit static site generation and GitHub Pages guidance](https://svelte.dev/docs/kit/adapter-static) — adapter-static prerendering, project-site base paths, directory-style routes and the 404 fallback.
- [SvelteKit prerendering and dynamic route entries](https://svelte.dev/docs/kit/page-options) — explicit `entries()` for known dynamic content routes and prerender behavior.
- [SvelteKit 3.5.2 release](https://github.com/sveltejs/kit/releases) — current stable release checked when preparing this plan.
- [adapter-static 4.0.1 package](https://www.npmjs.com/package/@sveltejs/adapter-static) — current stable 4.x release checked when preparing this plan.
- [Node.js current downloads and release status](https://nodejs.org/en/download/current?view=Schedule) — Node.js 26 is listed as LTS.

Exact package versions and action commit SHAs must be rechecked when implementing and committed in the lockfile/workflows; these links are reference checks, not a substitute for the build and CI evidence.


## Execution Rulings

- **Ruling (SvelteKit 3 configuration):** The original Task 2 file list included `site/svelte.config.js`. Current SvelteKit 3 migration guidance says that file is no longer supported and options must be passed to the `sveltekit()` Vite plugin. The plan now puts the adapter and `paths.base` in `site/vite.config.ts`; the cost if this ruling is wrong is limited to revisiting the config layout, not a runtime or content migration.

- **Ruling (TypeScript compatibility):** The first lockfile bootstrap failed because `svelte-check@4.7.9` declares a peer range of TypeScript `^5.0.0 || ^6.0.0`, excluding TypeScript 7.0.2. The workspace now pins TypeScript 6.0.3, which lies inside the declared peer range. The cost if this is wrong is a tooling upgrade or compiler compatibility adjustment; do not bypass the peer check with `--force` or `--legacy-peer-deps`.

- **Ruling (manual Pages publishing):** The deploy workflow is intentionally restricted to `workflow_dispatch` on `main`, uses the `configure-pages` `base_path` output, and grants `pages: write` plus `id-token: write` only to `jobs.deploy`. Current pinned action revisions are checkout `3d3c42e5aac5ba805825da76410c181273ba90b1`, setup-node `8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce`, configure-pages `45bfe0192ca1faeb007ade9deae92b16b8254a0d`, upload-pages-artifact `fc324d3547104276b827a68afc52ff2a11cc49c9` and deploy-pages `368f82528645a54fb793d4d04e342629a3f51346`. The publishing workflow was not triggered as part of this PR; Pages configuration and the eventual production release remain owner actions.
