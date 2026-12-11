---
name: research-and-documentation
description: Research current official documentation, APIs, framework versions, compatibility, security advisories and implementation patterns before designing or changing software. Use when correctness depends on a library, framework, SDK, platform, API, runtime or deployment target.
---

# Research and Documentation

Use this skill before implementation whenever correctness depends on current technical facts.

## Workflow

1. Inspect the target repository, lockfile, runtime versions, project instructions, tests and CI. Do not assume the requested stack is installed.
2. Establish exact installed, requested and latest stable versions separately. Never silently upgrade dependencies.
3. Prefer primary sources: official docs, release notes, migration guides, API references and official repositories. Use Context7 when connected.
4. Cross-check breaking or risky facts involving migrations, security, deployment, authentication, storage and data-loss risk.
5. Record source URLs, versions/dates, applicable behavior, compatibility constraints and uncertainty.
6. Translate research into repository-specific constraints and tests. Avoid irrelevant documentation dumps.
7. Stop when evidence is insufficient; do not fill gaps with plausible-looking code.

## ForgeKit stack checks

- SvelteKit 3: verify exact SvelteKit, Svelte, Vite, Node and adapter versions. Consult the official SvelteKit 3 migration guide and Cloudflare adapter docs.
- Svelte 5: check runes, event, snippet and component APIs; avoid legacy patterns unless project context requires them.
- TypeScript: preserve SvelteKit-generated tsconfig requirements and generated types.
- Tailwind: identify v3 vs v4; do not mix PostCSS v3 setup and v4 Vite integration.
- Cloudflare: verify Workers, adapter, Wrangler config, bindings, compatibility date and runtime APIs. Distinguish Workers from legacy Pages/Sites.
- GitHub Actions: verify action versions, runner support, permissions and deployment authentication.

## Output

Return verified facts, actual repository facts, decision and alternatives, risks, and validation steps. Cite primary sources. Do not claim a tool or connection was used unless it was.
