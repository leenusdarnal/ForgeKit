# ForgeKit

**A production-minded starter foundation for modern web applications.**

ForgeKit combines a reusable SvelteKit application scaffold with opinionated engineering standards, AI-agent skills, automated quality gates and Cloudflare deployment guidance. It is designed to be used as a GitHub template for new projects.

## Default stack

- SvelteKit 3 + Svelte 5 + TypeScript (strict)
- Tailwind CSS (version-specific setup documented; verify the selected major)
- Cloudflare Workers; optional D1 and R2 bindings
- Drizzle ORM for projects that need a relational data layer
- Vitest and Playwright for automated testing
- GitHub Actions for continuous integration and deployment

> Framework and adapter versions move quickly. Before installing or upgrading, verify current compatibility against official documentation and record exact versions in the lockfile. ForgeKit does not assume a package version merely from this README.

## Repository contents

- `AGENTS.md` — shared instructions for AI coding agents.
- `skills/` — research, spec-driven development, debugging and production review workflows.
- `docs/` — stack standards, MCP setup, project setup and validation guidance.
- `scripts/` — package validation and Codex plugin installation helpers.
- `.github/workflows/` — baseline CI and dependency review workflows.
- `templates/` — starter configuration examples for SvelteKit and Cloudflare.

## Getting started

1. Use **Use this template** on GitHub to create a new repository.
2. Clone your new repository and inspect `docs/PROJECT-SETUP.md`.
3. Install the current compatible SvelteKit/Svelte/adapter versions using the official SvelteKit tooling and verify them against the chosen Cloudflare adapter.
4. Configure environment variables and Cloudflare bindings using `docs/CLOUDFLARE.md`.
5. Run the checks described in `docs/QUALITY-GATES.md` before opening a pull request.

## AI engineering skills

The included skills should be copied or linked into `.agents/skills/` when using an agent that discovers project-local skills there. Each skill contains activation guidance and a repeatable workflow:

1. `research-and-documentation` — version-aware research using primary sources.
2. `spec-driven-development` — requirements, architecture, acceptance criteria and delivery plans.
3. `debug-and-verify` — evidence-based root-cause analysis and regression verification.
4. `production-code-review` — security, correctness, accessibility, performance and release review.

Context7, GitHub and Cloudflare MCP connection setup is described in `docs/MCP-CONNECTIONS.md`. Connections and permissions remain user-controlled; no tokens or credentials belong in this repository.

## Quality principles

- Do not weaken CI to obtain a green check.
- Keep secrets out of source control and client bundles.
- Validate all untrusted input at server boundaries.
- Use least-privilege GitHub Actions permissions.
- Separate local, preview and production Cloudflare resources.
- Add regression tests for bug fixes.
- Report exactly which checks ran and which did not.

## License

MIT. See [LICENSE](LICENSE).
