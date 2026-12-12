# ForgeKit SvelteKit Documentation Site — Design

**Status:** Implemented on `feat/sveltekit-docs-site`; PR #27 remains open for review  
**Date:** 2026-12-12

## Intent

Give ForgeKit a polished, searchable public documentation website while preserving the GitHub repository as the canonical source for its guides, skills and templates. The site should make the existing material easier to discover and use, not turn ForgeKit into an application scaffold.

## Users and outcome

The primary users are developers and AI coding agents evaluating or applying ForgeKit. A first-time visitor should be able to understand ForgeKit's purpose, start a project, find the right guide or skill, and copy an appropriate template without hunting through the repository.

## Goals

- Build the public UI with SvelteKit and TypeScript, using Tailwind CSS v4 through its official Vite plugin.
- Keep existing Markdown in `docs/`, `skills/`, `templates/` and `examples/` as the only source of documentation content.
- Provide clear navigation by task and content type, with readable article pages, breadcrumbs, table of contents and previous/next navigation.
- Provide client-side search over the generated documentation index.
- Support responsive layouts, keyboard navigation, visible focus, reduced motion and light/dark themes.
- Produce a fully prerendered static site suitable for GitHub Pages project-site hosting at `/ForgeKit/`.
- Keep CI validation and the existing required repository-validation job intact.
- Make production deployment explicit until GitHub Pages is configured by the repository owner.

## Non-goals

- No database, authentication, server runtime, CMS or user-generated content.
- No duplication or manual rewriting of existing guide content.
- No framework-specific guidance added to ForgeKit's core guides.
- No Vercel project setup or custom-domain configuration in this change.
- No analytics, telemetry, comments, ratings or agent leaderboard.
- No changes to the five core skills' meaning or quality contract.

## Approaches considered

1. **SvelteKit static site on GitHub Pages (selected).** Uses SvelteKit with `@sveltejs/adapter-static`, prerenders content routes, and deploys through GitHub Actions. This matches the static, public, documentation-only workload and avoids a paid or separately managed host.
2. **SvelteKit on Vercel.** Supports server-side features, but ForgeKit's documentation does not need a server and no ForgeKit Vercel project is currently configured.
3. **Keep GitHub Markdown only.** Has the least operational cost but does not provide the requested dedicated documentation experience.

## Information architecture

- **Home:** explain the guide-first promise and direct visitors to the first-project workflow.
- **Get started:** Product Charter, First Project Workflow and Repository Setup.
- **Guides:** lifecycle, architecture, stack selection, quality, security, MCP and maintenance.
- **Skills:** the five canonical `skills/*/SKILL.md` documents.
- **Templates:** copy-ready project brief, agent instructions, kickoff prompt, plans, specs, decisions, verification, release and handover.
- **Examples:** worked lifecycle example.
- **About / project:** roadmap, repository audit, pilot and cross-agent reports, contribution and security links.

The navigation manifest may contain labels, grouping and ordering, but must point to source Markdown paths rather than duplicate their content.

## Visual and interaction direction

Use a restrained but distinctive developer-documentation visual language built with Tailwind CSS v4: confident typography, generous reading width, high-contrast text, quiet layered surfaces, clear code blocks and a compact navigation system. The site should feel like a carefully designed developer workspace, not a generic marketing page or admin dashboard. Use a compact sticky top navigation on wide screens and an accessible animated navigation drawer on small screens. Keep the primary reading column dominant. Search should be easy to reach by keyboard and touch. Avoid oversized hero art, excessive gradients, noisy cards and marketing-style motion.

### Intuitive task-first experience

- The home page should begin with a plain-language prompt such as **“What are you trying to do?”** and offer three clear routes: start a project, improve an existing project, or work with an AI agent. Each route should lead to a short, curated sequence of canonical ForgeKit guides and templates.
- Keep a visible **Start here** path for first-time visitors. Show the next recommended reading step within that path, but do not add accounts, user tracking or stored completion progress.
- Organize the global navigation around the user's tasks as well as the content types. Use plain labels, predictable placement and a clear active-page state; avoid forcing visitors to understand the repository's folder structure.
- Make search a first-class navigation tool: support a visible search field, a Ctrl/Cmd+K shortcut, arrow-key result navigation, Enter to open and Escape to close. Results should show the matching page title, section and a useful excerpt. Search must remain local and work offline after the site loads.
- Article pages should show reading time, breadcrumb context, a compact table of contents, previous/next links and a small **Next step** panel. Related links must be explicitly curated in the content manifest, never guessed or generated at runtime.
- Make copying feel effortless: provide copy controls for code blocks and copy-ready templates, with accessible confirmation feedback. Include a direct **View source on GitHub** link so advanced users can inspect or edit the canonical Markdown.
- On small screens, expose the most-used actions (search, reading preferences and repository source) alongside the compact navigation links; do not add a second full navigation or an unnecessary command hierarchy.

### Motion and navigation feel

Use Svelte's built-in transitions and CSS animations rather than adding a separate animation framework. Keep motion purposeful and quick: a sliding/fading mobile navigation drawer with a dimmed backdrop, a gently animated active-navigation indicator, a short fade/translate for the command palette, and restrained page/section entrance transitions. Avoid layout-shifting effects, long stagger chains, parallax and continuously moving decoration. Read the user's reduced-motion preference and disable or simplify Svelte transitions in addition to CSS animations; do not rely only on a CSS media query for Svelte's Web Animations API transitions. Navigation must remain fully usable when motion is disabled.

### Signature details

Use a subtle “project journey” visual on the home page: a compact sequence from **Understand → Plan → Build → Verify → Maintain**, linking each stage to the relevant canonical guides. This should reinforce ForgeKit's lifecycle approach without turning the page into a progress dashboard or prescribing a particular technology stack. Add clear, understated visual cues for copyable content, source links, estimated reading time and the next recommended step. Keep animation optional, brief and respectful of reduced-motion preferences.

Use semantic landmarks, a skip link, correctly nested headings, descriptive link text, keyboard-operable controls, visible focus indicators, accessible theme and reading controls, correct dialog/listbox semantics and sufficient contrast. Route changes must provide meaningful document titles and an accessible announcement. Persist reader preferences only where browser storage is available and avoid hydration mismatches.

## Technical architecture

- Add an isolated `site/` SvelteKit + TypeScript workspace; do not introduce SvelteKit dependencies at repository root.
- Use the current stable SvelteKit release and `@sveltejs/adapter-static`, verified against official documentation during implementation.
- Read Markdown from the repository's existing content directories at build time. Keep filesystem access server/build-side; never expose arbitrary filesystem paths to the browser.
- Convert Markdown to HTML using a maintained Markdown parser and sanitize rendered HTML before it reaches the page. Disable or safely handle raw HTML and unsafe URL schemes.
- Generate a deterministic content manifest and search index at build time. Route slugs must be explicit and stable; unknown routes must produce a proper not-found page.
- Prerender all known content routes. Configure the GitHub Pages base path from `BASE_PATH`, use directory-style routes where appropriate, and generate a `404.html` fallback.
- Use `npm ci` with a committed lockfile and pin GitHub Actions to full commit SHAs.
- Keep repository CI's required check name unchanged. Add a separate site build check so the static build is verified on pull requests.
- Add a manually triggered deployment workflow guarded to the `main` branch. It must use least privilege, with `pages: write` and `id-token: write` granted only to the deploy job. Configure the repository's Pages source as GitHub Actions before the owner explicitly runs it. Do not publish automatically.
- Extend the repository validator narrowly to allow only the required GitHub Pages deploy-job permissions in the dedicated deployment workflow; all other workflow permissions remain read-only or none. Add unit tests for both the permitted Pages case and prohibited broader write permissions.

## Release and acceptance criteria

- The site builds reproducibly from a clean install using the committed lockfile.
- All published pages are statically prerendered; no runtime server is required.
- The project-site base path works for navigation, assets, search and internal links.
- The 404 fallback is generated and contains a useful route back to the documentation.
- Every navigation entry resolves to an existing canonical Markdown source.
- Search finds titles, headings and relevant body text without sending content to an external service; result excerpts are generated around the matching text.
- Tailwind CSS v4 is integrated through `@tailwindcss/vite`; visual tokens are defined with the CSS-first `@theme` mechanism.
- Mobile navigation, keyboard navigation, theme switching, reading-size/width/line-height controls and route changes are usable.
- Navigation drawer, active-route indicator and command palette animations are subtle, do not cause layout shifts, and respect `prefers-reduced-motion`.
- The task-first home routes, project-journey links, search/filterable collections, reader preferences, contextual next/previous links, code/template copy controls and GitHub source links are functional and grounded in the canonical content manifest.
- The Ctrl/Cmd+K search flow works with keyboard-only input, provides useful excerpts and can be dismissed with Escape.
- Markdown rendering blocks unsafe HTML and unsafe links.
- Existing Python unit tests and repository validation pass; new validator tests prove the workflow permission exception is narrow.
- Site build and relevant link/accessibility checks pass in GitHub Actions on the pull request.
- The PR does not claim that GitHub Pages is live. Production publication remains a separate owner-controlled step after repository Pages settings are configured.

## Constraints and open implementation choices

- Keep the existing root Python validation and required job intact.
- Do not assume a custom domain; use the GitHub Pages project URL initially.
- Prefer a small dependency set and no database or paid services.
- Choose exact Markdown parser, sanitizer, search implementation and component structure during the implementation plan, based on current compatibility and security documentation.

## Reference research incorporated (12 December 2026)

The two supplied sites were inspected as complementary patterns, not templates to clone:

- [Joy of Code](https://joyofcode.xyz/) informed the long-form article shell, reader preferences, Ctrl/Cmd+K search, focused code presentation and reduced-motion transitions. Its [entry/exit transitions article](https://joyofcode.xyz/entry-and-exit-css-transitions) demonstrates modern CSS transitions and interruptible motion; its [Shiki Magic Move article](https://joyofcode.xyz/how-shiki-magic-move-works) is a reference for richer code-diff animation, but a heavy animated-code dependency is not part of this site.
- [Made with Svelte](https://madewithsvelte.com/) informed taxonomy-led discovery, searchable/filterable collections, card summaries and related resources. Its [UI Components](https://madewithsvelte.com/ui-component) and [Charts](https://madewithsvelte.com/charts) catalogues are treated as tool-discovery examples, not as a requirement to add a component registry or a chart library to ForgeKit.
- Accessibility patterns were deliberately strengthened beyond some observed reference-site details: native dialogs, labelled controls, listbox semantics, focus restoration, keyboard navigation and reduced-motion behavior are acceptance requirements.

A stack-neutral [Interface Design and Data Visualization Guide](../../INTERFACE-DESIGN-AND-DATA-VISUALIZATION.md) was added to ForgeKit's documentation. It explains task-first IA, reader experiences, motion/accessibility, component selection and choosing charts from the question and data shape.
