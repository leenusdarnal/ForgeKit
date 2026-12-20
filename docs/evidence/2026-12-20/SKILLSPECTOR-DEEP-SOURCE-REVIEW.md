# NVIDIA SkillSpector deep source review — 20 December 2026

## Scope and evidence boundary

**Source:** [NVIDIA/SkillSpector](https://github.com/NVIDIA/SkillSpector) at immutable commit c41a67a6e4a1832d0af964e4880f3f930863f602 (18 December 2026). Repository metadata: active, Apache-2.0, 745 tree entries, current pyproject.toml package version 2.14.0, Python >=3.12,<3.16.

This is a source-level architecture, dependency, trust-boundary and selected-test review. No package was installed; no scanner, Docker image, script, CI workflow, MCP server, LLM provider, URL fetch, or fixture was executed. No independent security certification or accuracy benchmark is claimed.

## 1. Relevance to ForgeKit

**High relevance as an isolated benchmark candidate; low suitability as a direct in-process dependency.**

SkillSpector addresses the same broad risk domain as ForgeKit's skill validation and scanner fixture corpus. Its README advertises 71 vulnerability patterns across 17 categories, including prompt injection, data exfiltration, privilege escalation, supply chain, excessive agency, memory poisoning, tool misuse, taint tracking and MCP risks. The codebase includes static text/pattern analysis, Python AST and taint analysis, YARA, optional LLM semantic analysis, SARIF output, MCP support and a detailed inspection ledger.

The implementation is a substantial Python/LangGraph application, not a small reusable rule library. Its declared direct dependencies include multiple model-provider SDKs and LangChain/LangGraph components, alongside parser and security libraries. Python 3.12–3.15 is required. This is a poor fit for adding directly to ForgeKit's TypeScript/SvelteKit runtime. The right comparison is a separate, pinned CLI/container candidate against ForgeKit's own synthetic corpus.

## 2. Positive security architecture evidence

### Static-by-default trust boundary

The README explicitly states that the scanned skill itself is never executed. The analysis is static (patterns, Python AST, YARA) plus optional LLM evaluation of file contents. This is a meaningful distinction from running an untrusted skill to see what it does.

### Bounded input and SSRF protections

The input handler documents ingest byte/member ceilings, bounded git/zip acquisition, SSRF host allowlisting and private-IP checks, and zip-slip protection. The repository includes dedicated tests for SSRF, archive/input bounds, and static analyzer behavior. The exact behavior still requires independent fixture tests; source documentation is not proof of exploit resistance.

### Optional dependency-content analysis is unusually constrained

The opt-in --inspect-dependencies path is more carefully isolated than a normal package-manager workflow:

- Supports only exact HTTPS tarballs on registry.npmjs.org with valid SHA-512 SRI.
- Rejects redirects, alternate hosts, credentials, query strings, Git dependencies and local paths.
- Does not invoke npm, resolve new versions, read .npmrc, or inherit proxy/credential configuration.
- Verifies downloaded artifact integrity and package name/version against the lockfile.
- Uses a disposable downloader and a separate static inspection worker.
- On Linux x86-64/AArch64, the worker installs a seccomp allowlist that denies filesystem access, networking, process creation and execution; it does not extract archive files to disk.
- Uses per-invocation byte, package, member, time, CPU, memory and output ceilings; inability to establish isolation fails closed.

The opt-in feature is not universal: unsupported platforms, package formats and artifacts remain incomplete rather than clean. This explicit coverage accounting is a strong design pattern for ForgeKit.

### Operational and CI discipline

The reviewed CI workflow uses least-privilege contents: read, concurrency cancellation and full-SHA pins for the sampled checkout/setup actions. The Dockerfile uses a digest-pinned Python base image and runs the final image as a non-root user. The project has a security policy and a third-party notices file.

## 3. Material data-egress and interpretation limits

The README's trust model is clear and must be preserved in any benchmark notes:

1. **LLM analysis is enabled by default.** Analyzer-eligible file contents (including DSSE payloads and readable signing metadata) are sent to the configured provider. Use --no-llm to disable model submission.
2. **Static scans can still make a network request.** The SC4 supply-chain check sends declared dependency names and versions to OSV.dev by default, even with --no-llm. It sends coordinates rather than file contents. A local OSV snapshot can be configured with SKILLSPECTOR_OSV_DB_PATH; otherwise offline fallback is a small static list.
3. **It is not a runtime sandbox.** It does not contain a skill that a user later installs. Findings are risk indicators and static-analysis evidence, not proof that a skill is safe or malicious.
4. **Known coverage gaps remain.** The README notes limitations including non-English content, image-based attacks, encrypted/binary code and dynamic runtime behavior. Optional dependency inspection adds its own explicit unsupported formats/platforms and incomplete-coverage states.

For ForgeKit's no-network synthetic benchmark, the run must be isolated and OSV egress must be disabled or redirected to a verified local snapshot. A --no-llm flag alone does not establish network isolation.

## 4. Supply-chain and packaging concerns

- pyproject.toml contains broad minimum-version ranges for many direct dependencies; a tracked uv.lock exists, but the Dockerfile copies only pyproject.toml, README and source, then runs pip install . The Docker build therefore does not consume the tracked uv lock and may resolve different dependency versions from the locked developer/CI environment. This is a reproducibility concern to verify, not evidence of a vulnerability.
- The dependency surface is large for ForgeKit's current needs; adding it as a mandatory package would bring a Python runtime and numerous provider/framework dependencies into a TypeScript product.
- The Dockerfile's digest-pinned base image and non-root runtime user are positives, but do not by themselves prove container isolation or a safe host configuration.
- The project advertises a 2.14.0 source package version. A dated follow-up independently recomputed wheel/sdist hashes from the GitHub Actions release artifact and matched them to PyPI's canonical file metadata and GitHub Release assets. The release workflow shows a peer-approved pinned source commit, uv.lock-controlled build and successful Trusted Publishing run. The PyPI per-file Integrity API still returns 404, so no PyPI Sigstore attestation is claimed; see the [scanner candidate reassessment](SCANNER-CANDIDATE-REASSESSMENT.md).
- The optional semantic analyzers can transmit eligible file contents and incur provider cost. Provider credentials and endpoint configuration must remain outside the fixture corpus and reports.

## 5. Comparison against ForgeKit's benchmark corpus

ForgeKit's independent synthetic fixture pack has ten cases: clean and pinned negative controls; quoted-risk false-positive trap; direct and hidden prompt injection; wildcard permissions; unpinned install; download-to-shell; secret-read-to-outbound-flow; and insecure MCP HTTP endpoint.

A useful candidate run must record, per case:
- Detection and ForgeKit-adjudicated category, severity and confidence.
- Exact file and line localization.
- False positives and false negatives with reasons.
- Unsupported surfaces and incomplete inspection ledger entries (never counted as clean).
- Runtime, peak memory, determinism, network attempts, input modifications and report reproducibility.
- Static-only mode and any optional semantic pass separately; report provider/model, redaction and data-egress details for semantic mode.

Do not compare SkillSpector's risk score or severity labels directly with ForgeKit's categories. Map individual evidence to the fixture ground truth and retain human adjudication. Passing ten synthetic fixtures would be an initial comparison, not evidence of production-grade detection.

## 6. Disposition

**Retain as a leading isolated benchmark candidate; do not add as a ForgeKit runtime dependency or security gate yet.**

Recommended next technical step, subject to explicit execution approval: use the now-corroborated v2.14.0 release-chain evidence as the starting point, preserve the absent PyPI per-file attestation as a limitation, and complete dependency/security/data-egress review. Only after explicit approval, run it in a disposable read-only, no-network environment with --no-llm and OSV local/offline configuration; execute only the ten synthetic fixtures; independently inspect the JSON/SARIF outputs; and compare precision, recall, localization, coverage gaps, resource use and false positives. Keep the original fixtures immutable and never execute fixture commands.

No upstream code, dependency, container, service, MCP server or provider was installed or run by this review. The release-chain and artifact-digest follow-up materially strengthens distribution evidence, but the source register remains Monitor until the benchmark, licence/dependency review, data-egress assessment and independent security review are complete. This report is based on selected source inspection, not a complete audit of all 745 tree entries.