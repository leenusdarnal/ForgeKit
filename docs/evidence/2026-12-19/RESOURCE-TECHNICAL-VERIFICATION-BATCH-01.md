# Selected resource technical verification — batch 1

**Review date:** 19 December 2026  
**Scope:** Initial source-level technical verification of ten retained repositories from the owner-supplied 50-repository shortlist.  
**Baseline:** ForgeKit `main` at `dd7ebd88b8396e9ea2833595a9c2a229e8ce45a7828f4ddfc6bc654a10acda6d`.  
**Method:** GitHub repository metadata, current default-branch commit, release metadata, recursive file inventory, README, available licence files, and selected manifests/skill files.  
**Boundary:** No third-party repository was cloned, installed, executed, connected to an account, or approved for adoption. This is not a full dependency audit, legal opinion, security assessment, or runtime compatibility test.

## Summary

This batch establishes current source identity and several important adoption constraints for ten retained candidates. It does **not** complete the wider 50-repository review.

| Repository | Licence evidence | Current source signal | ForgeKit assessment |
|---|---|---|---|
| [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | Root MIT | Active; latest release `0.6.19` (3 Dec 2026); latest commit `57d90c8b288b6d87787e6451f24af6e095ef4488` | Useful lifecycle skill patterns and quality-gate examples. Claude plugin commands and install conventions are host-specific; adapt ideas, do not import wholesale. |
| [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) | Root Apache-2.0; plugin subdirectories also contain licence files | Active; pushed 18 Dec 2026; latest commit `cda82fc853026cda5cfac488ea6d931cf5c89859`; no GitHub releases | Useful examples of role-specific workflows and connector boundaries, but explicitly built for Claude Cowork/Claude Code. Plugins connect to third-party business systems and can handle sensitive business data. Not a ForgeKit dependency or portable default. |
| [anthropics/skills](https://github.com/anthropics/skills) | No root `LICENSE` found; individual skill directories contain their own licence files, including Apache-2.0 for the inspected `frontend-design` and `docx` skills | Active; pushed 17 Dec 2026; latest commit `c82f95bc9d46711013adb11f692bcd915f559ce0`; no GitHub releases | Strong examples of skill structure, but repository README describes Claude's skill system. Licence must be checked per skill and for bundled assets/dependencies; do not infer a repository-wide blanket licence. |
| [cciuffatelli/pushback](https://github.com/cciuffatelli/pushback) | Root MIT | Active; pushed 17 Dec 2026; latest commit `ce6d428c70e85f9deb04d07e133d7213e2c73cc3`; three tracked paths in the inspected tree | Small, dependency-free skill concept for one bounded challenge before following the user's decision. Potentially useful as an optional prompt pattern; its one-objection behavior is a design choice, not a universal policy. |
| [google-labs-code/design.md](https://github.com/google-labs-code/design.md) | Root Apache-2.0 | Active; latest release `0.4.0` (27 Jul 2026); latest commit `326ec860e51fce0241ce4d750df0fe880a374759` | Structured design-system context and validation are relevant to interface-design guidance. It is a private Bun/Turbo workspace with a CLI; adopting the tool would introduce a separate runtime/toolchain. Prefer documenting the format and validation concepts first. |
| [humanlayer/skills](https://github.com/humanlayer/skills) | Root MIT | Active; latest commit `4d69d20f6e9b57b4fcf0d501ccfb1be961f0f329`; no GitHub releases | Useful RPI, visual explanation and PR presentation workflows. The repository is explicitly a Claude Code skills collection; its README documents Codex invocation differences. Adapt workflow ideas and preserve agent-specific caveats. |
| [obra/superpowers](https://github.com/obra/superpowers) | Root MIT | Active; release `v7.1.0` (12 Dec 2026); latest commit `522986dabe61efd8bee711a6ffe30df679cf6195` | Broad methodology and composable skills across multiple coding-agent environments. Its package manifest declares plugin/runtime entry points; treat it as an alternative methodology, not a ForgeKit core dependency. Review its full installation/bootstrap behavior and any agent-specific extension before use. |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | Root Apache-2.0; also contains `NOTICE.md` | Active; release `ext-v1.5.6` (18 Dec 2026); latest commit `46fe6de8d5e75961bf8c950f2b6126ca9044c7a6` | Strong specialist design/UX workflow candidate, but substantially more than a portable skill: npm CLI, a multi-crate Rust workspace, platform packages, detector/engine and integrations. Review the NOTICE, dependency graph, binary provenance, network behavior and telemetry before any trial. |
| [phuryn/pm-skills](https://github.com/phuryn/pm-skills) | Root MIT | Active; release `v2.3.0` (8 Nov 2026); latest commit `9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef` | Product-management workflow examples may inform discovery/specification guidance. README describes 72 skills and 42 chained workflows across nine plugins, primarily designed for Claude Code/Cowork. Scope is specialized; do not duplicate ForgeKit's general lifecycle material. |
| [uxuiprinciples/agent-skills](https://github.com/uxuiprinciples/agent-skills) | No root `LICENSE` found in the inspected tree | Active; latest commit `87337a42ceb6d86f392f90b4e3a1318b69a189a4`; no GitHub releases | Five UX skills rely on a hosted service for enriched output. Inspected skill instructions call remote APIs with `UXUI_API_KEY`; some features require a paid plan. No licence and data-processing terms for submitted interface descriptions need verification. Keep as a discovery reference only; do not import or send project data. |

## Material findings and adoption boundaries

1. **Licence is not inherited by assumption.** Anthropic's skills repository has no root licence file at the inspected path. Individual skill folders provide their own licence files; every candidate skill, script, image and bundled asset must be checked separately before reuse.
2. **Vendor portability differs materially.** The Anthropic and HumanLayer collections are primarily Claude-oriented. README claims of compatibility or manual invocation do not prove native discovery/loading on other hosts.
3. **Hosted-service data flow matters.** Knowledge-work plugins integrate with external systems. UX/UI Principles skill examples invoke remote APIs and expose an API-key boundary. Neither is safe to treat as an offline/local-only skill.
4. **Toolchain size changes the risk profile.** Design.md uses a Bun/Turbo monorepo CLI; Impeccable includes a substantial Rust workspace, platform packages and an engine. Neither should be imported merely because its skill documentation is useful.
5. **A skill can be useful as a pattern without becoming a dependency.** Pushback, RPI, product-management workflows and design-system context may inform ForgeKit's guidance. Their behavior and host assumptions should be described, adapted and tested rather than copied wholesale.
6. **Freshness signals are not quality proof.** Repository push dates, release tags and licence metadata establish source facts only. They do not establish security, correctness, maintenance responsiveness, runtime compatibility or fitness for ForgeKit.

## Verification still required

- Inspect exact versions and dependency lockfiles for any executable candidate before a separately approved isolated trial.
- Review the full plugin/skill scripts and workflows for permissions, subprocesses, network calls, secrets handling, telemetry and data retention.
- Verify per-skill and per-asset licences where repositories do not provide a single root licence.
- Confirm host-specific loading and invocation only through controlled runtime evidence; README compatibility claims are not proof.
- Complete the remaining selected-candidate checks and then determine whether any candidate merits a fixture-based, non-blocking pilot.

## Result

This batch is an evidence update, not an adoption decision. No ForgeKit runtime, dependency, workflow, skill mirror or required CI check was changed. Existing candidate dispositions remain unchanged pending the additional verification above.
