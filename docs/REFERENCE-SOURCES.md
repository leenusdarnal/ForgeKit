# Reference Sources and Tool Directory

This directory records resources supplied during ForgeKit's research and the purpose for which they can be considered. It is not an endorsement list. A link is a starting point for investigation; verify current maintenance, license, security, compatibility, costs and actual project fit before adopting anything.

## 1. User-provided research and project links

| Link | What it does | How ForgeKit should use it | Important qualification |
|---|---|---|---|
| https://github.com/leenusdarnal/ForgeKit | ForgeKit's own public repository. | Source of truth for this guide, skills, templates, issues and changes. | Project contents and CI status can change; inspect the current commit. |
| https://github.com/sindresorhus/awesome | A large curated directory of topic-specific "awesome" resource lists. | Discover candidate tools, libraries, guides, books and learning resources across languages and domains. | Discovery index, not a quality certification. Check the linked project's official documentation, license, maintenance and security. |
| https://blog.bytebytego.com/p/top-ai-github-repositories-in-2026 | Secondary article surveying notable AI-related open-source repositories and trends. | Discover AI agent, model, RAG, automation and developer-tool candidates to investigate. | Editorial/secondary research, not authoritative documentation or a timeless ranking. Validate every candidate directly. |
| https://github.com/browser-use/browser-use | Open-source browser automation/agent project. Lets an AI agent control a real browser using a Python library, CLI and related hosted services. | Consider for browser-based research, website testing, UI workflows and tasks that require real browser interaction. | Optional integration; check current setup, security model, license, supported browsers, hosted pricing and required permissions. |
| https://github.com/JuliusBrussee/caveman | Tools and skills for reducing AI-agent response and context/tool-output overhead; includes compression and retrieval-oriented mechanisms. | Evaluate for context efficiency, reducing repetitive tool output and token/cost management in long coding-agent sessions. | Compression must preserve correctness and recoverability. Benchmark claims are project-reported; test on representative tasks and inspect current modules, privacy and network behavior. |
| https://github.com/morluto/rea | REA (Reverse Engineer Anything): CLI/MCP tools for investigating applications, websites, JavaScript/Electron apps, .NET assemblies and native binaries, returning evidence and limitations. | Consider when a project needs authorized behavior analysis, interoperability research, compatibility work or reconstruction based on observed behavior. | Use only on software and systems you are authorized to inspect. Respect licenses, terms, privacy and applicable law. |
| https://serpapi.com/ | Search-engine-results API providing structured results from supported search engines. | Optional programmatic web-search/data retrieval in projects that need a search API or structured SERP data. | External service; check current plans, quotas, terms, privacy, supported engines and API limits. Not required for ForgeKit. |
| https://madewithsvelte.com/ | Showcase/directory of projects built with Svelte. | Optional inspiration and discovery of Svelte-specific examples, UI patterns and ecosystem projects when a project independently selects Svelte. | Framework-specific inspiration only; it does not make Svelte a ForgeKit default. |

## 2. User-provided MCP connection endpoints

MCP (Model Context Protocol) lets an AI agent connect to external tools and services. These endpoints are optional and should only be configured when the project needs the service.

| Endpoint supplied | Service and purpose | Typical use | Access and safety |
|---|---|---|---|
| https://mcp.context7.com/mcp/oauth | Context7 remote MCP OAuth endpoint for retrieving current library/framework documentation and code examples. | Research the exact library and version selected by the project; reduce reliance on stale model knowledge. | Authenticate through the client OAuth flow. Verify the current client compatibility and endpoint in Context7's official docs. |
| https://api.githubcopilot.com/mcp/ | GitHub's MCP endpoint supplied for GitHub-related agent access. | Repository context, code search, issues, pull requests and development workflow support where the connected client and server expose those tools. | Verify current endpoint and authentication in GitHub's official docs before configuring. Use least privilege; note that Copilot MCP support and available capabilities vary by client/surface. |
| https://mcp.cloudflare.com/mcp | Cloudflare's remote API MCP server. | Discover Cloudflare API operations, consult Cloudflare docs, and manage authorized Cloudflare resources such as Workers, R2, DNS and related services. | OAuth authorization and permission selection are required for account access. Begin with read-only needs and grant only necessary permissions. |

## 3. Official documentation used to verify the integration roles

- Context7 OAuth setup: https://context7.com/docs/howto/oauth
- Context7 client setup and available clients: https://context7.com/docs/resources/all-clients
- GitHub MCP concepts and supported Copilot surfaces: https://docs.github.com/en/copilot/concepts/customizations/mcp
- GitHub repository-level MCP setup: https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/configure-mcp-servers
- Cloudflare's MCP server catalog and Cloudflare API MCP endpoint: https://developers.cloudflare.com/agents/model-context-protocol/cloudflare/servers-for-cloudflare/
- SerpApi Google Search API documentation: https://serpapi.com/search-api
- Browser Use project documentation: https://github.com/browser-use/browser-use
- Caveman project documentation: https://github.com/JuliusBrussee/caveman
- REA project documentation: https://github.com/morluto/rea
- Awesome lists directory: https://github.com/sindresorhus/awesome
- Made with Svelte showcase: https://madewithsvelte.com/

## 4. Adoption policy

Before adding any external tool to a project:
1. Confirm that it solves a documented requirement.
2. Read its official documentation and inspect its source/release history where possible.
3. Verify license, maintenance, security policy, compatibility and supported versions.
4. Review data handling, telemetry, network access, credential scope and privacy.
5. Estimate total cost, quotas and vendor lock-in.
6. Test it on a small representative task and record results.
7. Document the decision and provide a fallback or removal path where practical.

No external service or repository in this list is a mandatory ForgeKit dependency. ForgeKit itself remains language-, framework- and provider-agnostic.
