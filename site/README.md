# ForgeKit documentation website

The SvelteKit site is a presentation and discovery layer over ForgeKit's canonical Markdown. The source of truth remains in the repository's `docs/`, `skills/`, `templates/` and `examples/` directories.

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

Production publishing is separate from pull-request CI and is not automatic. After the site changes are merged to `main`, configure the repository's Pages source as **GitHub Actions**, then manually run the **Deploy ForgeKit documentation to GitHub Pages** workflow from the `main` branch.

The publishing workflow builds using the configured Pages base path and deploys only from `main`. It is not run as part of this pull request. See the repository's [GitHub Pages deployment guide](../docs/GITHUB-PAGES-DEPLOYMENT.md) for the one-time setup and publishing steps.
