# ForgeKit documentation website

The SvelteKit site is a presentation and discovery layer over ForgeKit's canonical Markdown. The source of truth remains in the repository's `docs/`, `skills/`, `templates/` and `examples/` directories.

The site's project-specific visual and interaction contract is [`DESIGN.md`](DESIGN.md). It records the current implementation's observed decisions; the repository-wide [design specification standard](../docs/DESIGN-SPECIFICATION-STANDARD.md) remains the normative method.

## Engineering Workbench

The Engineering Workbench (published at `/workbench/`) is an optional interactive workspace for shaping a project brief, structuring requirements, outlining architecture, planning implementation, preparing agent tasks, assessing ForgeKit adoption and assembling a release checklist. Drafts are saved locally in the current browser; the Workbench does not replace repository Markdown as the source of truth.

## Experience

- Task-first entry points for starting a project, improving an existing project or working with an AI agent.
- A linked Understand → Plan → Build → Verify → Maintain project journey.
- Search across local content with Ctrl/Cmd+K and keyboard navigation; a failed index request exposes an in-dialog retry action.
- Collection search and project-stage filters.
- Reader preferences for system/light/dark theme, text size, reading width and line spacing. Preferences are stored locally in the current browser.
- Responsive navigation with reduced-motion support, modal mobile-drawer focus handling and background isolation, active-section announcements, article table of contents, contextual next/previous links and copy actions for code blocks and canonical templates.
- A companion guide to interface design, motion, component discovery and data visualization, with responsive system-context, sequence and decision-flow SVG examples.
- Playwright coverage for meaningful diagram alternatives and image loading, plus serious/critical axe scans and main-content viewport-bound checks across the home, collection and article templates at 320, 360, 390, 768, 1024 and 1440 CSS pixels.

## Local development

```sh
npm ci
npm run dev
```

## Verification

```sh
npm ci
npm test -- --run
npm run check
BASE_PATH=/ForgeKit npm run build
npx playwright install --with-deps chromium
npm run test:e2e
```

## GitHub Pages publishing

The normal production path is automatic: a push to `main` runs the complete site-validation workflow and deploys only after every required validation step passes. Pull-request runs validate and build the site but do not publish it. A manually dispatched Pages workflow remains available as an owner-triggered recovery fallback.

The repository's Pages source must be set to **GitHub Actions**. See the [GitHub Pages deployment guide](../docs/GITHUB-PAGES-DEPLOYMENT.md) for one-time setup, validation requirements and fallback steps.
