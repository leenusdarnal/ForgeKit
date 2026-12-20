# ast-grep technical source review

**Review date:** 20 December 2026  
**Repository:** [ast-grep/ast-grep](https://github.com/ast-grep/ast-grep)  
**Reviewed main commit:** `29361a498faac4ed3399209656d3772f38501548`  
**Source metadata:** workspace/package version `0.51.4`, MIT, Rust `1.90.0`; npm CLI package `@ast-grep/cli@0.51.4` declares Node.js `>=20`.  
**Method:** Read-only inspection of root/workspace manifests, lockfile presence, CLI scan/configuration, custom-language trust implementation, rule/rewrite code, selected tests, security policy, CI and release workflows.  
**Boundary:** No package, binary, Rust crate, npm package, installer, rule or script was installed or executed. This is not a full dependency, artifact-provenance, runtime, or rule-quality audit.

## Decision

**Keep Monitor / High relevance (4/5), reference-only.** ast-grep is a strong candidate for a narrowly scoped structural-rule and codemod workflow in ForgeKit. Its AST matching is materially different from text grep and can express repository-specific structural checks. It may help validate skill metadata, frontmatter/config consistency, prohibited API patterns and selected code invariants where syntax-aware matching is more reliable than regex.

Do not add it as a required dependency or CI gate yet. The next useful step is to identify two or three real ForgeKit checks that are hard to express robustly with existing tests, author small fixture-based rules, and compare precision/recall against the current checks before considering any executable pilot.

## 1. Identity and project signals

- Public, non-archived Rust workspace; inspected main commit is pinned above.
- Workspace and npm CLI package metadata report version `0.51.4`, MIT licence and Rust MSRV 1.90.0. The npm wrapper declares Node.js >=20 and depends on platform-specific optional binary packages plus `detect-libc`.
- A root `Cargo.lock` is present with registry checksums for resolved crates. This is useful reproducibility evidence, not a completed dependency licence/advisory review.
- `SECURITY.md` directs security reports through GitHub private vulnerability reporting and says fixes are provided for the latest stable release.
- Source tree contains CLI tests for scanning, verification, custom-language policies, plus parser/language and binding tests.

## 2. Useful capabilities for ForgeKit

### Structural rules and diagnostics

The CLI supports AST-pattern matching, YAML-defined rules, inline rules, rule directories, severity, suppressions, JSON and SARIF/GitHub Actions output, maximum result limits and rule-level fixes. The scan implementation walks configured source files in parallel, applies rules by language and reports error-severity matches with a non-zero diagnostic result.

Potential ForgeKit uses:
- Validate structured skill metadata and known frontmatter fields without brittle text matching.
- Detect dangerous or disallowed API/command patterns in skill scripts as a supplementary check.
- Check repository-owned templates/configuration for structural consistency.
- Provide narrowly scoped codemod suggestions for repetitive, syntax-safe migrations.

These are candidate uses, not claims that ast-grep is a security scanner or that any proposed rule has been validated.

### Rule tests and quality model

The repository supports rule test configurations and includes CLI verification tests. ForgeKit should borrow the test-first pattern: each rule should have positive examples, hard-negative examples, malformed/edge cases, and explicit expected diagnostics. False positives must be measured before a rule becomes blocking. A rule without a useful negative corpus should remain advisory.

## 3. Security and operational boundaries

1. **Custom languages load native libraries.** The CLI's custom-language policy explicitly warns that native custom-language libraries execute code with the user's permissions. The default policy ignores them unless explicitly allowed or trusted. `--custom-languages trust` requires an interactive confirmation and stores trust.
2. **Trust is keyed to the canonical config path, not its contents.** The implementation explicitly states that it remembers the configuration path, not the contents. Changes to a trusted configuration at the same path therefore deserve renewed review; a path-based trust record is not content pinning.
3. **Project config and rules are inputs to the analysis engine.** `sgconfig.yml` selects rule directories, utility directories, custom languages, language globs and injection settings. Only use reviewed project configuration and rule files when analyzing untrusted repositories.
4. **Rewriting is a mutation capability.** The tool supports fixes and interactive/update workflows. Treat fix application as a write operation: preview diffs, constrain target paths, run on a clean worktree and inspect the resulting diff. Do not use rewrite/update flags against untrusted repositories without an explicit review step.
5. **Not a security boundary.** AST rules can detect only the patterns they encode and the syntax they parse. They do not prove absence of vulnerabilities, secrets, malicious behavior or unsafe data flows.
6. **Native binary and package supply chain.** The npm package has a postinstall script and optional platform-specific binary packages. A future pilot must inspect the exact registry tarball, all platform package versions/checksums, lifecycle behavior, release commit and provenance. No npm registry attestation was verified in this source review.
7. **Dependency review incomplete.** Cargo.lock checksums and pinned platform package versions help reproducibility, but no complete transitive licence, advisory, build-script, native-code or artifact provenance review was performed.

## 4. CI and release workflow observations

The inspected coverage workflow runs formatting, Clippy with warnings denied, workspace coverage, selected parser-feature tests and NAPI linting. The release workflow builds platform binaries across Windows, macOS and Linux targets, tests available archives, publishes crates and npm platform packages, and uses GitHub Actions permissions and OIDC for npm publishing. The NAPI workflow builds platform bindings and publishes with `id-token: write`.

These workflow definitions show substantial multi-platform validation. They do not independently prove that a currently published package matches the inspected source commit or has a verifiable registry attestation. The release workflow also invokes third-party Actions by version tags rather than immutable commit SHAs in the inspected snapshot; this should be included in any supply-chain review rather than treated as an automatic disqualifier.

## 5. ForgeKit adaptation proposal

Adapt the method, not the dependency:
- Define a small set of syntax-aware rules only where existing tests/linters are insufficient.
- Keep each rule in ForgeKit-owned YAML and pair it with a fixture suite containing positive, negative and adversarial examples.
- Emit SARIF or JSON as evidence, but make new rules advisory until precision/recall and false-positive behavior are reviewed.
- For any proposed fix, generate a diff first; never apply broad rewrites automatically.
- Run analysis on pinned source snapshots with reviewed config; disable custom native languages unless individually reviewed and explicitly allowed.
- Record tool version, source commit, rule-set revision, fixture corpus, command, output and known limitations for every comparison.

## 6. Adoption gate

Before a pilot:
- Select actual ForgeKit checks and define expected behavior before writing rules.
- Review exact npm/Cargo artifacts, platform binaries, postinstall behavior, dependency tree, licences, advisories and provenance.
- Use a disposable worktree and fixture corpus; no auto-fix or mutation during initial evaluation.
- Verify custom-language support remains disabled unless native libraries are reviewed and explicitly approved.
- Compare against current ForgeKit checks; do not add a CI gate unless the measured benefit justifies maintenance and false-positive cost.

**Current status:** source review complete; Monitor / High relevance; reference-only. No installation, execution, dependency change, CI gate or repository mutation was performed. Issues #21 and #22 remain deferred.

## Primary source files inspected

Pinned links:
- [Workspace manifest](https://github.com/ast-grep/ast-grep/blob/29361a498faac4ed3399209656d3772f38501548/Cargo.toml)
- [CLI package manifest](https://github.com/ast-grep/ast-grep/blob/29361a498faac4ed3399209656d3772f38501548/npm/package.json)
- [CLI scan implementation](https://github.com/ast-grep/ast-grep/blob/29361a498faac4ed3399209656d3772f38501548/crates/cli/src/scan.rs)
- [Project configuration and rule loading](https://github.com/ast-grep/ast-grep/blob/29361a498faac4ed3399209656d3772f38501548/crates/cli/src/config.rs)
- [Custom-language trust policy](https://github.com/ast-grep/ast-grep/blob/29361a498faac4ed3399209656d3772f38501548/crates/cli/src/custom_language.rs)
- [Rule rewriting implementation](https://github.com/ast-grep/ast-grep/blob/29361a498faac4ed3399209656d3772f38501548/crates/config/src/transform/rewrite.rs)
- [Security policy](https://github.com/ast-grep/ast-grep/blob/29361a498faac4ed3399209656d3772f38501548/SECURITY.md)
- [Coverage and lint workflow](https://github.com/ast-grep/ast-grep/blob/29361a498faac4ed3399209656d3772f38501548/.github/workflows/coverage.yaml)
- [Release workflow](https://github.com/ast-grep/ast-grep/blob/29361a498faac4ed3399209656d3772f38501548/.github/workflows/release.yml)
- [NAPI build and publish workflow](https://github.com/ast-grep/ast-grep/blob/29361a498faac4ed3399209656d3772f38501548/.github/workflows/napi.yml)
