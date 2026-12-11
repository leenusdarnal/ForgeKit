# Reference Sources and Tool Directory

This catalogue records the links supplied during the AI engineering, coding-agent and project-starter research conversations, plus the purpose of each resource. It distinguishes user-shared discovery links from service endpoints and official documentation added for verification.

A link is a research starting point, not an endorsement. Re-check current maintenance, license, security, compatibility, pricing, privacy and actual project fit before adopting anything.

## 1. Links shared by the project owner

### General software and open-source discovery

| Link supplied | What it does | How ForgeKit can use it | Caution |
|---|---|---|---|
| https://github.com/sindresorhus/awesome | Curated index of topic-specific "awesome" lists covering programming, tools, learning, infrastructure and more. | Broad discovery across languages and domains. Follow the relevant topic list, then inspect each project's primary documentation. | An index, not a certification or guarantee of quality, security or maintenance. |
| https://github.com/awesome-selfhosted/awesome-selfhosted | Catalogue of free software that can be hosted and managed on your own infrastructure. | Discover self-hostable alternatives for collaboration, storage, analytics, media, development, security and other project needs. | Self-hosting is not automatically free or safer; account for hosting, updates, backups, monitoring and administration. |
| https://github.com/punkpeye/awesome-mcp-servers | Community collection of MCP servers and integrations. | Discover agent-accessible tools for documentation, repositories, databases, browsers, productivity and infrastructure. | Verify the actual server source, permissions, maintainer, data flow and security before connecting it. |
| https://github.com/RitOnchain/awesome-free-ai-apis | Community-maintained directory of AI API providers, models, free tiers, limits and setup examples. | Explore low-cost/free model APIs for prototypes, coding agents and AI-enabled applications. | Free tiers, model availability, limits and terms change. Check provider pricing, privacy, retention and commercial-use terms directly. |

### AI agents and software engineering workflows

| Link supplied | What it does | How ForgeKit can use it | Caution |
|---|---|---|---|
| https://www.kdnuggets.com/5-best-github-repositories-for-ai-agent-skills | Article surveying notable repositories of reusable AI-agent skills and engineering workflows. It discusses methodologies such as Superpowers, engineering skills, agent application examples and lifecycle skills. | Compare approaches to requirements, planning, TDD, debugging, review and shipping; use it to discover candidate skills. | Secondary editorial overview. Inspect each original skill repository and its license; do not copy content blindly. |
| https://blog.bytebytego.com/p/top-ai-github-repositories-in-2026 | Article surveying AI-related GitHub repositories and infrastructure trends. | Discover candidate AI infrastructure, agents, models and developer tools for further evaluation. | Secondary research, not an authoritative technical reference or permanent ranking. Verify each project at its source. |
| https://github.com/yamadashy/repomix | Tool that packages a repository into a structured, AI-friendly file, with configurable inclusion/exclusion, token counts and code compression. | Give an agent a portable overview of a large codebase; support codebase analysis, documentation, test planning and review when direct repository access is unavailable. | Inspect exclusions carefully. Never package secrets, private data or files the model should not receive. Generated output can be large or stale. |
| https://github.com/juliusbrussee/caveman | AI coding-agent skill/tooling focused on concise communication and reducing context/tool-output overhead; the author's broader skills collection also contains other agent workflows. | Evaluate context efficiency, less repetitive agent output and more disciplined communication. | Do not optimize token count at the expense of important evidence, test logs, assumptions or safety instructions. Verify the exact skill and current repository structure. |
| https://github.com/morluto/rea | Reverse Engineer Anything: tools for investigating software behavior, websites and application internals, including desktop and native targets. | Authorized black-box analysis, compatibility research, understanding undocumented behavior and interoperability investigations. | Use only on systems and software you are authorized to inspect. Respect intellectual property, privacy, terms and applicable law. |

### Browser, web research and API resources

| Link supplied | What it does | How ForgeKit can use it | Caution |
|---|---|---|---|
| https://github.com/browser-use/browser-use | Open-source browser automation framework for AI agents to navigate and interact with websites. | Browser-based research, UI workflow automation and end-to-end testing where browser interaction is required. | Review browser permissions, authentication/session handling, website terms, data exposure and hosted-service costs. |
| https://serpapi.com/ | Commercial API that returns structured search-engine results. | Optional programmatic search for applications that need a search API, SERP data or research automation. | Paid service with quotas and terms; check current pricing, data policy, coverage and rate limits. It is not required by ForgeKit. |

### Framework-specific discovery (optional only)

| Link supplied | What it does | How ForgeKit can use it | Caution |
|---|---|---|---|
| https://madewithsvelte.com/ | Showcase and discovery site for projects made with Svelte. | Look at real Svelte projects for examples and inspiration when a project independently selects Svelte. | Svelte-specific. It must not be treated as a default or requirement of this language-agnostic guide. |

### ForgeKit project repository

| Link | What it does |
|---|---|
| https://github.com/leenusdarnal/ForgeKit | The public ForgeKit repository containing the language-agnostic project starter guide, AI-agent guidance, Make No Mistakes standard, reusable skills, templates and repository validation. |

## 2. MCP service endpoints referenced in the ForgeKit setup

These are service connection addresses recorded in the toolkit's MCP setup guide. They are not mandatory ForgeKit dependencies. Confirm the current endpoint and OAuth/client requirements in the provider's official documentation before connecting.

| Endpoint | Service and purpose | Appropriate use | Permission guidance |
|---|---|---|---|
| https://mcp.context7.com/mcp/oauth | Context7 remote MCP OAuth endpoint for library/framework documentation retrieval. | Check current official library docs and examples for the exact version a project uses. | Authenticate via the MCP client's supported OAuth flow; do not put credentials in repository files. |
| https://api.githubcopilot.com/mcp/ | GitHub MCP endpoint associated with GitHub Copilot integrations. | Repository context, code search and GitHub workflows where supported by the chosen client. | Use minimum repository scopes. Verify current support and endpoint in GitHub's documentation. |
| https://mcp.cloudflare.com/mcp | Cloudflare remote API MCP endpoint. | Access Cloudflare documentation and authorized account/resource operations where needed. | Grant only the permissions needed; start read-only and require approval for production/destructive operations. |

## 3. Official documentation for verifying integrations and services

These links are included as authoritative verification sources; they are not presented as links originally supplied by the project owner.

- Context7 OAuth: https://context7.com/docs/howto/oauth
- Context7 client setup: https://context7.com/docs/resources/all-clients
- GitHub MCP concepts: https://docs.github.com/en/copilot/concepts/customizations/mcp
- GitHub MCP configuration: https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/configure-mcp-servers
- Cloudflare MCP server catalogue: https://developers.cloudflare.com/agents/model-context-protocol/cloudflare/servers-for-cloudflare/
- SerpApi search API: https://serpapi.com/search-api
- Repomix documentation: https://github.com/yamadashy/repomix
- Browser Use documentation: https://github.com/browser-use/browser-use
- REA documentation: https://github.com/morluto/rea
- Awesome MCP Servers: https://github.com/punkpeye/awesome-mcp-servers
- Awesome Selfhosted: https://github.com/awesome-selfhosted/awesome-selfhosted
- Awesome Free AI APIs: https://github.com/RitOnchain/awesome-free-ai-apis

## 4. How ForgeKit should evaluate these resources

For every candidate tool, skill, service or API:

1. Confirm it addresses a documented project need.
2. Inspect its official repository, documentation and current release/activity.
3. Verify license and whether the license covers the intended use.
4. Check security policy, permissions, data collection, telemetry, network behavior and secret handling.
5. Check supported versions, compatibility, deprecations and maintenance status.
6. Estimate total cost, quotas, operational burden and vendor lock-in.
7. Test it on a small representative task before adopting it broadly.
8. Record the decision, evidence, limitations and removal/fallback plan.

## 5. ForgeKit neutrality rule

No link in this catalogue is a mandatory dependency. ForgeKit remains language-, framework-, platform-, cloud- and AI-agent-agnostic. The purpose of this catalogue is to help a project owner and AI agent discover and evaluate options—not to install every tool or adopt a fixed stack.


## 6. Additional official references used for the ForgeKit CI audit

These were added during the repository audit to support verification of GitHub repository hash formats and GitHub Actions compatibility. They are not part of the owner-shared discovery-link list above.

- GitHub announcement: SHA-256 repositories in public preview (3 December 2026): https://blog.github.com/changelog/2026-12-03-sha-256-git-repositories-are-now-in-public-preview/
- GitHub REST API: Get the hash algorithm for a repository: https://docs.github.com/en/rest/repos/repos#get-the-hash-algorithm-for-a-repository
- actions/checkout repository and changelog: https://github.com/actions/checkout
- actions/setup-python repository and documentation: https://github.com/actions/setup-python

For a CI checkout failure involving an unfamiliar object ID, query the repository hash-algorithm endpoint rather than assuming the format from the ID length alone. Confirm that the selected checkout action explicitly supports the repository format and pin the action to a reviewed immutable commit reference.
