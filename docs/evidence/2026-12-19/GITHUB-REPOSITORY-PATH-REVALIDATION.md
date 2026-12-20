# Owner-supplied GitHub repository path revalidation

**Review date:** 19 December 2026  
**Scope:** Re-check the exact owner/repository URLs in the 50-entry owner-supplied AI and product-engineering resource list.  
**Method:** GitHub repository search scoped to the supplied owner, followed by direct inspection of primary repository files where an exact public repository was found. Related projects are recorded separately; no renamed path, redirect or replacement is inferred without evidence.  
**Status:** Revalidation complete for the original unresolved subset; source-level inspection only. No third-party code was installed, cloned or executed.

## Executive result

The first cross-source review recorded 39 exact public repository pages, one owner-profile-only lead and 10 unresolved exact paths. This follow-up confirms three more exact repositories and upgrades the profile-only lead to a directly inspected public repository page:

- **43 of the 50 supplied paths now have an exact public repository page confirmed.**
- **7 of the 50 supplied paths remain unresolved at the exact URL.**
- The seven unresolved paths have related projects in some cases, but those are not silently substituted for the owner's supplied URLs.

This is a path-identity and source-classification update, not a complete 50-repository licence, maintenance, security or runtime-compatibility certification. A repository page being public does not mean its contents are safe, current, agent-agnostic or approved for use.

## Newly confirmed exact repositories

| Supplied exact path | Verified classification | Source-level findings | ForgeKit disposition |
|---|---|---|---|
| [gathanega/planmd.id](https://github.com/gathanega/planmd.id) | MIT-licensed project-planning web application, not an Agent Skill repository | The README describes a Vite/React frontend and NestJS API that turns project ideas into a context pack including `AGENTS.md`, `SKILLS.md`, flow documents and a README. It optionally calls Claude server-side and has a deterministic template fallback. The root package is a private pnpm monorepo; the API manifest shows a substantial backend stack including NestJS, Prisma, PostgreSQL-related tooling, Redis, S3 and Firebase dependencies. | Keep as a product/tool reference, not a portable skill. Assess the hosted application, backend, data handling and actual generated output separately before any adoption. |
| [cciuffatelli/pushback](https://github.com/cciuffatelli/pushback) | MIT-licensed single-file Markdown Agent Skill | The repository contains a `SKILL.md` and describes a one-objection workflow for complex builds, architecture decisions and refactors. The file is instruction text, not a script. Its workflow tells the agent to ask the user whether to take a simpler option or proceed, then stop and wait. | A plausible optional reasoning/workflow reference, not an automatic ForgeKit import. Its stop-and-wait interaction rule may conflict with task contexts that already have sufficient authorization and should be reviewed before reuse. |
| [tammo1007/ui-design-minimal](https://github.com/tammo1007/ui-design-minimal) | MIT-licensed React/Tailwind design system with an included Agent Skill and installer | The README and skill describe an Apple-like minimal/Liquid Glass design system, with CSS tokens, React components, rules and an audit script. Its package manifest includes React, Tailwind CSS v4, Motion, Lenis, Radix and other frontend dependencies. The installer downloads a declared file list from the repository's selected ref; its default is the mutable `main` branch, while `--ref` can select a tag or branch. | A specialised design reference, not a framework-neutral resource. Do not run the installer without reviewing its file list, pinning an immutable commit/tag and checking every resulting file and dependency. The repository's Apple trademark disclaimer is not an Apple endorsement. |
| [iamtatenda/skillclash](https://github.com/iamtatenda/skillclash) | MIT-licensed, zero-dependency Node.js CLI for static skill analysis | The repository package manifest declares version 0.1.0 and Node >=20, with no runtime dependencies. The CLI advertises routing-collision, token-budget, security-pattern and five-host frontmatter/directory checks, and supports JSON/SARIF output. The checks are heuristics, not execution or live host validation. Details and limitations are in the [scanner/linter candidate review](SECURITY-SCANNER-AND-SKILL-LINTER-CANDIDATE-REVIEW.md). | Add as a candidate for a non-blocking synthetic-fixture benchmark only. Do not add its GitHub Action or CLI to ForgeKit CI until its shell-input handling, rule accuracy, token estimate and compatibility claims are independently reviewed. npm registry publication was not independently verified in this review. |

## Seven exact paths still unresolved

| Original supplied path | Follow-up result | Related source (not a replacement) | Safe treatment |
|---|---|---|---|
| `google-labs-code/design-md` | The exact hyphenated repository path was not confirmed. | [google-labs-code/design.md](https://github.com/google-labs-code/design.md) exists with a DESIGN.md format specification and CLI. Its repository describes the format as alpha; its root licence is Apache-2.0. | Likely intended URL correction, but preserve the original source row and obtain owner confirmation before changing the canonical URL. Classify the dot-path project as a design format/tool, not an Agent Skill. |
| `google-labs-code/stitch-loop` | No exact repository was found under the supplied owner and slug. | [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills) is a related collection of Stitch design skills/plugins. It requires a remote Stitch MCP server and an API key or OAuth/Google Cloud authentication; the repository has an Apache-2.0 licence. | Do not substitute the related collection for the supplied slug. Treat it as a hosted-service/MCP-dependent candidate with credentials, data-flow and terms to review. |
| `vercel-labs/web-design-guidelines` | No exact repository was found under the supplied owner and slug. | The [web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines) repository is the guideline rule set. The installable skill is nested at [vercel-labs/agent-skills/skills/web-design-guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines); its SKILL.md metadata reports version 1.1.0 and pins a source snapshot to a specific upstream commit and SHA-256. | Record the rule set and the skill as distinct resources. The skill's nested location is not the supplied repository URL; review the applicable licence before reuse. |
| `testmu-ai/vitest-skill` | Exact standalone repository path not confirmed. | The exact skill exists at [LambdaTest/agent-skills/vitest-skill](https://github.com/LambdaTest/agent-skills/tree/main/vitest-skill). | Preserve the supplied path as unresolved and cite the verified parent repository plus subdirectory. The parent collection is TestMu AI (formerly LambdaTest); do not infer a move/redirect. |
| `testmu-ai/cypress-skill` | Exact standalone repository path not confirmed. | The exact skill exists at [LambdaTest/agent-skills/cypress-skill](https://github.com/LambdaTest/agent-skills/tree/main/cypress-skill). | Same treatment as the Vitest entry. The skill describes both local Cypress use and optional TestMu cloud execution, which requires separate account/credential and service-term review. |
| `testmu-ai/flutter-testing-skill` | Exact standalone repository path not confirmed. | The exact skill exists at [LambdaTest/agent-skills/flutter-testing-skill](https://github.com/LambdaTest/agent-skills/tree/main/flutter-testing-skill). | Same treatment as the other TestMu entries. The skill describes local Flutter testing and TestMu cloud/real-device functionality; separate vendor and credential review is required. |
| `cloudflare/agents-sdk` | Exact repository slug not confirmed. | [cloudflare/agents](https://github.com/cloudflare/agents) is the relevant MIT-licensed Agents SDK for Cloudflare Workers and Durable Objects. It is a framework/SDK monorepo, not a portable Agent Skill collection. | Do not silently replace the supplied URL. If the intended resource is the SDK, record the corrected URL and the Cloudflare runtime/platform dependency explicitly. |

## SkillClash: source-level cautions discovered

The exact repository exists and is MIT-licensed. Its source review adds several limitations that are not clear from the marketing summary:

1. **Security scanning is pattern matching.** The current security detector searches document text and parsed frontmatter for patterns such as instruction-override phrases, shell-pipe commands, unpinned package commands, broad tool permissions, `eval` and environment access. These rules can miss novel or contextual threats and may flag harmless examples or explanatory text. The included unit tests demonstrate selected detector cases; they do not establish a measured false-positive or false-negative rate.
2. **The routing-collision description overstates the implementation.** The README describes TF-IDF/BM25 similarity. The collision path currently builds TF-IDF vectors and uses cosine similarity. A BM25 helper exists in the similarity module, but the collision detector does not call it.
3. **Token budgets are estimates, not tokenizer measurements.** The implementation estimates `ceil(characters / 4)`; it does not use a model tokenizer. In addition, the current `includeBody: false` path still calculates the aggregate from the body-inclusive estimator, although the displayed body subtotal is set to zero. That option therefore needs a fixture-based correctness check before use.
4. **The compatibility matrix is static.** It checks a hard-coded list of frontmatter keys and directory conventions for five agent hosts. It does not load a skill into those hosts or prove runtime compatibility.
5. **The composite Action deserves separate review.** Its shell steps interpolate Action inputs into `run` scripts. Before use in a workflow, review input quoting and shell-injection boundaries, pin referenced Actions, and minimise token permissions. The Action is not approved for ForgeKit CI by this source review.
6. **Package publication remains unverified.** The GitHub package manifest states `@iamtatenda/skillclash` version 0.1.0 and the README gives an `npx` command, but npm registry metadata/provenance were not confirmed here. Do not rely on the package name or an unpinned latest tag without independently verifying the published artifact and integrity.

## Updated disposition

- **Confirmed path identity:** 43/50 exact public repository pages.
- **Unresolved original paths:** 7/50. Keep the original source URLs intact and add verified related paths as separate evidence; do not silently overwrite.
- **Candidate to compare in static-analysis fixtures:** Razin and SkillClash as lightweight local candidates; NVIDIA SkillSpector as a broader comparator only with LLM analysis disabled and offline OSV data; agents-md-kit as a distinct document-linting candidate.
- **Design resources:** planMD is a project-planning application; UI Design Minimal is a React/Tailwind-specific design system and installer; DESIGN.md is a format/tool; Vercel's guidelines and skill are separate. These are not interchangeable Agent Skills.
- **TestMu resources:** the three framework skills are nested in a vendor-owned parent collection and have platform-specific cloud pathways. Review each skill individually and do not install the collection wholesale.
- **Adoption:** no skills, packages, Actions, MCP servers or external dependencies are approved by this review. No code was installed, cloned, executed or benchmarked.

## Primary repository evidence

- [planMD README](https://github.com/gathanega/planmd.id/blob/main/README.md), [MIT licence](https://github.com/gathanega/planmd.id/blob/main/LICENSE), root [package manifest](https://github.com/gathanega/planmd.id/blob/main/package.json).
- [pushback SKILL.md](https://github.com/cciuffatelli/pushback/blob/main/SKILL.md), [MIT licence](https://github.com/cciuffatelli/pushback/blob/main/LICENSE).
- [UI Design Minimal README](https://github.com/tammo1007/ui-design-minimal/blob/main/README.md), [skill](https://github.com/tammo1007/ui-design-minimal/blob/main/skill/ui-design-minimal/SKILL.md), [installer](https://github.com/tammo1007/ui-design-minimal/blob/main/skill/ui-design-minimal/scripts/install.mjs), [MIT licence](https://github.com/tammo1007/ui-design-minimal/blob/main/LICENSE).
- [SkillClash README](https://github.com/iamtatenda/skillclash/blob/main/README.md), [package manifest](https://github.com/iamtatenda/skillclash/blob/main/package.json), [security detector](https://github.com/iamtatenda/skillclash/blob/main/src/detect/security.js), [similarity implementation](https://github.com/iamtatenda/skillclash/blob/main/src/utils/similarity.js), [GitHub Action](https://github.com/iamtatenda/skillclash/blob/main/action.yml).
- [DESIGN.md format repository](https://github.com/google-labs-code/design.md), [Stitch skills](https://github.com/google-labs-code/stitch-skills).
- [Vercel web interface rules](https://github.com/vercel-labs/web-interface-guidelines), [Vercel web-design-guidelines skill](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines).
- [TestMu/LambdaTest skill collection](https://github.com/LambdaTest/agent-skills), [Vitest](https://github.com/LambdaTest/agent-skills/tree/main/vitest-skill), [Cypress](https://github.com/LambdaTest/agent-skills/tree/main/cypress-skill), [Flutter](https://github.com/LambdaTest/agent-skills/tree/main/flutter-testing-skill).
- [Cloudflare Agents SDK](https://github.com/cloudflare/agents).

---

**Conclusion:** Exact-path evidence is materially better than the first review, but it still does not support wholesale adoption. Preserve the seven unresolved original URLs, keep related projects separate, and advance only selected candidates to pinned, isolated, synthetic-fixture evaluation after their source-level limitations are addressed.


## Supplemental batch execution log — 19 December 2026

The exact-path check was executed in five sequential batches of ten URLs. A successful repository metadata response confirms public path identity only; it is not a runtime, code-quality or security review.

| Batch | Exact supplied paths checked | Outcome |
|---|---:|---|
| 1 | 10 | 10 reachable |
| 2 | 10 | 7 reachable; 3 unresolved |
| 3 | 10 | 10 reachable |
| 4 | 10 | 7 reachable; 3 unresolved |
| 5 | 10 | 9 reachable; 1 unresolved |
| **Total** | **50** | **43 reachable; 7 unresolved** |

Unresolved paths by batch:

- Batch 2: `google-labs-code/design-md`, `google-labs-code/stitch-loop`, `vercel-labs/web-design-guidelines`.
- Batch 4: `testmu-ai/vitest-skill`, `testmu-ai/cypress-skill`, `testmu-ai/flutter-testing-skill`.
- Batch 5: `cloudflare/agents-sdk`.

A separate supplementary GitHub/CLI destination review was also performed in two batches (10 and 7): the first batch covered the GitHub AI Skills topic, Bolt.diy, OpenHands, GitHub Copilot, Vitesse, Canvas Confetti, React Grid Layout, Fluent UI System Icons, llama.cpp and wllama; the second covered pgvector, Stagehand, lazygit, GitHub CLI, ripgrep, fd and fzf. All 17 destination pages returned a result. GitHub CLI was the one non-`github.com` URL outside the 339-row deep-research CSV and was included in this separate batch review.

This batch log supplements, but does not replace, the earlier detailed per-path findings and the legacy URL batch register.


---

## Current canonical-path reconciliation — 20 December 2026

The seven-unresolved count above is the 19 December path-revalidation snapshot. A later canonical source assessment confirmed two corrections; they are no longer unresolved for the active catalogue:

| Original supplied path | Current canonical path | Current treatment |
|---|---|---|
| `google-labs-code/design-md` | [google-labs-code/design.md](https://github.com/google-labs-code/design.md) | Canonical URL corrected and retained as a design-spec format/CLI reference; original URL remains in the source record for provenance. |
| `vercel-labs/web-design-guidelines` | [vercel-labs/web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines) | Canonical guideline repository corrected and retained; the nested installable skill under `vercel-labs/agent-skills` remains a separate resource. |

**Current exact-path status: 45/50 confirmed or corrected; 5/50 remain unresolved.** The remaining exact paths are `google-labs-code/stitch-loop`, `testmu-ai/vitest-skill`, `testmu-ai/cypress-skill`, `testmu-ai/flutter-testing-skill` and `cloudflare/agents-sdk`.

The related repositories/subdirectories listed in the original report remain separate evidence and are not replacements for the five unresolved owner-supplied paths. The original seven-unresolved table above is preserved as a dated historical snapshot; the current source register and active catalogue use the corrected paths.


## Original 50-entry evidence coverage reconciliation — 20 December 2026

The source decision register now maps **all 50 original GitHub repository entries** to a specific source-review or path-revalidation report in the `technical_review_status` field. Each row also retains its relevance rating, feature/workflow mapping, decision, licence/security/maintenance notes where available, and next action.

- **45/50** supplied paths are confirmed or corrected to a canonical repository path.
- **5/50** remain unresolved at the exact supplied URL: `google-labs-code/stitch-loop`, `testmu-ai/vitest-skill`, `testmu-ai/cypress-skill`, `testmu-ai/flutter-testing-skill` and `cloudflare/agents-sdk`.
- The two corrected paths are `google-labs-code/design-md` → `google-labs-code/design.md` and `vercel-labs/web-design-guidelines` → `vercel-labs/web-interface-guidelines`.
- Evidence is mapped across technical verification batches 1, 2, 3, 5, 7 and 9, the supplemental skill-directory review, the scanner/linter candidate review and this path-revalidation report. Batch 4 is a broader security/supply-chain review, not a substitute for per-source execution testing.
- The five unresolved rows retain their original URLs and point to related parent/nested sources only where verified; no related repository is silently treated as a rename or redirect.

**Completion boundary:** source identity, relevance and source-level evidence mapping are complete for the original 50. This does not certify every skill's complete source tree, dependencies, individual licence, permission scope, network/data egress, agent-host compatibility or runtime behavior. Those deeper checks remain mandatory before adoption; controlled scanner/linter benchmarks are a separate pending gate.
