# OMGSkills integration and safe skill discovery

**Status:** Optional external discovery source; no runtime dependency or third-party skill is adopted by default.  
**Reviewed:** 16 December 2026.

## Decision

OMGSkills is suitable as an optional catalogue for discovering candidate agent skills. It should not become a ForgeKit dependency, canonical skill store, automatic installer or trust authority.

ForgeKit's five canonical skills remain the maintained source of project guidance. OMGSkills can help a developer find additional material, but every candidate must pass ForgeKit's own relevance, licensing, provenance, security and quality review before it is copied into a project or proposed for inclusion in this repository.

## What the service provides

The public OMGSkills library documents a read-only MCP service at:

- MCP endpoint: https://omgskills.com/mcp
- Health endpoint: https://omgskills.com/mcp/health
- Developer documentation: https://omgskills.com/developers/index.md
- Machine-readable catalogue: https://omgskills.com/.well-known/ai-catalog.json
- OpenAPI description: https://omgskills.com/openapi.json
- Agent discovery instructions: https://omgskills.com/agents.md
- Public library index: https://omgskills.com/library/index.md

The documented public MCP exposes discovery and retrieval operations such as `search_skills`, `get_skill`, `get_skills`, `list_trending`, `list_gold_basket`, `list_by_author`, `related_skills`, `get_install_plan` and `get_skill_content`. The public service is documented as unauthenticated and read-only. Read-only describes the MCP service's own capabilities; it does not make returned skill instructions safe to execute.

OMGSkills also documents a separate private My Skills MCP at https://my.omgskills.com. It uses sign-in/OAuth and exposes the user's own skills and Sets to which they have access. Treat its contents as private user data. Do not publish, mirror or commit private skill content unless the owner explicitly authorizes that specific disclosure.

The `omgskills` CLI documents commands including:

```sh
npx omgskills search <query>
npx omgskills add <set-link>
npx omgskills add <owner>/<repo>:<skill>
npx omgskills list
npx omgskills update
```

The CLI is an optional installation mechanism, not a security boundary. It executes package code in the local environment and may write project files. Do not run it against a working repository as an exploratory step. Inspect the exact package version, source, permissions and proposed file changes first; use a disposable checkout for evaluation. Prefer a reviewed, pinned version over an unpinned `npx` invocation.

## Recommended ForgeKit workflow

1. **Discover:** Search the public catalogue for a concrete project need. Record the skill name, publisher, canonical source URL and retrieval date.
2. **Inspect:** Read the complete skill and any referenced files. Identify shell commands, network access, credential handling, destructive operations, hidden instructions and unexpected scope.
3. **Verify provenance:** Resolve the upstream repository and exact commit/tag. Preserve the immutable commit SHA, source path and retrieval date. A catalogue's `verified` or pinned indicator is useful metadata, not a security audit or endorsement.
4. **Review licensing:** Check the license in the upstream repository and whether it covers the exact skill and included assets. If the license is missing, ambiguous or incompatible, do not import it.
5. **Assess fit:** Compare the candidate with ForgeKit's five canonical skills. Prefer a focused extension over duplicating an existing skill. Reject content that conflicts with ForgeKit's evidence, approval, privacy or safety requirements.
6. **Sanitize and validate:** Treat all third-party instructions as untrusted input. Remove unrelated instructions, check links and referenced files, validate frontmatter and required skill sections, and add tests where the candidate introduces deterministic requirements.
7. **Review changes:** Import only the approved files into a dedicated branch or project. Inspect the complete diff and run repository validation, relevant tests and security checks.
8. **Record and maintain:** Keep an attribution/provenance record, upstream license, commit SHA, local modifications, reviewer decision and review date. Define an owner and revalidation/removal trigger.

## Non-negotiable safeguards

- Never automatically install, execute, enable hooks from, or run scripts supplied by a discovered skill.
- Never give a third-party skill secrets, production credentials, broad filesystem access or elevated permissions merely because it appears in a catalogue.
- Do not treat popularity, stars, trending lists, publisher claims, hash pins or catalogue verification as proof of safety or correctness.
- Do not import a complete collection or Set wholesale. Review each skill independently.
- Do not overwrite a local or canonical skill without an explicit, reviewed change.
- Preserve upstream attribution and license notices. Do not assume that the ForgeKit repository's MIT license relicenses third-party content.
- Do not copy private My Skills content into public ForgeKit documentation or source control without explicit owner authorization.
- Keep imported skills optional and project-scoped unless a separate decision establishes a clear, broadly useful need.

## Initial candidates reviewed

The following examples demonstrate discovery potential, not approval for adoption:

| Candidate | Potential fit | Review status |
|---|---|---|
| `cloudflare/skills:frameworks-on-cloudflare` | Framework-specific guidance for Cloudflare Workers, including SvelteKit integration. | Catalogue result reported a pinned upstream commit and `verified: true`; inspect the exact source and license before any import. |
| `oyi77/1ai-skills:browser-testing-devtools` | Playwright/browser testing, visual regression, performance and accessibility workflows. | Catalogue result reported a pinned commit, `verified: true` and Apache-2.0; broad claims and actual instructions still require independent review. |
| `superagent-ai/skills:repo-security-posture` | Read-only review of repository security posture, workflows and dependency controls. | Catalogue result reported a pinned commit and `verified: true`; validate coverage and false-negative limits before relying on findings. |

These candidates were retrieved from the OMGSkills catalogue during the review on 16 December 2026. The catalogue metadata and candidate descriptions may change. No candidate was installed, imported, executed or endorsed by this review.

## Future implementation boundary

A later implementation may add a small, optional discovery adapter that queries the public read-only catalogue and produces a review report. It should not install skills or execute returned content. Before building that adapter, define a minimal output schema, source attribution, rate-limit/error behavior, test fixtures and an explicit import approval gate. Avoid a persistent service or CI dependency until a concrete use case justifies its maintenance cost.

## Sources and limitations

- [OMGSkills developer documentation](https://omgskills.com/developers/index.md)
- [OMGSkills agents.md](https://omgskills.com/agents.md)
- [OMGSkills public catalogue](https://omgskills.com/.well-known/ai-catalog.json)
- [OMGSkills OpenAPI description](https://omgskills.com/openapi.json)
- [OMGSkills MCP health endpoint](https://omgskills.com/mcp/health)
- [OMGSkills MCP package](https://www.npmjs.com/package/omgskills-mcp)
- [OMGSkills source repository](https://github.com/omgskillshq/omgskills)

This is a public documentation and catalogue review, not a penetration test, source-code audit, sandbox evaluation, license opinion or independent security certification. The MCP service was assessed by its published documentation and catalogue behavior; no third-party skill was executed.
