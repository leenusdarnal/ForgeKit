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
| https://github.com/juliusbrussee/caveman | AI coding-agent skill and local proxy focused on concise communication and reducing context/tool-output overhead. | Evaluate context efficiency and more disciplined communication. | Current repository metadata reports Apache-2.0; its current notice says pre-3.0 portions outside the Engine-linked runtime retain MIT licensing. Review the exact version and files used. Do not optimize token count at the expense of evidence, test logs, assumptions or safety instructions. |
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
| https://api.githubcopilot.com/mcp/readonly | GitHub's documented read-only remote MCP endpoint example for Copilot cloud agent repository configuration. | Read-only repository context and supported GitHub MCP tools. | GitHub's current documentation shows this `/readonly` endpoint and recommends allowlisting only required tools. Write access and other client surfaces have separate configuration and permission requirements; verify the current official guide before use. |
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


## 7. Dated reference-catalogue review — 12 December 2026

This is a bounded public-source review, not a penetration test, legal opinion, uptime check, or certification. GitHub repository metadata and primary documentation were checked on 12 December 2026. A reachable page or recent commit does not prove that a dependency is safe, maintained to a project's needs, or suitable for production.

### Owner-shared GitHub repositories

| Resource | Public-source findings checked on 12 Dec 2026 | License / maintenance evidence | Security, privacy and adoption notes |
|---|---|---|---|
| `sindresorhus/awesome` | Public GitHub repository is reachable; default branch `main`; latest push reported 2 Sep 2026; not archived. | GitHub repository metadata reports CC0-1.0. | Discovery index only. Evaluate each linked project independently; popularity and inclusion are not security or quality guarantees. |
| `awesome-selfhosted/awesome-selfhosted` | Public repository is reachable; default branch `master`; latest push reported 11 Dec 2026; not archived. | The repository's LICENSE file identifies CC BY-SA 3.0. GitHub API metadata did not resolve a single SPDX license, so retain the license-file qualification. | A listing is not an endorsement. Self-hosting adds patching, backup, monitoring, availability and operational responsibilities. Check each listed project's own license and security posture. |
| `punkpeye/awesome-mcp-servers` | Public repository is reachable; default branch `main`; latest push reported 9 Dec 2026; not archived. | GitHub repository metadata reports MIT. | A community catalogue of third-party MCP servers. Inspect server source, tool annotations, permissions, network access, data handling and maintainer before connecting. |
| `RitOnchain/awesome-free-ai-apis` | Public repository is reachable; default branch `main`; latest push reported 10 Dec 2026; not archived. | README states code is MIT and written content/data are CC BY 4.0; GitHub API metadata does not resolve a single SPDX license for the mixed-content repository. | Its own README warns that free tiers change and provider terms must be checked. Verify provider pricing, quotas, privacy, retention, training use, region and commercial-use terms directly. Never put confidential project data into an unapproved free endpoint. |
| `yamadashy/repomix` | Public repository and release page are reachable; default branch `main`; latest push reported 6 Dec 2026; not archived. | GitHub metadata reports MIT. Release history includes security fixes, including a 2026 CLI issue where repository-local Git configuration could execute commands during Git operations; a fix is documented in release notes. | Treat packing as data export: inspect include/exclude rules and generated output before sharing. Keep the tool updated and do not run it in untrusted repositories without understanding its execution behavior. |
| `JuliusBrussee/caveman` | Public repository is reachable; default branch `main`; latest push reported 8 Dec 2026; not archived. | Current repository metadata reports Apache-2.0. The current NOTICE says pre-3.0 portions outside the Engine-linked runtime were MIT; inspect file-level notices and third-party terms for older material. | Context compression is optional. Preserve original evidence and ensure summaries do not omit security constraints, assumptions, test output or important tool details. |
| `morluto/rea` | Public repository is reachable; default branch `main`; latest push reported 11 Dec 2026; not archived. | GitHub metadata reports MIT; the repository publishes a SECURITY.md policy for the latest published version. | Its security policy states CLI and MCP workflows run with the host process's permissions and that REA is not a general-purpose sandbox or multi-tenant authorization service. Use only on authorized targets, in a constrained environment, with carefully scoped tools and approvals. |
| `browser-use/browser-use` | Public repository and release page are reachable; default branch `main`; latest push reported 11 Dec 2026; not archived. Release page showed version 1.0.12 as latest at review time. | GitHub metadata reports MIT; repository exposes a security policy. | Distinguish the open-source library from hosted/cloud products. Browser sessions can access authenticated pages and sensitive data; review permissions, session handling, browser isolation, outbound access, provider/model charges and current cloud pricing before use. |

GitHub timestamps above are repository metadata observations, not independent proof of release quality or active maintainer response. For fast-changing repositories, recheck the default branch, releases, advisories and license before adoption.

### Owner-shared websites and articles

| Resource | Review finding | Remaining due diligence |
|---|---|---|
| SerpApi | Official pricing page was reachable. It lists a Free plan with 250 searches/month and a Starter plan at US$25/month for 1,000 searches/month at review time. | Pricing, quotas, geographic coverage, terms, retention and service availability can change. Recheck the official pricing page before budgeting or production use. |
| Made with Svelte | The site and its privacy/imprint pages were reachable. Its privacy page (dated 10 Nov 2026) describes technical visit data and use of affiliate/ad services that may store timestamps, IP addresses and cookies. | It is a Svelte-specific discovery showcase, not a technical authority. Review its current privacy notice before submitting project details or using paid promotion. |
| KDnuggets article on agent-skill repositories | The article page was reachable and is dated 21 Oct 2026. It surveys five skill collections and describes workflows such as planning, TDD, debugging and review. | Secondary editorial discovery source, not an authoritative technical or licensing source. Inspect each original repository, release, license and security policy before adopting any skill. |
| ByteByteGo article on AI GitHub repositories in 2026 | The article page was reachable and is dated 9 Mar 2026. It surveys AI repositories and discusses broad agent capabilities and security concerns. | Secondary editorial discovery source, not a permanent ranking or authoritative technical source. Verify current project status, actual data-flow claims, licenses and security posture against primary sources. |

### MCP endpoints and official documentation

| Resource | Review finding | Required caution |
|---|---|---|
| Context7 OAuth endpoint and setup guide | Official documentation was reachable and describes OAuth for remote HTTP MCP connections; local stdio connections use API-key authentication instead. | Use the authentication method supported by the actual client. Reconfirm OAuth support and scopes in the selected client. |
| GitHub Copilot MCP documentation | Official documentation was reachable. The repository configuration guide currently shows `https://api.githubcopilot.com/mcp/readonly` as the read-only endpoint example and supports tool allowlisting. | The previous generic `https://api.githubcopilot.com/mcp/` entry has been replaced above. Do not assume the read-only endpoint supports write operations. Copilot cloud agent can use configured tools autonomously, so allowlist only what is needed. |
| Cloudflare MCP endpoint and documentation | Official documentation was reachable and currently identifies `https://mcp.cloudflare.com/mcp` as the Cloudflare API MCP endpoint, with OAuth-based authorization and broad API coverage. | Broad account API access is powerful. Grant only required permissions, prefer read-only investigation first, and require explicit approval for production changes. |

### Review limitations and next review

- Public pages and GitHub repository metadata were checked; no authenticated account settings, paid subscriptions, private security reports, or provider contracts were inspected.
- This review did not execute, install, scan, penetration-test or independently benchmark any listed tool.
- No guarantee is made about uptime, future availability, maintainer responsiveness, vulnerability absence, data residency, or free-tier continuity.
- Licensing notes summarize the public repository metadata or license/notice files; obtain legal review where redistribution, commercial use or mixed third-party content creates material risk.
- The reference list is not a required ForgeKit toolchain. Select only tools that solve a documented need and pass project-specific security, privacy, licensing, compatibility and cost review.
- Recheck this catalogue at least quarterly, and immediately before adopting a tool for production or processing confidential data.
