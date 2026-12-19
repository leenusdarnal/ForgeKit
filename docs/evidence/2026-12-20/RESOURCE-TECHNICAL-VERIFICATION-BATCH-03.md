# Selected resource technical verification — batch 3

**Review date:** 20 December 2026  
**Scope:** Source-level technical verification of ten further resources from, or directly related to, the owner-supplied 50-repository shortlist.  
**ForgeKit baseline:** main at 18c6c3fcc95780676a6ea694cb9c6a9fc7318a3664ceaeedf7ad4f253e2ad1f0.  
**Method:** GitHub metadata, default-branch commit, release metadata, README, selected manifests and root licence files where available.  
**Boundary:** No repository was cloned, installed, executed, connected to an account or approved for adoption. This is not a complete dependency audit, legal opinion, security assessment, runtime test or independent benchmark.

## Executive result

This batch reviewed ten further resources. The strongest reusable contributions are patterns rather than packages: lifecycle-shaped PM workflows, design-system tokens plus explicit validation, review/QA evidence capture, and selective domain skills. The evidence also highlights substantial constraints: non-commercial licensing on one PM library, vendor-specific runtime and credential requirements, large executable toolchains, and upstream benchmark claims with material caveats.

ForgeKit's Product Charter keeps the core guide language-, framework-, cloud- and agent-neutral. Specialist PM and UI/UX collections therefore remain optional references; platform-specific Google, Microsoft and TestMu content is not general engineering guidance; and gstack's executable multi-agent/browser toolchain is not a justified core dependency.

| Source | ForgeKit relevance | Verified source snapshot | Licence evidence | Decision and concrete contribution |
|---|---|---|---|---|
| [product-on-purpose/pm-skills](https://github.com/product-on-purpose/pm-skills) | **Medium (3/5)** | 3c3f17a1ca290f05b6aca5c7be0012711756be14 (10 Dec 2026); v2.36.0 (10 Dec 2026) | Apache-2.0 at root | **Adapt workflow patterns only.** Lifecycle phases, quality contracts, output examples and optional chaining are useful examples of structured domain workflows. It is a large PM-specific skill library with Claude plugin conventions and a companion MCP server in maintenance mode. Keep it outside ForgeKit's core and avoid duplicating PM content. |
| [deanpeters/Product-Manager-Skills](https://github.com/deanpeters/Product-Manager-Skills) | **Low–medium (2/5)** | 222e27f4101d38146583874a92720593679dd809 (11 Dec 2026); v0.87 (10 Dec 2026) | CC BY-NC-SA 4.0 in root LICENSE | **Do not copy into ForgeKit.** It demonstrates cross-agent packaging and pedagogic examples, but its non-commercial share-alike terms are incompatible with treating it as freely reusable commercial project content. Reference the source only; seek permission and legal review before adapting any text or assets. |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | **High (4/5)** | 04665d8cfaaa4d2ea8e87f759de2cd3a95b3d05f (19 Dec 2026); v2.15.0 (13 Aug 2026) | MIT at root | **Adapt evaluation concepts, not the package.** Design-system generation, searchable design references and platform-aware output may inform optional design workflow examples. The repo's latest push is newer than its latest listed release; inspect the exact released artifact separately. README advertises a CLI, Python 3.x and 194 reasoning rules/80 styles; those counts are upstream claims, not independent quality measurements. |
| [plugin87/ux-ui-agent-skills](https://github.com/plugin87/ux-ui-agent-skills) | **High (4/5)** | d0ee2fa38edea5eba0b3d3a4a43f6b7e9ab923a6 (18 Nov 2026); v3.1.1 (18 Nov 2026) | MIT at root | **Strong optional design-quality benchmark candidate; no import yet.** It combines DTCG tokens, component specifications, agent-specific instruction files and validation scripts. Its manifest exposes a broad test suite and CLI/MCP entry points. The 52-gate and 2,144-design-system claims require independent fixture validation; do not turn upstream gate counts into ForgeKit quality claims. |
| [garrytan/gstack](https://github.com/garrytan/gstack) | **High (4/5)** | ae125f22caad46c8313a9f9857efa0bcf2f90f80 (19 Dec 2026); v1.113.1.0 (18 Dec 2026) | MIT at root/package | **Adapt evidence and evaluation methodology only.** Review/QA/PR workflows, destructive-command protection and explicit reporting of failed experiments are useful reference patterns. It is a substantial Bun/TypeScript toolchain with browser and compiled CLI components. Its own benchmark reports include home-field bias, model/version limits, cost and latency trade-offs, false blockers, and results that did not meet predeclared criteria. Treat these caveats as part of the evidence, not footnotes to ignore. |
| [softaworks/agent-toolkit](https://github.com/softaworks/agent-toolkit) | **Low–medium (2/5)** | 3027f20f3181758385a1bb8c022d4041dfb4de84 (5 Mar 2026); no GitHub release | MIT at root | **Monitor; no import.** The library contains useful documentation, planning, QA and engineering skills, but its README explicitly describes a Claude Code-oriented toolkit; agents and slash commands require Claude Code. The latest repository push is several months older than this review, so maintenance and host compatibility need rechecking before any trial. |
| [google/skills](https://github.com/google/skills) | **Medium (3/5)** | 4f45609398939b38c39045e4c1d0a184b99838ac (19 Dec 2026); no GitHub release | Apache-2.0 at root; individual content/assets still require review | **Vendor-specific reference only.** The collection spans Google Cloud, Gemini, infrastructure, platform devices and AI/ML. It may be useful when a project explicitly uses Google services, but it is not an agent-neutral engineering library. Installation uses the skills CLI and can select individual skills; review each skill's APIs, IAM permissions, billing impact and data flow before use. |
| [microsoft/skills](https://github.com/microsoft/skills) | **Medium (3/5)** | a50fc3f32c922763fef923d8ce4623fd5badbf73 (14 Dec 2026); no GitHub release | MIT at root | **Vendor-specific reference only.** It includes Azure SDK/Foundry skills, custom agents, AGENTS.md templates and MCP configurations. The README labels the collection work in progress and warns against loading all skills because of context dilution. MCP configs and cloud examples require separate endpoint, identity, permissions and secret review; skill format alone does not make the collection platform-neutral. |
| [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | **High (4/5)** | 18e8440f8e9eebe072fe1617bf19af957e942a97 (11 Dec 2026); release tag agent-skills-18e8440f8e9eebe072fe1617bf19af957e942a97 | README declares MIT; no root LICENSE file was found in the inspected path | **Use as a selective reference, not a full import.** Skills follow the Agent Skills format and cover Vercel optimization, React/Next.js, web design, writing and React Native. The README's update replaces AGENTS.md with REFERENCE.md in some skills to avoid context leakage; that is a useful documentation-scoping lesson. Verify the actual licence and each skill's source before reuse. |
| [LambdaTest/agent-skills](https://github.com/LambdaTest/agent-skills) (verified parent for three unresolved TestMu skill URLs) | **Medium (3/5)** | 255b20e66d02f44c40c832b7712272ce76b9fd81 (8 Dec 2026); no GitHub release | MIT at root | **Keep as vendor-specific optional testing reference.** The parent collection provides framework skills and plugin groups, but the README requires a TestMu AI account and credentials for cloud execution and describes a large real-device/browser cloud. Local framework guidance and cloud execution must be treated as separate capabilities. Do not replace the three original unresolved standalone repository paths with this parent repository; record the parent/subdirectory relationship explicitly. |

## Source-specific findings and engineering implications

### 1. Product-management skill libraries

PM-Skills and Product-Manager-Skills both cover product discovery, requirements, strategy, planning and delivery. PM-Skills has an extensive lifecycle taxonomy, output examples, validators and workflow chaining. Its companion MCP server is explicitly in maintenance mode; the README recommends the plugin for new users. The Dean Peters library describes Claude, Codex and other agent distribution options, but its root licence is CC BY-NC-SA 4.0.

**ForgeKit fit:** The Product Charter already defines ForgeKit as an engineering lifecycle guide, not a specialist product-management suite. The useful lesson is to make output contracts and quality examples explicit, and to keep domain packs optional. Existing problem discovery, specification and delivery workflows should not be expanded into 100+ PM skills without a clear product requirement. Do not copy content from the non-commercially licensed library.

### 2. UI/UX design intelligence and measurable gates

UI UX Pro Max advertises a searchable design knowledge base, design-system generation and framework-specific guidance. UX/UI Agent Skills (XIAS) exposes design tokens, component specifications, framework adapters, runnable skills and validation commands.

**ForgeKit fit:** ForgeKit already has a technology-neutral Design System Guide, Interface Design Guide and UI design research. Their core principles should remain authoritative. The strongest possible contribution is a future optional fixture suite that tests whether design checks detect seeded issues (contrast, keyboard behavior, token drift, responsive overflow, reduced motion and semantic roles) and whether they avoid false positives. The existence of scripts called "gates" does not establish their sensitivity, specificity or cross-framework validity. Do not import their component system, tokens or CLI by default.

### 3. Engineering workflow and destructive-command controls

gstack presents an integrated coding workflow: planning, review, browser QA, destructive-command protection and PR evidence. Its README is unusually explicit about experimental failures, model versions, test-set overlap, cost, wall time, false blockers and results that did not meet predeclared bars.

**ForgeKit fit:** Reuse the evaluation discipline as a research pattern: preregister tasks and scoring, preserve control arms, hold out tasks, report cost/latency and false positives, disclose task/model/revision boundaries, and retain negative findings. Do not import gstack's scripts or hooks. Its Bun toolchain, browser binaries, compiled executables and agent-specific commands materially expand the trust boundary. A destructive-command guard should be independently tested against harmless and destructive command fixtures before being recommended.

### 4. Vendor-specific skills and tool configurations

Google and Microsoft publish large, active collections. Both can be useful when a project explicitly selects their cloud and SDK ecosystems. Microsoft describes its repository as work in progress and provides MCP configurations and custom agents. Google includes a large set of Google Cloud and Gemini workflows. Vercel's smaller collection is more focused on its own platform and popular web frameworks.

**ForgeKit fit:** Classify these as vendor-specific references, not portable defaults. Any selected skill must be assessed for cloud permissions, API calls, billing, credentials, endpoint provenance, telemetry, model/provider egress and version support. A root repository licence does not settle the licence of every bundled asset, and an Agent Skills-compatible directory does not prove host invocation works.

### 5. TestMu framework skills

The original owner list included three standalone paths (testmu-ai/vitest-skill, testmu-ai/cypress-skill, testmu-ai/flutter-testing-skill) that were not confirmed at those exact URLs. The verified related destination is the LambdaTest/agent-skills parent collection, whose README brands the product TestMu AI (formerly LambdaTest), requires account credentials for cloud use and offers both local and hosted execution.

**ForgeKit fit:** Keep the original URLs unresolved and link to the verified parent/subdirectories as related evidence, not replacements. A local Vitest/Cypress/Flutter skill should be assessed separately from its optional cloud execution pathway. Cloud execution introduces credential, data-egress, test-target exposure, retention, pricing and service-term questions. Do not install the whole collection for a single framework task.

## Prioritized ForgeKit improvements

| Priority | Improvement | Source basis | Implementation disposition |
|---|---|---|---|
| P1 | Any future evaluation of agent workflows should preregister tasks, scoring, control arms, holdout sets and stop criteria; disclose cost, latency, false positives, model/revision scope and negative results. | gstack's public evaluation records | **Recommendation recorded in this evidence report.** Existing quality/agent-evaluation work remains the governing process; no new evaluator added. |
| P1 | Keep design checks as independently testable claims: seed defects and expected non-findings, measure both detection and false-positive behavior, and manually inspect uncertain outcomes. | UX/UI Agent Skills gates; UI UX Pro Max checks | **Recommendation recorded.** No third-party gate or package imported. |
| P2 | Keep domain-specific PM and vendor-cloud workflows as optional extensions rather than core lifecycle requirements. | PM-Skills; Google Skills; Microsoft Skills; TestMu | Already required by the Product Charter; no duplicate guide added. |
| P2 | Treat local test-framework skills and cloud-device execution as separate capabilities with distinct credentials, data-flow and service-term reviews. | LambdaTest/TestMu parent collection | Existing supply-chain and security guidance applies; the unresolved exact paths remain unresolved. |
| P2 | Verify per-skill/per-asset licences, not just the repository's root licence; explicitly block non-commercial material from unreviewed reuse. | Product-Manager-Skills; Vercel Agent Skills | Existing security guide already requires per-skill/per-asset licence review; no licence policy duplication added. |

## Remaining verification and limitations

- No dependency graph or lockfile was installed or audited for these candidates.
- No skill, installer, hook, command, browser tool, MCP server, cloud service or hosted test execution was run.
- No independent benchmark was performed for design gates, code review, destructive-command detection, PM output quality or cross-agent compatibility.
- gstack's published benchmark results are upstream evidence, not independent ForgeKit results. Their task overlap, model/version coverage, cost and false-positive caveats are material and must accompany any discussion.
- GitHub repository licences do not necessarily cover every nested skill, sample, asset, font, screenshot or transitive dependency. Dean Peters' CC BY-NC-SA 4.0 terms are specifically not a permissive open-source software licence.
- Release and push dates are snapshots. The UI UX Pro Max default branch was pushed in December while its latest listed release was in August; do not assume the branch snapshot equals the published CLI/package.
- A repository's popularity, feature counts, README claims, recent push or green upstream CI is not proof of safety, quality or ForgeKit fit.

## Result

Ten further resources now have explicit relevance ratings, immutable source snapshots, licence evidence, workflow/feature mappings and adoption boundaries. The batch identifies useful optional patterns for evaluation evidence and design-gate validation, but no new runtime dependency, skill, Action, MCP server, hosted service or vendor integration was adopted. The full technical verification of all 50 numbered repositories and controlled fixture-based trials remain incomplete.
