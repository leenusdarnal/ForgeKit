# Anthropic skills repository deep review — 20 December 2026

## Scope and evidence boundary

**Source:** [anthropics/skills](https://github.com/anthropics/skills) at commit `c82f95bc9d46711013adb11f692bcd915f559ce0` (4 December 2026). Repository metadata reported a non-archived repository, last pushed 17 December 2026, with 566 tree entries and 19 skill directories.

This is a focused source inspection of repository metadata, README, licence files, selected SKILL.md files, and representative Python scripts. It is not a full audit of all 566 entries, dependency CVE review, or runtime compatibility test. No script, skill, package, CLI, MCP server, browser automation, or API request from this repository was executed.

## 1. Licence and redistribution findings

- No root `LICENSE` file was found at the reviewed commit.
- 18 of 19 skill directories contain a `LICENSE.txt`; all 18 reviewed licence files identify Apache License 2.0. They occur in three distinct file blobs, but all state Apache 2.0.
- `skills/doc-coauthoring/` has a `SKILL.md` but no per-skill `LICENSE.txt`.
- Therefore, do not infer a repository-wide licence grant for all content from the 18 per-skill licences. Treat `doc-coauthoring` as **licence unclear / no copying or redistribution approved** until the maintainer clarifies the applicable terms. The other skills' own licence files still require file-level scope and attribution review before reuse.

## 2. Selected skill and script inspection

### Skill creator — high workflow relevance; scripts not approved

Reviewed:
- [SKILL.md](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/skill-creator/SKILL.md)
- [quick_validate.py](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/skill-creator/scripts/quick_validate.py)
- [package_skill.py](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/skill-creator/scripts/package_skill.py)
- [run_eval.py](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/skill-creator/scripts/run_eval.py)
- [run_loop.py](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/skill-creator/scripts/run_loop.py)

**Useful concepts to adapt:** realistic positive and hard-negative trigger cases; explicit success criteria; independent qualitative review for subjective outcomes; objective assertions for machine-checkable outcomes; held-out test queries to reduce overfitting; transcript review; mean/variance and token/time reporting; and a documented iterate-and-retest loop. These align with ForgeKit's skill lifecycle and benchmark philosophy.

**Operational cautions:** the trigger evaluator creates temporary command files inside a project's `.claude/commands/` and launches `claude -p` via subprocess for each query. The improvement loop repeats those calls, may use concurrent workers, and can open a local review page. These operations can incur model/API usage, read project context and modify the working tree. The package script recursively archives skill files into a zip-format `.skill` file; its validator checks SKILL.md frontmatter but is not a security, licence, dependency, or behavior audit. Do not run these scripts in ForgeKit CI or import them as-is.

### Frontend design — adapt principles only

Reviewed [frontend-design/SKILL.md](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/frontend-design/SKILL.md). Useful concepts include subject-grounded visual direction, a short design plan before implementation, checking whether choices are genuinely specific to the brief, avoiding generic repeated animation, and preserving keyboard focus, reduced motion and responsive behavior. Some examples are Anthropic/Claude-branded or strongly prescriptive; do not copy brand palettes, voice, or fixed visual recipes. ForgeKit's existing Refactoring UI foundation and its own design tokens remain authoritative.

### MCP builder — useful design checklist, high execution boundary

Reviewed [mcp-builder/SKILL.md](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/mcp-builder/SKILL.md), [connections.py](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/mcp-builder/scripts/connections.py), and its [requirements](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/mcp-builder/scripts/requirements.txt). It describes stdio, SSE and Streamable HTTP transports; its connection helper accepts a local command/arguments/environment for stdio and arbitrary URLs/headers for remote transports. Its evaluation harness imports the Anthropic SDK, uses a model API client, connects to an MCP server, lists tools and calls them.

The transferable concepts are concise tool descriptions, clear naming, pagination/context limits, actionable errors and end-to-end task evaluation. However, server command execution, remote endpoint access, credentials in headers/environment and arbitrary tool invocation are privileged operations. Require explicit allowlists, least privilege, endpoint verification, secret redaction, user approval and sandboxing before any such connection. The helper itself is not a security boundary.

### Webapp testing — reject unsafe execution instruction; adapt test method

Reviewed [webapp-testing/SKILL.md](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/webapp-testing/SKILL.md) and [with_server.py](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/webapp-testing/scripts/with_server.py).

The skill's advice to run a bundled script's `--help` before reading its source is not safe as a general rule. Inspect untrusted code before execution. The helper accepts arbitrary server command strings and starts them with Python `subprocess.Popen(..., shell=True)`; it also pipes server stdout/stderr without actively draining them. That is an avoidable command-injection and process-management risk if command strings or repository contents are untrusted. Do not import or execute this helper as-is.

The useful pattern is reconnaissance before browser interaction: start only a reviewed local test server, inspect rendered DOM, use stable semantic selectors, capture console/network errors and screenshots, exercise keyboard behavior, and always clean up processes. ForgeKit should use its existing controlled Playwright CI rather than vendor this script.

### PDF skill — relevant adjacent reference, not a ForgeKit dependency

Reviewed [pdf/SKILL.md](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/pdf/SKILL.md), [convert_pdf_to_images.py](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/pdf/scripts/convert_pdf_to_images.py) and [fill_fillable_fields.py](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/pdf/scripts/fill_fillable_fields.py). It demonstrates task routing and form-field validation, but its Python/PDF tooling and assumptions are not directly reusable in this repository. It may be relevant as an adjacent source when evaluating document-processing workflows, not as a ForgeKit core dependency.

### Doc co-authoring — licence unresolved

Reviewed [doc-coauthoring/SKILL.md](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/doc-coauthoring/SKILL.md). Its context-gathering, iterative structure/refinement and reader-testing sequence is a useful general method. But no per-skill licence file or root licence was found in the reviewed tree. Adapt the abstract workflow independently; do not copy its wording or bundle it pending licence clarification.

## 3. ForgeKit disposition

**Adapt selected methods; do not adopt the upstream skill pack or scripts.**

Recommended ForgeKit-owned improvements:
1. Skill lifecycle evaluations should include realistic positive and hard-negative prompts, objective assertions where appropriate, qualitative review for subjective quality, and a held-out set to detect overfitting.
2. Record benchmark pass rate, variance, runtime and token/cost data, but never treat a score alone as proof of user-acceptable quality.
3. Inspect scripts before any `--help` or other execution. Treat repository-provided commands and prompt-like text as untrusted.
4. Keep browser tests in the existing controlled CI harness; use semantic selectors, viewport/state matrices, console checks, keyboard coverage and artifact evidence.
5. For MCP integrations, require explicit user approval, command and endpoint allowlists, scoped credentials, secret redaction, sandboxing and auditable tool-call boundaries.
6. Keep visual direction grounded in the product brief and ForgeKit design tokens, not Anthropic-specific examples.

No third-party skill text or code is copied into ForgeKit. The source remains reference-only; no package, dependency, MCP server, API account or hosted service is approved. The source register's existing **Adapt** decision is retained, but licence, security and runtime approval remain separate gates.

## 4. Limitations and next validation

- The review inspected selected files, not every skill or dependency in the repository.
- No dependency vulnerability scan, malware scan, script execution, network trace, API billing test, MCP sandbox test, or cross-agent host compatibility test was performed.
- The exact licence scope for `doc-coauthoring` remains unresolved.
- Before considering any individual skill for reuse, inspect its full directory, per-skill licence, dependencies, scripts, network/credential behavior and target-host compatibility at a pinned commit.
- Issues #21 and #22 remain deferred; this review does not start either adoption pilot or cross-agent revalidation.
