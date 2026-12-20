# Owner-supplied 50-repository technical verification — batch 7

**Review date:** 20 December 2026  
**Scope:** Ten additional exact repositories from the owner-supplied numbered 50-repository shortlist.  
**ForgeKit baseline:** `9ca89db4ac2f17044d555901ae2eeecac493977923e683fbb7973cfdc420cf18`.  
**Method:** Public GitHub repository metadata, default-branch commit, latest release metadata where returned, README and root licence file where available.  
**Boundary:** Read-only source inspection. No repository was cloned, installed, built, executed, connected to an account or approved for adoption. This is not a full dependency audit, legal opinion, dynamic security assessment, benchmark or runtime compatibility test.

## Executive result

This batch closes ten more entries in the original shortlist. Eight exact repository pages were accessible; two exact paths returned HTTP 404 from GitHub's public repository API and remain unresolved. No similarly named project or parent repository is substituted.

| Exact source | Snapshot / status | Licence evidence | ForgeKit relevance | Decision |
|---|---|---|---:|---|
| [affaan-m/ECC](https://github.com/affaan-m/ECC) | Main `794513ac4b188d2bca645a9e44e258c89c8ba92e` (19 Dec 2026); release `v2.2.3` (1 Oct 2026); active | MIT root LICENSE | Low (1/5) | Reject from active catalogue; retain evidence-only |
| [appssemble/awesome-skill-md](https://github.com/appssemble/awesome-skill-md) | Main `233ae4f88a4ee5cd2d987911d3896246725c0d7c` (27 Oct 2026); no release observed; active | No root LICENSE found at inspected path; rights for the curated descriptions/list not established | Low (1/5) | Reject from active catalogue; retain evidence-only |
| [boburxd/broom-design](https://github.com/boburxd/broom-design) | Main `2380589c46e95c88dee3ac424326117d17ccf12f` (6 Oct 2026); release `v1.0.0` (6 Oct 2026); active | Apache-2.0 root LICENSE | Low (1/5) | Reject from active catalogue; retain evidence-only |
| [ciembor/agent-rules-books](https://github.com/ciembor/agent-rules-books) | Main `893a88a6fce3a80c565bf39ac65021b43a8b2990` (10 Sep 2026); release `v0.5` (4 May 2026); active | MIT root LICENSE; book-derived source/quotation rights are a separate question | Low (1/5) | Reject from active catalogue; retain evidence-only |
| [cloudflare/agents-sdk](https://github.com/cloudflare/agents-sdk) | Exact public repository API lookup returned 404 | Not verified | Low (1/5) | Keep unresolved; no replacement |
| [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | Main `90606af73c0848bc7d86e011a2e305c83961e0b3` (17 Dec 2026); active | MIT root LICENSE | Low (1/5) | Reject from active catalogue; retain evidence-only |
| [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | Main `c01848810e995f356b91dfcf5d1d24fa8c5dda67` (14 Dec 2026); active | MIT root LICENSE | Low (1/5) | Reject from active catalogue; retain evidence-only |
| [Eyadkelleh/awesome-skills-security](https://github.com/Eyadkelleh/awesome-skills-security) | Main `ae26985eb60c2b9e1f1b95f7af0e5c438ff85e6d` (8 Jun 2026); active | No root LICENSE found at inspected path; wordlist/payload provenance and rights remain unclear | Low (1/5) | Reject from active catalogue; retain evidence-only |
| [gathanega/planmd.id](https://github.com/gathanega/planmd.id) | Main `8d7748c04bc70fd76de9f199e2f6550e83dad883` (1 Dec 2026); active | MIT root LICENSE | Low (1/5) | Reject from active catalogue; retain evidence-only |
| [google-labs-code/stitch-loop](https://github.com/google-labs-code/stitch-loop) | Exact public repository API lookup returned 404 | Not verified | Low (1/5) | Keep unresolved; no replacement |

**Result:** eight sources received current repository snapshots and README/licence review. Two exact paths remain inaccessible. None meets the threshold to alter the active ForgeKit catalogue.

## Source-specific findings

### 1. affaan-m/ECC — broad agent-harness system

The README describes a broad agent-harness system covering skills, instincts, memory, security and research-first development, and claims support for Claude Code, Codex, OpenCode, Cursor and other environments. The inspected root licence is MIT. The repository is highly active and has a large footprint, with a recent main commit and release history.

**ForgeKit relevance:** The breadth makes it a useful optional research lead, but it overlaps multiple existing ForgeKit lifecycle and agent-guidance areas. Popularity and multi-host claims do not demonstrate safe host behavior or outcome quality.

**Risk/limit:** A harness that combines skills, hooks, memory and security controls has a much larger execution and data-access surface than a documentation-only skill. Before any future pilot, inspect every hook/script, command, permission, persistence mechanism, network call, telemetry path and provider-specific behavior at a pinned commit. Do not install the full bundle or copy its configuration wholesale.

**Decision:** Reject from the active catalogue; preserve as evidence-only.

### 2. appssemble/awesome-skill-md — broad discovery directory

The README describes a curated directory of 256 Agent Skills repositories, including official/vendor collections, individual skills and tooling. It claims entries are hand-vetted and describes support across multiple coding agents. No root LICENSE was found at the inspected path.

**ForgeKit relevance:** This is an index of third-party candidates rather than a distinct engineering method. It duplicates the discovery role of other directories and does not provide per-entry licence, maintenance, security or runtime assurance.

**Risk/limit:** The repository's own licence does not automatically cover the listed skills, their source code, descriptions, assets or dependencies. Its "hand-vetted" description is an upstream claim, not a ForgeKit verification result. No listed skill was individually audited in this batch.

**Decision:** Reject from the active catalogue; preserve as evidence-only. Do not mirror the directory or treat its entries as pre-approved.

### 3. boburxd/broom-design — consolidated UI design skill

The README describes a design skill with audit/fix/check commands, a design-system generator and checks for visual consistency, accessibility, interaction states, reduced motion and dark/light themes. It claims broad framework and agent compatibility. The root licence is Apache-2.0; the reviewed release is `v1.0.0`.

**ForgeKit relevance:** It overlaps the existing design and accessibility guidance, as well as the visual workflow now documented from Onlook and the previously reviewed Impeccable and UI/UX references. It may be a candidate for a controlled comparative fixture set, but its own command names and compatibility claims do not prove quality.

**Risk/limit:** The README recommends installation through an external `npx skills` command and describes plugin installation. Before execution, inspect installer behavior, scripts, dependencies, write scope and agent-host discovery. An audit command's report is not proof of detection accuracy; compare it against seeded good/bad UI fixtures and manually reviewed findings.

**Decision:** Reject from the active catalogue as overlapping. Keep the review evidence; do not install or import the skill.

### 4. ciembor/agent-rules-books — book-inspired agent rules

The README describes MIT-licensed rules/skills for Codex, Cursor and Claude Code, with mini/nano/full variants inspired by books on software design, refactoring, architecture, DDD, legacy code and data-intensive systems. A root MIT licence and a `v0.5` release were inspected. The last observed main commit was 10 September 2026.

**ForgeKit relevance:** The multiple context-size variants are a useful packaging idea, but ForgeKit already has concise, layered project instructions and lifecycle guides. This repository is primarily a large collection of book-inspired rule sets, not a distinct workflow standard.

**Risk/limit:** A repository-level MIT licence does not establish that every excerpt, summary, quotation, diagram or derivative representation of copyrighted books is free of third-party restrictions. Do not reproduce book passages or substantial summaries without provenance and rights review. The repository's compatibility matrix and book coverage require independent validation.

**Decision:** Reject from the active catalogue; retain as evidence-only.

### 5. cloudflare/agents-sdk — unresolved exact path

The exact owner/repository URL supplied in the original list returned HTTP 404 from GitHub's public repository API during this review.

**Decision:** Keep the original URL and unresolved status. Do not silently substitute another Cloudflare Agents repository or infer that a renamed, moved or similarly named project is the same source. If the owner supplies a corrected canonical path, assess it as a new source record.

### 6. coreyhaines31/marketingskills — domain-specific marketing skills

The README describes Agent Skills for conversion optimization, copywriting, SEO, analytics and growth engineering, with a claimed multi-agent format compatibility. The root licence is MIT and the main branch was updated 17 December 2026.

**ForgeKit relevance:** The collection is marketing-domain expertise, not general software engineering lifecycle guidance. It is useful only for a project explicitly building marketing workflows or marketing-oriented software.

**Risk/limit:** The README links to commercial training, agency and hosted products. No such services are part of the repository's MIT licence. Any use of its skills would require review of external service calls, credentials, claims and data egress. No marketing skill was individually tested.

**Decision:** Reject from the active ForgeKit catalogue; preserve as evidence-only.

### 7. DietrichGebert/ponytail — agent instruction/tooling project

The README describes a coding-agent helper intended to encourage minimal changes and a "lazy senior developer" approach. The repository metadata reports MIT, and the inspected main commit is recent.

**ForgeKit relevance:** The underlying principle—prefer the smallest correct change and avoid unnecessary code—is already present in ForgeKit's implementation and review guidance. A separate tool is not required to express that principle.

**Risk/limit:** The repository advertises a multi-agent installation path and npm package. Before any trial, inspect package contents, install/update scripts, filesystem writes, generated instruction changes and agent-specific behavior. A slogan or star count is not evidence that it reliably reduces defects or code volume.

**Decision:** Reject from the active catalogue as overlapping; preserve as evidence-only.

### 8. Eyadkelleh/awesome-skills-security — security payload and wordlist collection

The README describes a collection of security testing skills based on SecLists, including wordlists, injection payloads, patterns and web-shell material for authorised penetration testing, CTFs and security research. The latest inspected main commit is 8 June 2026. No root LICENSE was found at the inspected path.

**ForgeKit relevance:** This is a specialised offensive-security resource collection, not a general-purpose skill safety scanner or secure-development standard. Its content does not replace static review, threat modelling or controlled tests.

**Risk/limit:** Wordlists and payloads may have their own upstream provenance and licensing. Security payloads can be dual-use; do not install or run them against systems without explicit authorisation and a controlled target. No payload, script or wordlist was executed or copied.

**Decision:** Reject from the active catalogue; preserve as evidence-only. Do not treat it as a vetted security control.

### 9. gathanega/planmd.id — hosted planning application

The README describes an Indonesian-language Vibe Coding Studio that converts project ideas into PRD, AGENTS.md, skills and flow-diagram outputs. It identifies the implementation as a Vite/React/NestJS monorepo and provides a root MIT licence.

**ForgeKit relevance:** It is a product/application example rather than a reusable engineering standard. ForgeKit already has project discovery, specification and agent-instruction workflows. No distinct contribution was established.

**Risk/limit:** A hosted planning service may process project descriptions and internal requirements. Before using it, assess the deployed service's privacy, retention, export, authentication and data-processing terms separately from the repository's MIT code licence. Its README reflects a specific stack and is not a technology-neutral specification.

**Decision:** Reject from the active catalogue; preserve as evidence-only.

### 10. google-labs-code/stitch-loop — unresolved exact path

The exact owner/repository URL supplied in the original list returned HTTP 404 from GitHub's public repository API during this review.

**Decision:** Keep the exact original URL unresolved. Do not replace it with a similarly named Google Labs project or infer repository continuity without direct owner evidence.

## Cross-source conclusions

1. **Discovery directories are not trust lists.** Awesome SKILL.md and Awesome Security Skills provide candidate discovery only; individual entries still need their own provenance, licence, code, data-flow and compatibility review.
2. **Agent compatibility claims require testing.** README badges and host lists do not establish discovery, invocation, tool availability, permissions or equivalent outcomes across agents.
3. **Overlap is a legitimate rejection reason.** Broom Design, Ponytail and ECC may be interesting products, but ForgeKit should not accumulate overlapping skill bundles where the transferable principles are already covered.
4. **Licence scope is not transitive.** MIT or Apache-2.0 repository licensing does not automatically clear book-derived content, third-party wordlists, images, linked services or dependencies.
5. **404 is not a rename signal.** The exact Cloudflare and Google Labs paths remain unresolved; no parent or alternative repository has been substituted.
6. **No adoption was approved.** No third-party package, skill, CLI, Action, MCP server, browser extension, service, account or credential was installed, executed or connected.

## Register and roadmap implications

- Keep all ten entries at Low (1/5) / Reject / evidence-only, consistent with their existing ForgeKit relevance decisions.
- Enrich the source decision register with this batch's exact snapshot, licence and maintenance observations where verified.
- Keep `cloudflare/agents-sdk` and `google-labs-code/stitch-loop` unresolved with their original paths intact.
- No active catalogue URL is added or removed by this batch.
- This is one additional source-verification batch, not completion of the full 50-repository technical review. Further exact candidates remain for later batches.

## Verification limitations

The review is based on public repository metadata, README and root licence files at the recorded revisions. It does not include complete source-tree inspection, package-lock review, static analysis, dynamic execution, legal advice, runtime compatibility tests or independent outcome benchmarks. Unknowns remain blockers for any future executable adoption.
