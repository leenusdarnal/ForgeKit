# ForgeKit roadmap

This repository is the stable template and engineering standard. Do not mark an item complete until the acceptance criteria are tested in a fresh repository created from the template.

## Foundation

- [x] Establish ForgeKit identity, README, MIT license and repository instructions.
- [x] Include four reusable AI engineering skills.
- [x] Document setup, architecture, Cloudflare, quality gates and MCP integrations.
- [x] Add repository validation and baseline GitHub Actions workflow.

## Application template

- [ ] Generate and commit a minimal SvelteKit 3 + Svelte 5 + TypeScript app after verifying exact current stable compatibility and running a clean install/build.
- [ ] Add Tailwind using the correct official integration for the selected major.
- [ ] Add Cloudflare adapter/Wrangler configuration and generated platform binding types.
- [ ] Add optional Drizzle + D1 schema and migration example, tested locally.
- [ ] Add Vitest and Playwright examples with at least one meaningful test each.
- [ ] Validate a fresh clone, install, checks and production build.

## Reusable project workflows

- [ ] Add reusable deploy workflow with preview/production environment separation and least-privilege permissions.
- [ ] Add PR templates and issue templates.
- [ ] Add release/tagging and changelog conventions.
- [ ] Test the GitHub template flow end-to-end.

## Developer experience

- [ ] Add optional project initialization CLI only after template workflow is proven.
- [ ] Add optional modules as separate examples rather than mandatory dependencies.
- [ ] Document upgrade policy and supported framework matrix.
