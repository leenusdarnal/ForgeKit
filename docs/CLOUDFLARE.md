# Cloudflare deployment guidance

ForgeKit targets Cloudflare Workers for server-rendered SvelteKit applications. Adapter configuration and deployment commands must be checked against the exact installed SvelteKit and Cloudflare adapter versions.

## Principles

- Use Workers for the application runtime; use D1 for relational data and R2 for object storage only when required.
- Keep local, preview and production resources separate.
- Bindings are runtime configuration, not secrets. Store secret values using Cloudflare's secret facilities and never commit them.
- Generate TypeScript binding definitions from the actual Wrangler configuration and keep them current.
- Set an appropriate compatibility date and review compatibility flags.
- Apply D1 migrations deliberately. Test migrations against a disposable/local database before preview or production. Never run destructive migrations automatically against production.
- Verify R2 bucket names, CORS, lifecycle and access policy before enabling uploads.

## Current configuration contract

Do not copy old Pages/Sites recipes into a Workers Static Assets project without checking current platform documentation. Verify the current SvelteKit adapter, `wrangler` configuration format, Vite integration and deployment command for the selected versions. Use official Cloudflare and Svelte documentation linked in `docs/MCP-CONNECTIONS.md` and the research skill.
