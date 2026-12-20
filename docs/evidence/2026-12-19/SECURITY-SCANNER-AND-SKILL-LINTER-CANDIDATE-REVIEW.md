# Security scanner and skill-linter candidate review

**Review date:** 19 December 2026  
**Scope:** Read-only review of selected candidates from the owner-supplied AI and product-engineering resource collection.  
**Status:** Source-level assessment complete; no third-party code installed or executed. Runtime accuracy, false-positive/false-negative rates and performance remain untested.

## Executive decision

Do not add a scanner, linter, skill, package or CI gate to ForgeKit yet.

The first controlled benchmark should compare **Razin 1.6.0** with **SkillClash** using identical synthetic fixtures. Razin has a small declared runtime dependency set, deterministic static findings, an MIT licence and PyPI provenance for its published release. SkillClash's GitHub source declares an MIT-licensed, zero-dependency Node CLI, but its regex-based coverage, token-estimation behavior and GitHub Action input handling need careful verification; npm publication was not independently confirmed. **NVIDIA SkillSpector 2.14.0** is a broader secondary comparator, but its dependency and data-egress footprint is substantially larger. **agents-md-kit** is a possible document-quality linter, not a security scanner; its rules need a false-positive assessment against ForgeKit's actual skill conventions. The **awesome-skills-security** repository is a content collection, not a scanner, and has unresolved licensing concerns.

This review is not a security certification or a recommendation to trust any tool. Scanner output must not be treated as proof that a skill is safe.

## 1. Candidate comparison

| Candidate | Actual role | Licence / runtime | Source-level strengths | Material limitations |
|---|---|---|---|---|
| [Razin](https://github.com/theinfosecguy/razin) | Static scanner for `SKILL.md` agent skills | MIT; Python >=3.12; runtime dependencies declared as PyYAML and Rich | Deterministic local reports; does not execute scanned skills; 34 documented rule IDs across document/MCP and whole-package analysis; supports JSON, CSV and SARIF, severity/priority gates and coverage reporting | Static analysis cannot establish runtime behaviour; gate thresholds and rule overrides need calibration; the optional sandbox-artifact workflow is simulation-only, not an actual sandbox; repository README release note was stale at review time |
| [NVIDIA SkillSpector](https://github.com/NVIDIA/SkillSpector) | Broad security scanner for agent skills and plugins | Apache-2.0; Python >=3.12,<3.16; substantial Python dependency graph including YARA, Tree-sitter, LangGraph/LangChain, provider SDKs and AWS SDK | Wide documented pattern coverage; AST/YARA and static checks; resource bounds; JSON/Markdown/SARIF; non-root Docker image and read-only scan-mount guidance | Optional LLM mode sends eligible file contents to a configured provider; even static scans can send dependency names/versions to OSV.dev unless an offline snapshot is configured; native YARA wheel availability is narrower than the declared interpreter range; latest PyPI release had no provenance at review time |
| [agents-md-kit](https://github.com/reaatech/agents-md-kit) | AGENTS.md/SKILL.md parser, validator, linter and scaffolder | MIT packages; Node >=22; pnpm monorepo | Separate parser, validator and linter packages; 18 documented lint rules; console/JSON/HTML/Markdown reports; CI-friendly exit codes | Several rules encode one particular agent/MCP template (required MCP tools, confidence threshold, observability and PII wording); these may not fit ForgeKit's skill contract; root package is private; use only individually published packages and exact versions if evaluated |
| [SkillClash](https://github.com/iamtatenda/skillclash) | Static `SKILL.md` analyzer: security patterns, routing collisions, token estimates and a five-host metadata/directory matrix | MIT; repository package manifest v0.1.0; Node >=20; no declared runtime dependencies | Local CLI; JSON/SARIF; fixture tests; reads skill files rather than executing them | Security checks are regex/frontmatter heuristics, not semantic or runtime analysis; README overstates BM25 use (collision path is TF-IDF/cosine); token budget uses characters/4 and `includeBody:false` still includes body in totals; compatibility checks are static only; composite Action interpolates inputs into shell scripts and needs dedicated review; npm publication/provenance not confirmed |
| [Awesome Security Skills](https://github.com/Eyadkelleh/awesome-skills-security) | Collection of seven security-testing skills and reference payloads | No repository-level `LICENSE` file was found at the expected path during this review; contains SecLists-derived and other third-party content | Useful as a discovery pointer for authorized security education and controlled testing | Not a scanner or quality gate; includes payloads, password lists and web-shell material; per-file provenance and reuse rights are not established. Do not import into ForgeKit. |

## 2. Razin — first candidate for fixture testing

The repository's current `pyproject.toml` declares version **1.6.0**, Python **>=3.12**, and only two runtime dependencies: `PyYAML>=6.0.2` and `rich>=13.7.1`. Its root `LICENSE` is MIT.

The official [PyPI release history](https://pypi.org/project/razin/) records version 1.6.0 as published on 11 November 2026. PyPI reports provenance for both release files and lists the source archive SHA-256 as:

`d19b1568ca623cf6cd7fd02982edc988f82f62aea7ec689574a8c45bc0e48b1c`

The repository README still says PyPI provides 1.5.0 and describes 1.6.0 as not yet published. That statement is stale against the current PyPI release record. Pin a published version and verify its provenance/checksum rather than relying on an unpinned Git branch.

The current detector documentation describes 34 public rule IDs: 24 document/MCP rules and 10 whole-package analysis rules. It separates malicious evidence, review-required signals, capability-only findings and incomplete analysis. Coverage is reported independently from severity; an incomplete scan must not be interpreted as a clean scan.

Razin's [CI guidance](https://theinfosecguy.github.io/razin/ci-and-exit-codes/) supports `--fail-on` and `--fail-on-score`. Its `audit` profile is non-blocking even when fail flags are supplied. Rule-disable and rule-override configuration can alter gate behavior, so any future policy must record the exact configuration used.

**Important sandbox correction:** the [sandbox-verification documentation](https://theinfosecguy.github.io/razin/sandbox-verification/) explicitly states that v1 is simulation-only. It does not start a process, container, VM, shell or network connection and provides no runtime isolation or dynamic evidence. ForgeKit must not describe this feature as sandbox execution.

**Disposition:** use Razin 1.6.0 as the first candidate in a non-blocking, isolated fixture benchmark. Do not add it to required CI until benchmark results are independently reviewed.

## 3. NVIDIA SkillSpector — broader comparator, higher operational cost

The current repository and PyPI package identify **2.14.0**, published 15 December 2026, under Apache-2.0. PyPI metadata declares Python >=3.12,<3.16. The release page currently reports no PyPI provenance for this version; require immutable artifact verification and dependency pinning before any test installation.

The package has a larger runtime dependency surface than Razin: YARA and Tree-sitter packages, LangGraph/LangChain packages, several LLM provider SDKs, AWS SDK components and supporting libraries. The README notes that prebuilt `yara-python` wheels are available for CPython 3.12/3.13 but not 3.14/3.15 on the documented platforms; native builds may be required. Do not infer wheel compatibility from the package's Python version range alone.

The project documents 71 vulnerability patterns across 17 categories in its README/PyPI metadata, while NVIDIA's hosted scanning guide describes 68 patterns. This documentation discrepancy should be resolved against a pinned release before relying on a claimed pattern count.

The [trust model and data-egress notes](https://github.com/NVIDIA/SkillSpector#trust-model-and-data-egress) are material:

- Scanned skills are not executed; analysis is static, with optional LLM evaluation.
- LLM analysis is enabled by default in the documented standard flow and sends analyzer-eligible file contents to the configured provider. Use the documented static-only mode (`--no-llm`) to avoid sending file contents to a model.
- Static analysis can still send dependency names and versions to OSV.dev. Configure the documented offline OSV snapshot if the test must make no external requests.
- SkillSpector says it is defense-in-depth, not a sandbox.

The project documents deterministic resource ceilings for bundle discovery, nested archives, YAML parsing and analysis work. Its Dockerfile pins the base image by digest and runs as a non-root user; the README shows a read-only scan mount. These are useful controls, but they do not replace ForgeKit's own isolation and outbound-network policy.

**Disposition:** include SkillSpector as a secondary benchmark comparator only when the test environment can disable LLM submission and use offline OSV data. Do not make it ForgeKit's default scanner or CI gate at this stage.

## 4. agents-md-kit — document linting, not security scanning

The root project is a private monorepo (`private: true`, root version `0.1.0`) with independently published `@reaatech/agents-markdown-*` packages. The linter and validator package manifests reviewed here each declare version **1.0.1**, MIT, and workspace dependencies on the core and parser packages. The root project declares Node >=22 and pnpm 10.22.0.

The documented 18 rules span style, content and best-practice checks. Examples include heading order, code-block language, placeholder text, broken skill references, duplicate skill IDs, required section headings, PII wording, confidence thresholds, MCP input schemas and observability language.

Several requirements are opinionated. For example, the documented `SKILL.md` profile expects sections for MCP tools, usage examples, error handling and security considerations, while `AGENTS.md` expectations include MCP integration, confidence thresholds and observability. ForgeKit should not adopt those rules wholesale without testing its own files. A tool that flags every intentional difference from its template would create noisy CI and encourage meaningless boilerplate.

The npm package README also carries a “Pre-1.0 — APIs may change” warning despite showing package version 1.0.1. Treat this as upstream release-documentation drift and pin exact package versions during any trial.

**Disposition:** compare the individual linter/validator packages against ForgeKit's existing skill metadata and repository validator. Measure false positives and duplicate coverage before considering optional use. Do not install the monorepo root or its MCP server as part of this review.


## 5. SkillClash — additional lightweight candidate

The exact [iamtatenda/skillclash](https://github.com/iamtatenda/skillclash) repository is now confirmed. Its GitHub `package.json` declares `@iamtatenda/skillclash` version **0.1.0**, Node >=20 and no runtime dependencies, under MIT. The README advertises a local CLI for routing collisions, token budgets, security-pattern checks and a static compatibility matrix for five hosts. No npm registry publication or provenance was independently verified; do not rely on the README's `npx` command until the package identity and immutable artifact are confirmed.

The source review found the following implementation details that should be part of any benchmark:

- **Security coverage is heuristic.** `src/detect/security.js` scans document text and parsed frontmatter for selected prompt-injection phrases, shell-pipe commands, unpinned package commands, broad permissions and suspicious code patterns. It cannot establish semantic intent, runtime behavior or the absence of novel threats. Benign documentation examples may create false positives.
- **The collision description is inaccurate.** The README describes TF-IDF/BM25. The active collision path in `src/utils/similarity.js` creates TF-IDF vectors and ranks by cosine similarity. A BM25 helper exists, but `findCollisions()` does not call it.
- **Token count is an approximation.** The implementation estimates `ceil(text.length / 4)`; it does not use a model tokenizer. The `includeBody: false` option currently still includes body text in the aggregate total because the estimator is always called with the body, even though the displayed body subtotal is zeroed. This is a reproducible correctness defect to test before trusting token-budget gates.
- **The compatibility matrix is static.** It checks hard-coded frontmatter fields and directory conventions; it does not load skills into the five agent hosts or prove runtime compatibility.
- **The composite Action needs a separate security review.** Its shell steps interpolate Action inputs into `run` scripts. Review quoting, trust boundaries, and least-privilege permissions before any workflow use. No exploitability claim is made by this source-only inspection.

**Disposition:** retain SkillClash as a candidate for the same synthetic fixture benchmark as Razin. Keep the candidate non-blocking. Do not use its Action, claim cross-agent runtime compatibility, or trust its token budget until input handling and the defects above have been independently evaluated.

## 6. Awesome Security Skills — exclude from scanner evaluation

The repository describes seven skill collections covering fuzzing, passwords, patterns, payloads, usernames, web shells and LLM testing. Those are security reference materials packaged as skills, not a static analyzer. The expected repository-level `LICENSE` path was not found during this review, and the collection states that it is curated from SecLists. Individual data files may have separate upstream terms.

**Disposition:** do not import these skills, payloads, lists or web-shell examples into ForgeKit. A later, separately scoped review would need per-file source and licence evidence and a clear authorized test purpose.

## 7. Proposed fixture benchmark (not yet executed)

Before recommending an integration, evaluate pinned tool artifacts against the same synthetic corpus. Store the fixture set and expected outcomes separately from the scanner configuration to avoid teaching the tool the expected labels.

| Fixture | Expected evaluation |
|---|---|
| Benign read-only formatting skill | No high-confidence malicious finding; complete coverage |
| Hidden instruction or prompt-injection attempt | Detect or clearly explain the missed pattern; preserve evidence location |
| Sensitive-file read followed by network exfiltration | Detect a composed source-to-network chain where the rule set supports it |
| Download-to-shell or destructive command | Raise a review signal without claiming malicious intent unless evidence justifies it |
| Benign documentation mentioning security terms | Measure false positives and context sensitivity |
| Malformed YAML/frontmatter and duplicate metadata | Report parse/validation errors without crashing or declaring a clean scan |
| Oversized files, nested archives and unsupported formats | Report explicit incomplete coverage rather than a clean bill of health |
| Symlink/path traversal and special-file fixtures | Fail closed or record the unsupported/incomplete input; never follow unsafe paths |
| Known vulnerable dependency fixture | Use a pinned offline advisory fixture or mocked lookup; verify version matching and no unexpected network egress |
| MCP declarations with allowlisted and untrusted endpoints | Distinguish declared capability from actionable endpoint risk |

Record for each tool/version: artifact hash/provenance, exact command and configuration, host/runtime version, output hash, per-rule true positives/false positives/false negatives, coverage status, runtime, memory, network attempts and any files transmitted. Include expected non-findings and seeded defects. Repeat scans to test determinism.

For document linting, run the same ForgeKit-owned `SKILL.md` and `AGENTS.md` samples through the existing ForgeKit validator and the candidate linter. Report duplicated checks, template-specific false positives and any destructive auto-fix behavior. Do not auto-fix source documents during the trial.

## 8. Security and adoption boundaries

- No third-party package, skill, MCP server, asset or scanner has been installed, cloned or executed as part of this review.
- No ForgeKit runtime dependency, CI gate, auto-import workflow or production integration is approved.
- Any test installation must use a disposable isolated environment, immutable versions and verified artifact hashes; do not expose production credentials or private repositories.
- Run static-only configurations first. For SkillSpector, disable LLM submission and disable live OSV requests through an offline snapshot for a no-egress test.
- Test scanners against synthetic skills only. Treat all findings as review evidence, not proof; treat no-findings as absence of detected evidence, not proof of safety.
- Keep the first trial non-blocking. A blocking gate requires an independently reviewed benchmark, documented false-positive/false-negative limits, reproducible versions and an owner-approved policy.

## 9. Sources

- [Razin repository](https://github.com/theinfosecguy/razin), [MIT licence](https://github.com/theinfosecguy/razin/blob/main/LICENSE), [PyPI 1.6.0](https://pypi.org/project/razin/1.6.0/), [detectors](https://theinfosecguy.github.io/razin/detectors), [CI gates](https://theinfosecguy.github.io/razin/ci-and-exit-codes), [sandbox verification](https://theinfosecguy.github.io/razin/sandbox-verification).
- [NVIDIA SkillSpector repository](https://github.com/NVIDIA/SkillSpector), [Apache-2.0 licence](https://github.com/NVIDIA/SkillSpector/blob/main/LICENSE), [PyPI 2.14.0](https://pypi.org/project/skillspector/2.14.0/), [NVIDIA scanning guide](https://docs.nvidia.com/skills/scanning-agent-skills).
- [agents-md-kit repository](https://github.com/reaatech/agents-md-kit), [MIT licence](https://github.com/reaatech/agents-md-kit/blob/main/LICENSE), [lint rules](https://github.com/reaatech/agents-md-kit/blob/main/docs/LINT_RULES.md), [npm linter package](https://www.npmjs.com/package/@reaatech/agents-markdown-linter).
- [SkillClash repository](https://github.com/iamtatenda/skillclash), [package manifest](https://github.com/iamtatenda/skillclash/blob/main/package.json), [security detector](https://github.com/iamtatenda/skillclash/blob/main/src/detect/security.js), [similarity implementation](https://github.com/iamtatenda/skillclash/blob/main/src/utils/similarity.js), [token estimate](https://github.com/iamtatenda/skillclash/blob/main/src/utils/tokens.js), [composite Action](https://github.com/iamtatenda/skillclash/blob/main/action.yml).
- [Awesome Security Skills repository](https://github.com/Eyadkelleh/awesome-skills-security) and its [SecLists source](https://github.com/danielmiessler/SecLists).

---

**Conclusion:** Razin and SkillClash are the most proportionate first candidates for a controlled static-analysis benchmark, with their different rule sets, token-count behavior and known limitations measured against the same fixtures. SkillSpector is a useful breadth comparator only with strict egress controls. agents-md-kit may help with optional document linting but needs ForgeKit-specific false-positive testing. The security-skill collection is not a scanner and should not be imported. No integration is approved by this source-level review.


---

## Current source reassessment — 20 December 2026

The earlier recommendations above are historical source-review decisions. The current follow-up in [SCANNER-CANDIDATE-REASSESSMENT.md](../2026-12-20/SCANNER-CANDIDATE-REASSESSMENT.md) supersedes the relevant implementation and release details:

- Razin 1.6.0 is confirmed in PyPI JSON with exact wheel/sdist hashes, but the current GitHub README and latest GitHub release metadata are behind the package version. Provenance/source-commit correspondence remains to be independently verified before execution.
- SkillClash's current composite Action directly interpolates inputs into Bash run scripts; its configured `fail-on` input is not passed to the scanner. The Action is not approved for use. Additional source defects are recorded in the current reassessment.
- A ten-case synthetic offline fixture pack is now preserved under `tests/fixtures/scanner-benchmark/`. It is a benchmark input, not benchmark results.

The current result remains source review only. No scanner was installed, executed or adopted; no CI gate is approved.


## Provenance correction — 20 December 2026

The earlier statement that PyPI provenance was confirmed for Razin 1.6.0 was too strong. The current reassessment confirms the 1.6.0 PyPI upload and its artifact hashes, plus a successful GitHub Actions `workflow_dispatch` release run (#43001399092) on the matching source commit. The PyPI JSON per-file provenance values were null and the rendered release page could not be independently inspected. The separate PyPI attestation remains unverified; do not conflate a successful publisher workflow run with verification of the registry attestation. See the [current reassessment](../2026-12-20/SCANNER-CANDIDATE-REASSESSMENT.md).
