# ForgeKit documentation website

The SvelteKit site is a presentation and discovery layer over ForgeKit's canonical Markdown. The source of truth remains in the repository's `docs/`, `skills/`, `templates/` and `examples/` directories.

## Local development

```sh
npm ci
npm run dev
```

## Verification

```sh
npm run check
npm test -- --run
npm run test:e2e
BASE_PATH=/ForgeKit npm run build
```

The site is designed for static GitHub Pages hosting at `/ForgeKit/`. Production publishing remains manually controlled by the repository owner.
