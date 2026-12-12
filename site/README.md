# ForgeKit documentation website

The SvelteKit site is a presentation and discovery layer over ForgeKit's canonical Markdown. The source of truth remains in the repository's `docs/`, `skills/`, `templates/` and `examples/` directories.

## Experience

- Task-first entry points for starting a project, improving an existing project or working with an AI agent.
- A linked Understand → Plan → Build → Verify → Maintain project journey.
- Search across local content with Ctrl/Cmd+K and keyboard navigation.
- Collection search and project-stage filters.
- Reader preferences for system/light/dark theme, text size, reading width and line spacing. Preferences are stored locally in the current browser.
- Responsive navigation with reduced-motion support, article table of contents, contextual next/previous links and copy actions for code blocks.
- A companion guide to interface design, motion, component discovery and data visualization.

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

The site is designed for static GitHub Pages project-site hosting at `/ForgeKit/`. Production publishing remains manually controlled by the repository owner. The site CI workflow builds with the project base path and runs the unit, type-check, browser and accessibility suites.
