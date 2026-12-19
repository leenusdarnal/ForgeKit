# Onlook and GitHub starred-repository review

**Review date:** 20 December 2026  
**Account reviewed:** `leenusdarnal` — public GitHub stars page  
**Star inventory:** 180 repositories across six cursor-paginated pages.  
**ForgeKit baseline:** `e76f1387f6399ca0617570efa72e5f5a1891cdcb2d113d544ebec68940910bf3` (after merging PR #118).  
**Method:** Read the public Stars listing and its descriptions; collect repository metadata, current default-branch activity, release and licence signals for the strongest candidates; read selected READMEs, security notes and build/asset documentation.  
**Boundary:** The 180-entry CSV is a relevance triage, not 180 full code audits. Only the selected repositories described below received deeper source-level review. No repository was cloned, installed, executed, connected to an agent or tested at runtime.

## Executive result

The Stars page showed **180 repositories**. Every listed repository received a ForgeKit relevance rating in [the row-level triage CSV](GITHUB-STARRED-REPOSITORY-TRIAGE.csv).

| ForgeKit relevance | Count | Interpretation |
|---|---:|---|
| High (4/5) | 2 | Direct, reusable workflow value |
| Medium (3/5) | 5 | Useful supporting reference, but narrower or overlapping |
| Low–medium (2/5) | 22 | Optional discovery or project-specific utility |
| Low (1/5) | 151 | No distinct ForgeKit contribution identified |
| **Total** | **180** | Six pages of the public Stars listing |

Two repositories are recommended for the active ForgeKit resource catalogue:
1. **[onlook-dev/onlook](https://github.com/onlook-dev/onlook)** — visual design and iteration on a real running codebase.
2. **[yamadashy/repomix](https://github.com/yamadashy/repomix)** — controlled repository-context preparation for AI agents.

**[microsoft/markitdown](https://github.com/microsoft/markitdown)** is recorded as a monitored, evidence-only document-ingestion option. Its I/O and remote-service boundaries mean it should not be presented as a safe default or as a high-fidelity document converter.

The starred [emilkowalski/skills](https://github.com/emilkowalski/skills) and [punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers) were already reassessed in batch 5; they are not duplicated in the active catalogue.

## 1. Onlook — High (4/5), Adapt, active catalogue

**Repository:** [onlook-dev/onlook](https://github.com/onlook-dev/onlook)  
**Current default branch:** `main`  
**Reviewed head:** `36fa3a8c4b638fdc2d04adcfdda1ad3f86cf6e8e` (19 December 2026; signed/verified commit).  
**Latest GitHub release:** `v2.0.2`, published 19 November 2026.  
**Repository licence:** Apache-2.0 for source code.  
**Observed repository signals:** Public, not archived or disabled; about 28.4k stars and 2.2k forks at review time; main branch updated 19 December.

### Relevant product and workflow capabilities

Onlook is a local-first desktop visual editor that places a canvas over a real project and its running app. Its README describes:
- opening a Git repository or local project and starting the project's own development server;
- showing live app frames on an infinite canvas;
- comparing mobile, tablet and desktop viewports side by side;
- exploring multiple interface variations and states in parallel;
- selecting an element and asking a connected coding agent to edit the actual project;
- working on a worktree copy and exporting HTML, PNG, JPEG or PDF samples;
- connecting a user's own Claude Code or ChatGPT/Codex account rather than shipping a model.

Its current stack includes Electron, React 19, React Flow, Zustand, CodeMirror, Bun and `node-pty`. It is therefore a product/tool reference, not a technology-neutral dependency for ForgeKit.

### Concrete ForgeKit improvements

Add an optional **visual implementation and review loop** to the interface-design guidance:
1. Run the real application and capture the actual implementation, not just a mockup.
2. Compare key viewport sizes and states side by side.
3. Explore a small set of purposeful alternatives before choosing one.
4. Select individual elements and tie design feedback to the actual source component.
5. preserve before/after evidence and verify the chosen change with the project's existing tests and accessibility checks.

This can complement ForgeKit's existing design, responsive and accessibility workflows. Do not prescribe Onlook as a required tool; equivalent workflows can use browser devtools, screenshots, Playwright, a design tool or another local visual editor.

### Security, telemetry, OS and asset caveats

- Onlook's `SECURITY.md` explicitly says running a project is not an OS sandbox. The app executes development tools and code with the current user's privileges.
- The connected agent has the same reach as it does in a terminal: it can read/change the project, run commands and act on sites shown in its Frames. The security document explicitly warns that Codex's own sandbox is turned off when used through Onlook.
- A worktree copy protects the original working folder from direct edits, but it is **not** an operating-system security boundary and does not prevent an agent from reaching other accessible data.
- The official distributed app has product analytics enabled by default; the README says it can be disabled in Settings or with `STUDIO_TELEMETRY=0`. A source build asks first. Read the current privacy policy before relying on any data-handling assumptions.
- The source build guide requires macOS, Node.js 24 and Bun 1.4.2 or newer; packaging needs substantial disk space. The latest release page describes the 2.0 desktop app for macOS, while the current README also lists a Windows x64 download; Linux has no published artifact in the README. Do not infer Linux support.
- Apache-2.0 covers Onlook source code, **not every asset**. The project documents Central Icons as third-party licensed to Onlook, and its brand assets, DMG art and sounds are not included in the open-source licence. Do not copy these assets into ForgeKit.
- The source build can run without an Onlook account or cloud keys, but connecting a coding agent still uses that provider's own account and privacy terms.

**Decision:** Adapt as a high-relevance, optional visual design/review reference. Do not install it on a sensitive project without a deliberate privilege, telemetry and data-flow decision. Use disposable or otherwise trusted projects and review agent permissions first.

## 2. Repomix — Medium (3/5), Adapt, active catalogue

**Repository:** [yamadashy/repomix](https://github.com/yamadashy/repomix)  
**Reviewed head:** `036d3a703c6288e9c4a4c7380fc3939267c2d486` (19 December 2026).  
**Latest GitHub release:** `v1.19.0`, published 8 November 2026.  
**Repository and package licence:** MIT.  
**Observed repository signals:** Public, not archived; about 30k stars; main branch updated 19 December.

### Relevant capabilities

Repomix packs a repository into AI-friendly output formats. The current README/package records:
- configurable include/exclude patterns and support for `.gitignore`, `.ignore` and `.repomixignore`;
- Secretlint checks to omit files matching known credential patterns;
- Tree-sitter-based compression to reduce token volume while retaining code structure;
- output and token-count reporting;
- an optional MCP server mode;
- an MCP `--sandbox` option that confines its file tools to a workspace root, rejects absolute/host paths, and disables remote packing, skill generation and external outputs inside that mode.

### Concrete ForgeKit improvement

Update the project-context workflow with a small **context-bundle quality gate**, irrespective of which tool is used:
- define an allowlist or purposeful include set rather than packaging everything blindly;
- respect ignore files and exclude dependencies, build outputs, generated files, credentials and unrelated data;
- record source commit, selected paths, exclusions, output format and token/size budget;
- run secret detection, then manually review the resulting bundle before it is sent to a model or external service;
- treat the bundle as untrusted project content and preserve enough provenance to reproduce it.

The tool is a useful example of a possible implementation, not a required ForgeKit dependency.

### Security limitations

- Secretlint detects known credential patterns; it cannot prove that all secrets or sensitive data are absent. A human review remains necessary.
- The MCP sandbox is a tool-level path boundary documented by Repomix; it is not proof that the complete process is an OS/container sandbox.
- Bundling source code can transfer proprietary logic, private data, credentials missed by detectors, customer examples or internal documentation to an external model. The decision to transmit the output is separate from generating it.
- No package, MCP server or CLI command was installed or executed in this review.

**Decision:** Adapt and include as an optional context-preparation reference. ForgeKit should describe the safety and evidence requirements independently of Repomix.

## 3. MarkItDown — Low–medium (2/5), Monitor, evidence-only

**Repository:** [microsoft/markitdown](https://github.com/microsoft/markitdown)  
**Reviewed head:** `3ad018d01cdd2227f8e0942c18b199df547503b5` (14 December 2026).  
**Latest GitHub release:** `v0.1.10`, published 3 December 2026.  
**Licence:** MIT.  
**Purpose:** Convert PDF, Word, PowerPoint, Excel, HTML, images, audio, ZIP, EPUB and other formats into Markdown for LLM/text-analysis pipelines.

### Potential contribution

It is a possible reference for converting heterogeneous project inputs into a text representation that agents can inspect. It supports optional plugins, including OCR-related extensions.

### Limitations and decision

- The README says it is designed for text-analysis consumption, not high-fidelity conversion for human reading.
- The tool performs I/O with the privileges of the calling process. Its README advises sanitising untrusted inputs and calling the narrowest conversion method.
- Image captioning and speech transcription rely on web-hosted services; optional plugins add more code and data-flow paths. Plugins are disabled by default.
- Python/runtime and dependency requirements make it a specific implementation choice rather than a ForgeKit-wide standard.

**Decision:** Monitor as evidence-only. If a project needs document ingestion, compare it against local/offline converters, OCR tools and representative fixtures; record whether content leaves the machine and measure extraction quality. Do not add it as a default dependency or claim the output is faithful.

## 4. Other starred repositories worth noting

These did not meet the threshold for active ForgeKit catalogue inclusion, but they may be useful in other product categories or as optional discovery leads:

| Repository | Star-list triage | Why it stood out | Why it is not an active ForgeKit source |
|---|---:|---|---|
| [penpot/penpot](https://github.com/penpot/penpot) | Medium (3/5) | Open-source collaborative product-design platform; MPL-2.0; active repository. | A product/tool rather than a distinct engineering method; consider it as a design collaboration option, not a ForgeKit requirement. |
| [tldraw/tldraw](https://github.com/tldraw/tldraw) | Low–medium (2/5) | Infinite-canvas SDK may inspire visual planning and workflow surfaces. | React-specific; GitHub repository metadata reports `NOASSERTION` for licence. Do not copy or adopt without resolving current SDK terms. |
| [owasp-modsecurity/ModSecurity](https://github.com/owasp-modsecurity/ModSecurity) | Medium (3/5) | Apache-2.0 WAF engine with active updates; useful defence-in-depth example. | A WAF is not a replacement for secure coding, tests or application-level threat modelling; keep as a specialist option. |
| [thedaviddias/Front-End-Performance-Checklist](https://github.com/thedaviddias/Front-End-Performance-Checklist) | Medium (3/5) | Potentially actionable performance checklist. | Check current maintenance and overlap with ForgeKit's performance guidance before inclusion. |
| [donnemartin/system-design-primer](https://github.com/donnemartin/system-design-primer) | Medium (3/5) | Broad system-design explanations and trade-off material. | Mostly learning/background content; existing ForgeKit architecture guidance is more project-lifecycle oriented. |
| [browser-use/browser-use](https://github.com/browser-use/browser-use) | Low (1/5) | Browser automation for agents. | Current project description emphasises stealth and bot-wall performance; ForgeKit should prefer authorised, transparent browser automation and explicit access controls. |
| [Armur-Ai/Pentest-Swarm-AI](https://github.com/Armur-Ai/Pentest-Swarm-AI) | Low–medium (2/5) | Autonomous testing and verification concept. | Alpha, AGPL-3.0 and security-sensitive; not a default integration or a replacement for controlled authorised testing. |
| [engineer-man/piston](https://github.com/engineer-man/piston) | Low–medium (2/5) | Code-execution service could be a reference for isolated evaluation. | Last observed push was July 2026; no sandbox guarantee or runtime assurance established by this triage. |
| [coollabsio/coolify](https://github.com/coollabsio/coolify) | Low–medium (2/5) | Self-hosted deployment product. | Hosting choice, not a general engineering method; ForgeKit should remain provider-neutral. |
| [Dokploy/dokploy](https://github.com/Dokploy/dokploy) | Low–medium (2/5) | Self-hosted deployment product. | Repository API reports `NOASSERTION` for the root licence; do not assume permissive terms. |

### Useful outside ForgeKit's scope

A few stars appear more directly relevant to separate product areas:
- [cjpais/Handy](https://github.com/cjpais/Handy) — MIT-licensed offline speech-to-text application.
- [ArtefactApp/Artefact](https://github.com/ArtefactApp/Artefact) — Apache-2.0 offline Android PDF/document editor; a potential comparator for PDF/product research.
- [VERT-sh/VERT](https://github.com/VERT-sh/VERT) — local file-conversion product under AGPL-3.0; useful for capability comparison, but do not copy code without evaluating AGPL obligations.
- [threlte/threlte](https://github.com/threlte/threlte) — MIT-licensed Svelte 3D framework; relevant only when the target project is a Svelte/Three.js application.
- [Naamche-Labs/kriti](https://github.com/Naamche-Labs/kriti) — MIT Nepali ASR model; a specialised language/speech research lead, not a ForgeKit engineering source.

These are not recommended ForgeKit dependencies.

## 5. Stale, broad or unsuitable items

- `sveltejs/svelte-devtools` explicitly says it is deprecated; it should not be promoted as a current tool.
- `omacom/omakub` describes itself as retired.
- `melt-ui/melt-ui` returned HTTP 404 from the public repository API; keep the starred record as history, not as an active resource link.
- Broad directories such as `awesome-selfhosted`, `awesome-security`, `awesome-cybersecurity-blueteam`, `awesome-actions`, `public-apis`, `awesome-nodejs`, `awesome-svelte` and general learning-resource collections are low-signal for ForgeKit. A directory entry is not an endorsement of a listed project.
- The two `fsociety` repositories are different owners/repositories, not duplicate URLs; both are security-tool collections and remain outside ForgeKit's active sources.
- Many stars are platform/framework libraries (Android, Svelte, React, Node, Go, Kotlin, Rust, Tailwind, music/media apps) and are useful only after a project has already selected that stack.

## 6. Catalogue and evidence reconciliation

- The public Stars page contained 180 entries; all 180 are rated in `GITHUB-STARRED-REPOSITORY-TRIAGE.csv`.
- The detailed technical review covers Onlook, Repomix and MarkItDown; Penpot, tldraw and selected other products received metadata/licence-level triage only.
- Add Onlook as High (4/5), Adapt, active catalogue.
- Promote the existing Repomix register row from Reject/Low to Medium (3/5), Adapt, active catalogue.
- Add MarkItDown as Low–medium (2/5), Monitor, evidence-only.
- The previously assessed Emil Kowalski skills and Awesome MCP Servers entries remain as recorded in batch 5.
- No third-party app, package, skill, browser tool, MCP server, model, credential, service or integration was installed, executed or connected.
- No individual project listed inside an Awesome directory was approved by virtue of its listing.

## Final recommendation

Use Onlook and Repomix as optional references for two missing-but-useful workflow patterns: visual iteration against the real application and safe, reproducible preparation of codebase context. Keep MarkItDown as a monitored conversion option only. Do not turn the rest of the starred list into ForgeKit dependencies; most entries are unrelated, stack-specific, broad directories or tools requiring separate security and licence review.
