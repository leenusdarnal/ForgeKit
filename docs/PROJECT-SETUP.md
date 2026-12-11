# Project setup

ForgeKit is a reusable engineering foundation. A generated application must pin exact compatible dependency versions in its package manifest and lockfile; this repository intentionally avoids claiming a version combination that has not been installed and tested here.

## Create an application

1. Create a repository from the ForgeKit GitHub template.
2. Read `AGENTS.md` and the included skills.
3. Use the official SvelteKit project creation workflow to scaffold into the repository (or a clean temporary directory first and merge the generated files carefully).
4. Select TypeScript and configure SvelteKit's generated `tsconfig` contract without replacing it wholesale.
5. Add Tailwind using the official SvelteKit guide for the chosen Tailwind major. Do not mix Tailwind v3 PostCSS setup with v4's Vite integration.
6. Choose the Cloudflare adapter only after verifying its current compatibility with the exact SvelteKit and Vite versions.
7. Add Drizzle only when the project needs relational persistence; define schema and migration ownership before creating production resources.
8. Add Vitest for unit tests and Playwright for browser-level tests when needed.

## Recommended first checks

- Confirm `node --version` meets the framework's current requirement.
- Install with the repository's chosen package manager and commit its lockfile.
- Run formatting, lint, `svelte-check`/type checking, tests and production build.
- Inspect generated Cloudflare config and generated binding types.
- Review `.gitignore` and ensure environment secrets are excluded.

## Project-specific decisions

Record non-default choices in `docs/engineering/decisions/` as ADRs. Do not force authentication, a database, file storage, queues or AI integrations into every project.
