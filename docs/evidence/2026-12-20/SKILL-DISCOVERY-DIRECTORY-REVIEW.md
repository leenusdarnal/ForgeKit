# Supplemental source-level review — three skill discovery directories

**Review date:** 20 December 2026  
**Scope:** Three remaining discovery-directory resources from the owner-supplied 50-repository list: Agentic Awesome Skills, VoltAgent's Awesome Agent Skills directory, and Heilcheng's Agent Skill Index.  
**Method:** Public GitHub repository metadata, default-branch commit, latest release metadata, README, root licence, contribution guidance and selected AAS Core documentation/manifests.  
**Boundary:** Read-only source inspection. No repository was cloned, installed, built, executed, connected to an account or approved for adoption. This is not a full per-skill audit, dependency audit, legal opinion, dynamic security assessment or agent-host compatibility test.

## Executive decision

All three sources are **Low ForgeKit relevance (1/5), Reject from the active catalogue, evidence-only**. They primarily aggregate links to third-party skills, which duplicates the discovery role of other directories and adds no distinct engineering method or control that ForgeKit needs. Their repository-level licences do not license the third-party skills they list.

AAS Core contains a potentially useful plan-preview and explicit skill-selection evidence pattern, but its own documentation makes clear that structural and identity validation does not certify semantic fit, compatibility, operational safety or safety to apply. Its local MCP/catalogue architecture is also substantially larger than ForgeKit's guide-first reference scope. No ForgeKit feature or dependency change is recommended from this review.

## Source snapshots

| Source | Snapshot and repository signals | Licence evidence | ForgeKit disposition |
|---|---|---|---|
| [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) | Public, not archived; default branch `main`; head `8d8669e867541f05c3f4de63ccd7d3a15f497452` (19 Dec 2026, verified commit); release `v22.8.0` (19 Dec 2026); repository size 553,142 KB; 3,873+ skills stated in README; 52,165 stars and 7,597 forks at review time. | Root MIT for code; `LICENSE-CONTENT` states original non-code writing is CC BY 4.0; imported skills retain upstream terms and attributions. | **Low (1/5), Reject/evidence-only.** Large third-party catalogue; no wholesale import or integration. |
| [VoltAgent/claude-code-skills](https://github.com/VoltAgent/claude-code-skills) (the original `VoltAgent/awesome-agent-skills` path redirects here) | Public, not archived; default branch `main`; head `5bf3e6921d9067e6245488203f15d9c342c04844` (15 Dec 2026, verified commit); no GitHub release returned; repository size 1,577 KB; README claims 1,497+ skills; 38,239 stars, 4,529 forks and 75 open issues at review time. | Root MIT covers the directory's own material; each linked skill remains under its own source terms. | **Low (1/5), Reject/evidence-only.** Link index only; no distinct ForgeKit workflow or assurance. |
| [heilcheng/awesome-agent-skills](https://github.com/heilcheng/awesome-agent-skills) | Public, not archived; default branch `main`; head `e683b1a8632cf7b30642161528c27d74ef63c973` (24 Nov 2026, unsigned); last repository push reported 14 Dec 2026; no GitHub release returned; repository size 2,441 KB; 6,516 stars, 979 forks and 436 open issues at review time. | Root MIT covers the directory's own material; linked skills and assets have separate licences and terms. | **Low (1/5), Reject/evidence-only.** Broad directory and tutorial index; no unique ForgeKit contribution. |

Counts and popularity figures are snapshots, not evidence of safety, quality or maintenance responsiveness.

## 1. Agentic Awesome Skills (AAS)

### What it provides

The repository describes a library of 3,873+ installable skills and an AAS Core layer for local catalogue discovery, agent-owned selection, stack validation and plan preview. The reviewed release is `v22.8.0`; the root `package.json` declares a private `aas_core` package at version 22.8.0 and a dual-use content policy. The manifest exposes a large toolchain of Node and Python scripts for catalogue generation, validation, security checks, release workflows, maintenance and application/plugin builds.

The project has explicit source and contribution controls. Its contribution guidance requires external imports to identify the source repository, source type, licence and licence source, and requires retained upstream notices. Ordinary intake excludes executable scripts and symlinks unless maintainers review them through a separate path. These are useful curation controls, but they do not make the entire third-party catalogue trusted.

### Licence and provenance boundary

The root MIT licence applies to original code. `LICENSE-CONTENT` separately states that original non-code writing is CC BY 4.0. Imported skills retain upstream licences and attribution requirements. The repository's own licence therefore does not grant rights to redistribute every skill in the catalogue.

The README registry header records 3,873 skills and release 22.8.0, while the GitHub repository description still says 3,823+. Treat the live registry and repository description as independently maintained metadata, not a single consistent count.

### AAS Core trust and privacy boundaries

The Core documentation says the local MCP is read-only for catalogue search, composition and evidence; the agent chooses the skill IDs, and the Core records and validates the selection. A manifest can be reviewed and passed through a `plan` command before any skill changes. However:

- Structural and identity validity does not certify semantic fit, host compatibility, setup correctness, operational safety or safety to apply.
- The current catalogue does not impose a semantic policy that favours a small stack; the manifest's technical maximum is 128 skills.
- Apply and recovery are described as experimental.
- Selection evidence can record search queries verbatim. The documentation explicitly warns users to keep secrets and private project content out of those queries.
- The full local setup includes a Node/Python toolchain, local MCP configuration, client/CLI persistence, cache and backup paths. Configuration changes require an approval digest, but this does not remove the need to inspect the proposed host configuration and local effects.

**ForgeKit fit:** A manifest plus preview-before-write pattern could be useful in a future skill-selection product. ForgeKit's present scope is a guide-first engineering repository and already requires pinned provenance, human review and explicit approval before external adoption. Adding AAS Core or mirroring its full catalogue would create a separate product and supply-chain surface without a demonstrated requirement.

**Decision:** Reject from the active catalogue; retain as evidence-only. If a future ForgeKit feature introduces skill-stack selection, consider the narrow ideas of exact source IDs, immutable catalogue pins, a reviewable manifest and a no-write plan preview. Do not import AAS Core or its skill catalogue as a dependency.

## 2. VoltAgent Awesome Agent Skills

### What it provides

The repository is a curated link list. Its contribution guide says skills live in their own repositories and entries should be links with a short description. It asks for a public repository with a working skill and documentation, author/organisation prefix, a short description and evidence of real community usage; it says submissions are reviewed and may be declined.

The README advertises more than 1,497 skills and lists a wide range of vendor and community sections. It also displays commercial sponsors, including testing-cloud, crawling and search services. The README's use of "official" is a classification claim that must be checked against each upstream owner's own publication; it is not a security or compatibility certification.

### Licence and risk boundary

The root MIT licence covers the directory's own material, not the code, instructions, assets, dependencies or hosted services of linked projects. The repository has no release tag and the inspected root has no package manifest; its primary artifact is the index itself. A high number of links does not establish that each destination remains live, licensed, safe or genuinely compatible with every advertised agent.

The repository's curation requirements are a useful quality filter, but community usage and editorial acceptance are not substitutes for per-skill provenance, code/instruction review, permission analysis, data-flow review or host testing. Sponsor placement also means users should distinguish editorial categories from endorsements.

**ForgeKit fit:** Discovery-only. ForgeKit already has a smaller relevance-filtered catalogue and a per-source decision register. Adding another broad directory would increase duplication without improving verification.

**Decision:** Reject from the active catalogue; preserve the exact source and redirect evidence in the audit record. Do not bulk-import or mirror its entries.

## 3. Heilcheng Agent Skill Index

### What it provides

The README describes a community-curated multilingual directory of Agent Skills, tutorials and guides. It points users to third-party marketplaces and leaderboards, including SkillsMP and skills.sh, and documents installation through the Vercel Skills CLI. It links to official/vendor and community collections across many domains.

The repository is a static index rather than a distinct skill runtime: no root `package.json` or GitHub release was found at the inspected paths. Its README includes a multi-agent compatibility table, but the presence of a link in that table does not demonstrate that the listed skills have been loaded, invoked or tested on those hosts.

### Licence and risk boundary

The root MIT licence covers the index repository's own content. It does not automatically license third-party skills, screenshots, logos, linked repositories or marketplace content. Its recommendation to use external marketplaces and an installer CLI is a discovery pathway, not a safety guarantee.

The README's description of skills as "instructions, not code" understates their operational risk: instructions can direct an agent to run commands, use tools, access files, call APIs or transmit data, depending on the host's permissions. A plain-text file is not necessarily inert.

The latest commit returned by the API was an unsigned automated translation/website-data sync dated 24 November, while the repository push timestamp was 14 December. No release was returned. These are maintenance observations only; they do not establish whether human review or issue handling is effective.

**ForgeKit fit:** Discovery-only. The index duplicates the role of VoltAgent and AAS and points onward to marketplaces and installers. It does not add a unique engineering workflow or control.

**Decision:** Reject from the active catalogue; retain as evidence-only.

## Cross-source conclusions

1. **Directory licence is not skill licence.** MIT on an index repository does not clear any linked skill, script, asset, dependency or hosted service.
2. **Curation is not security review.** A minimum submission bar, popularity, vendor label or "official" heading does not establish benign instructions or safe tool permissions.
3. **Compatibility claims need host-level evidence.** Directory tables and SKILL.md format compliance do not prove discovery, invocation, tool availability, execution or equivalent outcomes.
4. **AAS Core is a product, not just a directory.** Its read-only selection boundary and preview plan are interesting, but the full toolchain, local MCP setup, evidence sidecar and experimental apply/recovery are outside ForgeKit's current scope.
5. **No active catalogue change is justified.** The three sources remain Low (1/5), Reject, evidence-only, consistent with the current decision register and pruning manifest.

## Reconciliation and next action

- The three exact sources were already present in the original 50-repository collection and current source decision register.
- Current rows remain evidence-only/Low (1/5); this report adds current source snapshots and operational/licence detail without changing their dispositions.
- No URL is added to or removed from the active 149-source catalogue by this review.
- No skill, package, MCP server, plugin, Action, browser extension, account or hosted service was installed, executed or connected.
- The remaining work is not more directory discovery. It is completion of exact-source verification for the other numbered repositories where evidence is partial, followed by separately approved, pinned, isolated fixture benchmarks for selected scanner/linter candidates.
