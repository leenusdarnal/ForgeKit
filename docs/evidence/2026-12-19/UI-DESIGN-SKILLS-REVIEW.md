# UI design skills and reference services — research record

**Review date:** 19 December 2026  
**Discovery source:** [Max's X post](https://x.com/maxinspo/status/2133952791538250229), published 18 December 2026.  
**Purpose:** Distinguish the eight linked Agent Skills, component libraries and hosted MCP services; verify licensing, maintenance, agent compatibility, privacy and safe-use constraints for ForgeKit.

The X post is a discovery source, not an endorsement or evidence of quality. Parallel, TinyFish, Firecrawl and Browserless were used for discovery/extraction. Final claims were checked against upstream GitHub metadata/files and official product documentation. A separate Exa request was rejected due to an invalid request schema; no findings from that failed call were used.

## Link resolution and classification

| Post label | Canonical source | Actual category |
|---|---|---|
| AffectUI | [flohoeller/affectui](https://github.com/flohoeller/affectui) | React component library/registry for agent and app UI; not a general portable skill. |
| Impeccable | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | Agent skill collection plus CLI, detector, hooks and optional paid service features. |
| Taste Skill | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | Agent Skill collection with local design/browser scripts. |
| Make Interfaces Feel Better | [jakubkrehel/make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better) | Focused Agent Skill. |
| ThinkUI | [thinkui.xyz](https://thinkui.xyz) and [Dionisselami/thinkui](https://github.com/Dionisselami/thinkui) | Two plain-text Agent Skills plus proprietary hosted MCP reference service. |
| Vercel Web Interface Guidelines | [vercel-labs/web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines) | Living guideline source; installable Agent Skill is in separate [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills). |
| Anti UI Slop | [uizze.com](https://uizze.com) and [uizze/uizze](https://github.com/uizze/uizze) | One of Uizze's skills; not a separate product. |
| Emil Design Engineering | [emilkowalski/skills](https://github.com/emilkowalski/skills) | One skill in a 22-skill design/engineering collection. |

## Repository metadata snapshot

GitHub repository metadata was read on 19 December 2026 (UTC). `pushed_at` is an activity signal, not a release or support guarantee.

| Repository | GitHub licence metadata | Last push | Latest stable release endpoint |
|---|---|---:|---|
| [flohoeller/affectui](https://github.com/flohoeller/affectui) | MIT | 2026-12-18 | No latest stable release returned |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | Apache-2.0 | 2026-12-19 | Separate skill/CLI tags; latest extension tag `ext-v1.5.6` (2026-12-18) is not the skill version |
| [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | MIT | 2026-12-19 | `v2.6.0` (2026-12-17) |
| [jakubkrehel/make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better) | MIT | 2026-12-18 | No latest stable release returned |
| [vercel-labs/web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines) | MIT | 2026-10-05 | No latest stable release returned |
| [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | README declares MIT; API did not expose parsed licence metadata | 2026-12-11 | Per-skill releases; latest release not enumerated in this snapshot |
| [uizze/uizze](https://github.com/uizze/uizze) | Root MIT; individual skills use Apache-2.0 and third-party notices | 2026-12-17 | `v1.3.1` (2026-10-03) |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | MIT | 2026-12-17 | No latest stable release returned |
| [Dionisselami/thinkui](https://github.com/Dionisselami/thinkui) | No parsed licence metadata returned; repo describes documentation/distribution metadata for a proprietary hosted service | 2026-11-19 | No latest stable release returned |
| [Dionisselami/thinkui-anti-slop](https://github.com/Dionisselami/thinkui-anti-slop) | MIT | 2026-11-19 | No latest stable release returned |

## Per-resource verification

### AffectUI

The README describes React 19 components for agent trees, tool calls, traces, handoffs and approvals, plus ordinary app UI. It documents shadcn and MCP-assisted installation. Root licence is MIT. It is not a general skill package; assess it as third-party React component source, including dependencies and proposed file changes.

### Impeccable

The root `LICENSE` contains Apache License 2.0 terms. The README documents 24 design commands, 63 deterministic detector rules, `npx impeccable install`, design hooks and local browser Live mode. Stable skill release `skill-v4.13.0` was published 1 December 2026. `skill-v4.13.19` and `cli-v4.13.19` are beta/pre-releases published 16 December. The generic `releases/latest` endpoint returns `ext-v1.5.6`, an extension release; it is not the latest skill version.

Official docs say the installer can create project/global agent configuration and offer hooks. The hooks page documents PostToolUse and Stop hooks, requiring the user to inspect/trust them. `npx impeccable install --no-hooks` and `update --no-hooks` are documented. Live mode edits a local checkout; applying copy edits can run the project's optional `impeccable:manual-edit-validate` script with the user's permissions. The vendor says the open-source skill is free without an account and Pro adds hosted/premium features; Team is currently paused per its pricing page.

No installer, engine binary, hook, extension, npm package or browser integration was executed. A future trial should pin a stable skill version, inspect signed assets and generated hook files, and use a disposable repository.

### Taste Skill

The root `LICENSE` contains MIT terms. Latest stable release `v2.6.0` was published 17 December 2026. The project describes art-direction selection, copywriting, local design tools and browser checks. Design scripts require Node 22+ and Chrome, Edge or Chromium.

The project's `SECURITY.md` says scripts need no package installation or API key and send no telemetry. It separately notes that the Skills CLI sends anonymous usage data by default and documents `DISABLE_TELEMETRY=1`. The full kit includes a Claude Code Stop hook; the compact ZIP excludes it. Browser checks serve local pages and execute page scripts, which may load network resources. The project explicitly says to check only trusted local projects and protect screenshots containing private information.

### Make Interfaces Feel Better

The root `LICENSE` contains MIT terms. The README describes an opinionated Agent Skill for interaction details, control states, radius relationships, icon alignment, typography, motion and performance. It says it uses the project's existing styling system and offers quick/full review modes. The repository was last pushed 18 December; GitHub's latest stable release endpoint returned no release. No independent benchmark, test suite or security audit was performed.

### ThinkUI

The live site describes a hosted MCP server with tools for UI references, flows, elements, animated icons, materials and corpus statistics. Its skills page describes two single-file `SKILL.md` resources: `thinkui` (the habit of asking for evidence) and `thinkui-anti-slop` (a six-question finish gate). The published `/.well-known/skills/index.json` provides SHA-256 digests for both archives. The separate anti-slop repository README declares MIT and says it has no dependencies, install script or background process. The hosted service implementation is proprietary; the public `Dionisselami/thinkui` repository is documentation/distribution metadata, not the server implementation.

The live pricing page on 19 December says 12 free tool calls total, without a card; Monthly is US$7.99/month, Pro US$15.99/month, and Lifetime US$152. The GitHub documentation repository README lists US$9.99, US$19.99 and US$190, which conflicts with the live pricing page and appears stale. The live page is used as the current source; prices can change.

The site says 428 of 1,565 screenshots are permissively licensed and the rest study-only; it says components, icons and materials are MIT and that each result names its source/licence. Terms require the user to take responsibility for each returned asset. The Privacy page says the server receives a search query but not source code or project files and says queries are not stored against the account or in logs. These are vendor statements, not independently audited claims. Do not send confidential information in a reference query or copy screenshots marked study-only.

### Vercel Web Interface Guidelines

The linked repository is a living, non-exhaustive guideline source with an MIT LICENSE and `AGENTS.md`. Its rules cover keyboard/focus behavior, touch targets, forms, motion, responsive layout, content and performance. The README says some guidance is React/Next-specific and the Vercel-specific section reflects Vercel's product/brand choices.

The installable Agent Skill is in [`vercel-labs/agent-skills/skills/web-design-guidelines`](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines). Its `SKILL.md` declares version `1.1.0` and tells the agent to use bundled `references/command.md` rather than fetching rules from the network during each review. The bundled source is pinned to upstream commit `434b7f91364665f2f733b310ec54809bf8f37937`, with SHA-256 `d246b026f4f29b5823a9cc857f9edf3d2507002e055e32040cadeaf3b38e0234`. Updating requires reviewing the upstream change, updating the source SHA/checksum and rebuilding the skill artifact. The skill repository README declares MIT, but GitHub's API did not expose parsed licence metadata. The 100+ rule claim is not proof of WCAG conformance.

### Uizze / Anti UI Slop

The post links to Uizze, not a separate Anti UI Slop product. Uizze's README and `DISTRIBUTION.md` distinguish its distributions: `uizze.com` publishes `anti-ui-slop`, `ui-design`, `ui-radar`; `uizze.sh` publishes `ui-taste`, `ios-design`; GitHub retains `uizze-ui` and `image-to-ui` as additional packages. Free skills work without account or MCP; the hosted reference/material MCP requires a paid plan.

Root MIT applies only to Uizze-authored code/text unless a more specific notice applies. `LICENSING.md` states current `anti-ui-slop` and `ui-design` packages are Apache-2.0, `ui-radar`, `image-to-ui`, `uizze-ui` and the GitHub Action are MIT, and third-party materials retain their notices. The anti-ui-slop design stack contains third-party material with separate attribution; the manifest explicitly says the original content revision for one iOS source contribution is unknown. This is an unresolved provenance limitation, not grounds to relabel the whole package MIT.

Hosted Terms say product screenshots, interfaces, trademarks, logos and copy remain the rights of their owners. Material-specific licences and signed receipts govern downloadable fonts, icons, code and other assets. Terms prohibit scraping, bulk downloading and systematic extraction. Review the privacy policy and token scopes before connecting the hosted MCP; do not send secrets or confidential customer information in queries.

### Emil Design Engineering

The root `LICENSE` contains MIT terms. The README documents 22 skills, including animation creation/review, performance, gestures, mobile-native details, prototyping, UI research and layout-shift/interrupt testing. It installs through `npx skills@latest add emilkowalski/skills` or the Claude Code plugin marketplace. The repository was last pushed 17 December; GitHub's latest stable release endpoint returned no release. Stars and skills.sh install counts are not independent quality or safety measures. Select only a needed skill, pin its reviewed revision and inspect its contents.

## Comparison and ForgeKit decision

| Need | Candidate | Main trade-off |
|---|---|---|
| Lightweight cross-agent interaction polish | Make Interfaces Feel Better | MIT, narrow and focused; no GitHub release history returned and no independent test evidence. |
| General web interface review rules | Vercel Web Interface Guidelines skill | Separate source/skill repos; pinned snapshot needs deliberate updating; some Vercel-specific guidance. |
| Full design workflow and detector | Impeccable | Apache-2.0, broad command set and local checks; hooks, engine binaries and script permissions need review. |
| Art direction and browser-based checks | Taste Skill | MIT, active v2.6 release; Node 22+ and browser execution; full kit includes a Stop hook. |
| Animation-specific workflow | Selected Emil skills | MIT, many focused skills; choose only one or two to avoid overlapping skill packs. |
| Product-screen evidence over MCP | ThinkUI or Uizze | Hosted dependency, billing/privacy considerations and source-specific content licences; do not connect both by default. |
| Agent UI React components | AffectUI | Useful only for React applications; component/source review required. |

**Decision:** No external skill, package, hook, MCP server or hosted design service was installed, imported, executed or approved. ForgeKit remains guide-first and framework-neutral. Any later adoption requires separate explicit review and a pinned, disposable-project trial.

## Verification limits

This was a source/documentation and metadata review. No candidate was installed or executed; no package/dependency scanner, hosted MCP connection, vendor infrastructure audit, generated-UI benchmark, performance test or full manual accessibility review was performed. Repository metadata, vendor pricing, privacy and compatibility claims can change. Recheck upstream terms, current release artifacts, individual asset licences and tool permissions before adoption.
