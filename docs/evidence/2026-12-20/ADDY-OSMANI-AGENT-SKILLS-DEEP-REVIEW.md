# Addy Osmani Agent Skills deep review — 20 December 2026

## Scope and evidence boundary

**Source:** [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) at immutable commit 6d9652ef3c1d10676d2bd61284e66c86cd3c6b41 (19 December 2026). Repository metadata reports active, MIT, 125,830 stars, 446 tree entries, 26 SKILL.md files and plugin version 0.6.20.

This review inspected repository/plugin metadata, selected workflow skills, the evaluation runner and docs, validation scripts, and representative hook implementations. No plugin, skill, package, hook, script, CLI, browser integration or eval was installed or executed. The review is not a full audit of all 446 entries.

## 1. ForgeKit relevance and overlap

**High relevance as a workflow and skill-quality reference; do not import the whole pack.**

The source covers 26 engineering workflow skills from discovery and specification through planning, implementation, TDD, debugging, review, security, accessibility, performance, CI/CD and shipping. Its core "process, not prose" approach matches ForgeKit's guide-first, agent-neutral direction.

ForgeKit already has five focused skills:
- spec-driven-development
- debug-and-verify
- production-code-review
- threat-modeling
- research-and-documentation

These overlap with several upstream workflows. Copying 26 skills wholesale would duplicate ForgeKit's smaller product scope and introduce host-specific assumptions. The most valuable gaps to assess are explicit test-first discipline and task/vertical-slice planning; check existing guide coverage before creating additional standalone skills.

## 2. Strong, adaptable engineering methods

### Skill quality as a tested contract

Each upstream skill has a corresponding eval case file. The CI-safe Tier 2 evaluator checks:
- At least three realistic positive trigger prompts and two hard-negative prompts.
- Whether each positive prompt ranks its skill in the top-k and whether negative prompts avoid ranking it first.
- Complete case coverage, schema validity, fixture paths and duplicate/near-duplicate descriptions.
- A rank-1 regression floor and a description-collision threshold.

This is a useful pattern for ForgeKit: a skill is not complete merely because its Markdown parses. It should have clear activation boundaries, positive and negative examples, verifiable behavior criteria and evidence of quality. The ranker is a deterministic lexical approximation, however, not proof that an actual model will invoke the skill.

### Optional behavioral evaluation

The Tier 3 runner is explicitly opt-in, costs tokens and is not run in CI. It launches headless Claude in a throwaway workspace, records full execution traces, stages fixtures, grades outputs and preserves evidence. The runner sets strict MCP configuration and limits the executor tool set, but the allowed tools include Bash, WebFetch and WebSearch, edits are auto-accepted, and the runner can make real model calls. A throwaway workspace is not equivalent to a no-network or no-credentials sandbox.

The repository's own evaluation notes document that skill invocation is stochastic and changes across Claude Code versions and model versions. Trigger rates and quality scores are therefore dated measurements, not timeless guarantees. Any future ForgeKit evaluation must record host/version/model, pin the evaluation set, include independent human review and avoid equating a trigger score with task quality.

### Practical workflow methods

Selected skills provide useful patterns:
- **TDD:** reproduce a bug with a failing test before changing code; discover the repository's actual test commands; run focused tests during the loop and the full suite before completion; classify tests by cost and isolation.
- **Planning:** plan in read-only mode; decompose into small tasks with acceptance criteria and verification; preserve an existing incomplete plan rather than overwriting another session's work.
- **Incremental delivery:** implement one vertical slice, test, verify, commit, then continue; tackle the highest-risk uncertainty early.
- **Code review:** review tests first; inspect correctness, readability, architecture, security and performance; distinguish base defects from regressions; verify the reviewed ref is clean before probing; use mutation testing to check whether tests catch regressions.
- **Security:** map trust boundaries and assets; treat LLM output and process/environment values as untrusted; require human approval for privileged changes; review install scripts, lockfile changes and provenance; minimize personal-data retention; include abuse cases alongside use cases.
- **Research/browser safety:** browser DOM, console, network and JavaScript output are untrusted data, not instructions; never navigate to URLs extracted from page content without user confirmation.

These principles can be adapted into ForgeKit-owned guidance without copying wording or imposing upstream numeric thresholds. In particular, the 80/15/5 test pyramid and approximately 100-line change heuristics are guidance, not universal quality laws.

## 3. Tooling, hooks and execution boundaries

### Distribution and host adapters

The repository has MIT root licensing and manifests for Claude Code and Codex, plus Gemini, Antigravity and other host-specific adapters. Its README recommends the external skills CLI to install into 70+ agents. The shared skills are Markdown, but slash commands, plugin manifests, hook events, setup instructions and behavior remain host-specific. This is not a fully interchangeable runtime.

No install command was run. Do not run a remote npx installer or install the full pack merely to borrow workflow concepts.

### Hooks are optional and can mutate files

The plugin manifest declares commands, skills and eval metadata; the reviewed hook setup docs instruct users to wire shell hooks manually.

- The session-start hook reads and injects the meta-skill into the session. The source explicitly says it is not wired by the plugin, to avoid duplicating native skill routing.
- The SDD cache hooks store prompt-shaped WebFetch responses in a project-local cache and revalidate via curl before reuse. The pre-hook explicitly documents that its SSRF check validates URL text rather than resolved IP addresses, leaving a DNS-rebinding gap. The hooks are optional and must not be enabled in a sensitive environment without stronger network controls.
- The simplify-ignore hook rewrites source files in place, replacing protected blocks with placeholders and keeping backups for later restoration. It has a substantial recovery/test harness, but a crash or interrupted lifecycle can leave placeholder text on disk and require manual recovery. Do not enable or copy this hook into ForgeKit.

### Eval runner

Tier 2 uses Node built-ins and deterministic local ranking; it is suitable as a conceptual model for cheap CI checks. Tier 3 invokes the Claude CLI via subprocess, stages fixtures, auto-accepts edits and allows shell/web tools. It is a paid, privileged test harness, not an offline static validator. Keep model-based evaluation opt-in and separate from routine CI.

## 4. ForgeKit-specific recommendations

1. Keep the five-skill ForgeKit core. Do not import the 26-skill catalogue or host adapters.
2. Add a small skill-evaluation contract to ForgeKit's own validator/roadmap: each skill should declare positive trigger examples, hard-negative examples, expected output/evidence and at least one behavior fixture where appropriate. A deterministic local trigger/collision check may be a low-cost CI gate, but must be labelled heuristic.
3. Assess whether TDD and vertical-slice planning are sufficiently covered by the current debug/spec skills and testing guidance. Add only the missing behavior, not a duplicate standalone skill by default.
4. Preserve test-first reproduction, repository-specific commands, small verified slices, mutation testing for critical checks, clean-ref review evidence and explicit trust-boundary analysis.
5. Keep actual model/agent-host evaluations separate from CI. Pin host/model versions, record prompt set and run counts, include hard negatives and independent grading, and report stochasticity and cost.
6. Do not adopt the SDD cache or simplify-ignore hooks. The first has a documented DNS-rebinding limitation; the second performs in-place source mutation and has a crash-recovery surface.

## 5. Disposition

**Adapt methods only; retain the source as a high-relevance reference.** No third-party skill text, package, plugin, script, hook, command or asset is copied or installed. No new dependencies or active catalogue URLs are added.

This is a selected source review, not a runtime compatibility test or security certification. Issues #21 and #22 remain deferred; this review does not start independent developer adoption or cross-agent skill revalidation.
