# Static scanner candidate reassessment — 20 December 2026

## Scope and method

This is a read-only reassessment of the two first-pass candidates, based on their current public GitHub source, release metadata and package registry records. It supersedes older statements where current source or registry evidence differs. No candidate was installed, cloned, built or executed. No skill, script, Action or service was run.

The immutable source snapshots checked were:

| Candidate | Source ref | Current metadata |
|---|---|---|
| [Razin](https://github.com/theinfosecguy/razin) | `main` commit `2e1c6479ad73a783a5ce4c63fc7a8dd76ccfe113` | `pyproject.toml` declares 1.6.0; MIT; Python >=3.12; runtime dependencies PyYAML and Rich. |
| [SkillClash](https://github.com/iamtatenda/skillclash) | `main` commit `8070301f4b575e36e2b567d5a508db765053247b` | `package.json` declares 0.1.0; MIT; Node >=20; no declared runtime dependencies. GitHub release v0.1.0 exists. |

File-level source evidence:
- Razin: [pyproject.toml](https://github.com/theinfosecguy/razin/blob/main/pyproject.toml), [scanner package analysis](https://github.com/theinfosecguy/razin/blob/main/src/razin/scanner/package_analysis.py), [detector documentation](https://github.com/theinfosecguy/razin/blob/main/docs/detectors.md), [CI workflow](https://github.com/theinfosecguy/razin/blob/main/.github/workflows/ci.yml), [release workflow](https://github.com/theinfosecguy/razin/blob/main/.github/workflows/release-pypi.yml), [security policy](https://github.com/theinfosecguy/razin/blob/main/SECURITY.md).
- SkillClash: [package manifest](https://github.com/iamtatenda/skillclash/blob/main/package.json), [CLI](https://github.com/iamtatenda/skillclash/blob/main/src/index.js), [security detector](https://github.com/iamtatenda/skillclash/blob/main/src/detect/security.js), [token estimator](https://github.com/iamtatenda/skillclash/blob/main/src/utils/tokens.js), [similarity implementation](https://github.com/iamtatenda/skillclash/blob/main/src/utils/similarity.js), [composite Action](https://github.com/iamtatenda/skillclash/blob/main/action.yml).

## 1. Razin 1.6.0 — retain as first benchmark candidate, not an approved dependency

### Positive evidence

- The current project manifest declares version 1.6.0, MIT, Python >=3.12, and two direct runtime dependencies: PyYAML >=6.0.2 and Rich >=13.7.1.
- The PyPI JSON record confirms 1.6.0 was uploaded on 11 November 2026. Wheel SHA-256: `0c12115638a559e7ba80949196a49654d642b47d91ef51243dd3b5515fbbf4c1`. Source archive SHA-256: `d19b1568ca623cf6cd7fd02982edc988f82f62aea7ec689574a8c45bc0e48b1c`.
- The current implementation is materially broader than the older 1.6.0 assessment described: it includes document/MCP DSL rules and a separate whole-package analysis path that parses supported helper scripts using ASTs rather than executing them.
- The documented 34-rule surface separates security, capability/informational and analysis-gap signals; it reports coverage separately from evidence strength. This is preferable to presenting every static match as a malware verdict.
- The CI workflow tests Python 3.12 and 3.13, runs lint/type checks and builds wheel/sdist artifacts. A root security policy provides a private reporting address and support policy.
- The inspected scanner paths use static parsing/analysis. This review found no evidence that the scanner executes the skill's helper scripts. That is a source-level observation, not a complete audit or proof of no egress.

### Material supply-chain and documentation discrepancies

- PyPI's current JSON confirms 1.6.0, but the GitHub README still says PyPI provides 1.5.0 and instructs users to install from the checkout to use 1.6.0.
- GitHub's Releases API still identifies v1.3.1 as the latest GitHub release, while the project manifest and PyPI package are at 1.6.0. No Git tag refs for v1.5.0 or v1.6.0 were found. However, GitHub Actions run [#43001399092](https://github.com/theinfosecguy/razin/actions/runs/43001399092) is a successful `workflow_dispatch` release run on 11 November 2026 with head SHA `2e1c6479ad73a783a5ce4c63fc7a8dd76ccfe113`, matching the inspected `main` commit and the 1.6.0 source manifest. This ties the published version to a specific source snapshot more strongly than the GitHub Releases page suggests.
- The PyPI JSON response's per-file `provenance` values were null; direct rendered-page verification was blocked by the registry's request challenge/rate limit. The successful GitHub release workflow run is source/run evidence, but it is not a substitute for independently verifying the PyPI attestation. **The PyPI provenance attestation remains unverified in this pass.** The wheel and sdist hashes above are available for later verification.
- The release workflow uses version-tag references for third-party GitHub Actions rather than immutable commit pins. This is a supply-chain hardening opportunity, not evidence of malicious behavior.
- Only the latest released version is supported by the published security policy; older versions receive no backports.

### Disposition

**Keep Razin 1.6.0 as the first candidate for an isolated, non-blocking fixture comparison.** Before execution, verify PyPI provenance and source-commit correspondence, pin the wheel and all dependency artifacts by hash, and prepare an offline environment. Do not add it to ForgeKit CI or treat its output as a security guarantee.

## 2. SkillClash 0.1.0 — do not use its GitHub Action; retain CLI source only as a low-confidence comparator

### Positive evidence

- The current repository manifest declares MIT, Node >=20 and no direct runtime dependencies. The source repository has a v0.1.0 GitHub release.
- The CLI has explicit exit states for clean findings, findings at/above a threshold and an empty scan. It has unit tests for line reporting, parsing, SARIF, token estimates, similarity and security patterns.
- The source is small enough to inspect and may be useful as a comparison point for simple instruction-pattern and routing heuristics.

### Blocking findings

1. **Composite Action shell-injection surface:** `action.yml` interpolates action inputs directly into Bash `run:` scripts (including `root`, `threshold`, `dirs`, `agents` and free-form `args`). This allows input text to become shell syntax. Do not call this Action from ForgeKit workflows. Upstream should pass values through environment variables and quote/validate them rather than interpolate expressions into scripts.
2. **The documented `fail-on` input is not forwarded to the analyzer.** The Action's first scan explicitly uses `--fail-on none`; its SARIF scan omits the input and therefore uses the CLI default. The final error message prints the configured input, but the configured threshold does not control the actual scan.
3. **The `--no-body` option is not reflected in the token-budget total.** `calculateTokenBudget` calls `estimateSkillTokens(skill)` without applying `includeBody`; the displayed body breakdown may be zero while the total still includes the body.
4. **The README claims TF-IDF/BM25 collision detection, but the actual collision path builds TF-IDF vectors and calls cosine similarity.** A BM25 helper exists but is not used by `findCollisions`; its average-document-length argument is also approximated using document count.
5. Security detection is regex/frontmatter heuristic matching. It can match quoted educational text and cannot establish intent or runtime behavior. The compatibility matrix is static metadata/directory validation, not proof of runtime compatibility with five agent hosts.
6. The scoped npm registry endpoint returned **Not found** during this check. The GitHub release and source repository exist, but an immutable published npm artifact and npm provenance were not verified. Do not rely on the README's `npx` install instruction until package publication and provenance are confirmed.

### Disposition

**Reject the composite Action for use.** Keep the source repository as a low-confidence, evidence-only comparator; do not install or execute it until the input-injection and threshold defects are fixed and a reproducible distribution/provenance path is established. The project is not approved for CI gating.

## 3. Other candidates

- **NVIDIA SkillSpector:** retain only as a secondary breadth comparator after its test blocker is resolved, with LLM submission disabled and OSV data fully offline. Its larger dependency graph and data-egress modes make it disproportionate as a first trial.
- **agents-md-kit:** a document-quality linter, not a security scanner. Evaluate only if a concrete ForgeKit validator gap appears; test its opinionated lint rules against ForgeKit conventions.
- **Awesome Security Skills:** a content collection with unresolved per-file licensing/provenance; do not import it.

## 4. Independent fixture corpus added

The new [scanner benchmark fixture pack](../../../tests/fixtures/scanner-benchmark/README.md) contains ten synthetic cases and a machine-readable [manifest](../../../tests/fixtures/scanner-benchmark/manifest.json): clean baseline, quoted-risk false-positive trap, direct prompt injection, wildcard permissions, unpinned and pinned install controls, download-to-shell, secret-to-egress helper flow, insecure referenced MCP endpoint, and hidden instruction markup.

All domains are reserved `.example.invalid`; all commands and helper scripts are inert inputs and must not be executed. The fixture pack defines precision/recall, exact location, coverage, determinism, resource-use and egress observations. It is not yet a measured benchmark result.

## 5. Execution gate and next steps

1. Verify Razin 1.6.0 provenance/source commit and dependency hashes.
2. Resolve SkillClash's Action input handling, `fail-on` propagation and token-budget defects upstream; confirm npm publication and provenance.
3. Run the ten-case corpus only in a disposable, read-only, no-network environment after explicit execution approval. Do not install into the ForgeKit workspace.
4. Include SkillSpector only if LLM and live OSV egress can be disabled and its upstream test failures are explained.
5. Have an independent reviewer adjudicate false positives, false negatives, line accuracy and coverage gaps before considering any report-only CI integration.

**Current result:** source reassessment and fixture design are complete; no candidate has been executed, benchmarked, installed or adopted. No blocking gate is approved. The active resource catalogue and dependency set are unchanged. Issues #21 and #22 remain deferred.


### Provenance clarification

An earlier version of the 19 December candidate review described PyPI provenance for the 1.6.0 files as confirmed. That statement was too strong based on the evidence available in this reassessment. The PyPI JSON record did not return a per-file provenance object, and the rendered release page could not be independently inspected due to the registry challenge/rate limit. The GitHub Actions release run is confirmed and its source SHA matches the inspected repository commit, but the separate PyPI attestation has not yet been verified. Do not treat the two as interchangeable.


### Public package-registry cross-check — 20 December 2026

This addendum records a fresh public-page check after the earlier source reassessment. It does not install or execute either candidate.

#### NVIDIA SkillSpector 2.14.0

The PyPI release page lists both the 2.14.0 source distribution and wheel as **Without provenance**, and its Security section explicitly says no files in the release have provenance metadata. The page nevertheless reports Trusted Publishing as the upload method; that signal is not equivalent to a verifiable per-file attestation.

Published file SHA-256 values shown by PyPI:
- sdist `skillspector-2.14.0.tar.gz`: `5485cd90f3ffac49a696134611a3e7b031e6af78dde01ac54fd226b5f7a482b8`
- wheel `skillspector-2.14.0-py3-none-any.whl`: `c3e5b68d1094562676cfaf2b12c15935cac06f7b9e9916498cec6b61419109af`

The GitHub v2.14.0 release search record identifies a GitHub-verified signed release commit (short SHA `507556b`). A signed source tag/release is useful source-integrity evidence, but it does not replace the missing PyPI artifact attestation or prove that the uploaded wheel/sdist were built from that source commit.

**Disposition unchanged:** do not treat the PyPI 2.14.0 artifacts as provenance-verified. A future source-build route would need a pinned signed tag, exact source tree verification, lockfile-consistent dependencies, hash-verified offline dependency cache, and a reproducible build record before the execution gate can be reconsidered.

#### Razin 1.6.0

A fresh read of the public PyPI project page currently renders **1.3.2** as the latest release and lists release history only through 1.3.2. The exact `/project/razin/1.6.0/` page could not be retrieved in this check. This conflicts with the earlier reassessment's statement that PyPI JSON confirmed 1.6.0 and with the previously recorded 1.6.0 artifact hashes.

The inspected GitHub `main` source manifest declares 1.6.0, and the earlier record identifies a successful GitHub Actions release workflow run against source commit `2e1c6479ad73a783a5ce4c63fc7a8dd76ccfe113`. Those facts establish a source snapshot and workflow run, but the current public PyPI page does not independently establish that 1.6.0 is an available, attested PyPI release. The public PyPI page does show provenance for the older 1.3.2 release, whose source commit is `c4b44a3bffee6ea3afe0caa3175be0b3668595cb`; that older release is not interchangeable with the 1.6.0 source under review.

**Required resolution:** obtain the exact 1.6.0 PyPI file records and Integrity API attestations, verify both wheel and sdist hashes against downloaded bytes, and match the attested repository/workflow/source commit. If no 1.6.0 artifact exists, decide whether to benchmark the attested 1.3.2 release as a separately scoped older baseline or prepare a reproducible source build of the pinned 1.6.0 commit. Do not silently substitute one for the other.

#### Updated execution decision

Neither candidate is cleared for installation based solely on the current evidence:
- SkillSpector 2.14.0: published artifacts have no PyPI provenance.
- Razin 1.6.0: public PyPI release identity and provenance remain contradictory/unresolved.
- SkillClash: remains rejected for its composite Action and low-confidence CLI source; no npm artifact/provenance confirmation.

The ten-fixture corpus remains immutable. No scanner has been installed, executed, benchmarked or approved as a CI gate. The benchmark still requires an explicit approval for execution in a disposable, read-only, no-network environment and independent result adjudication.


### PyPI Integrity API correction — 20 December 2026

This addendum supersedes the earlier Razin 1.6.0 registry/provenance uncertainty above. The previous public-page observation was stale or incomplete; it must not be used to claim that 1.6.0 is absent from PyPI.

A fresh read of the canonical PyPI JSON API (https://pypi.org/pypi/razin/json) returned info.version: 1.6.0 and two non-yanked 1.6.0 files, both uploaded on 11 November 2026:

| File | SHA-256 | Size |
|---|---|---:|
| razin-1.6.0-py3-none-any.whl | 0c12115638a559e7ba80949196a49654d642b47d91ef51243dd3b5515fbbf4c1 | 218,204 bytes |
| razin-1.6.0.tar.gz | d19b1568ca623cf6cd7fd02982edc988f82f62aea7ec689574a8c45bc0e48b1c | 384,667 bytes |

The PyPI Integrity API returned a provenance object for each exact file:
- https://pypi.org/integrity/razin/1.6.0/razin-1.6.0-py3-none-any.whl/provenance
- https://pypi.org/integrity/razin/1.6.0/razin-1.6.0.tar.gz/provenance

The decoded in-toto statements identify the matching filename and SHA-256 digest. Both attestations use the PyPI Publish predicate and carry Sigstore verification material whose certificate claims:
- Trusted Publisher repository: theinfosecguy/razin
- Workflow: .github/workflows/release-pypi.yml
- Event: workflow_dispatch
- Source ref: refs/heads/main
- Source commit: 2e1c6479ad73a783a5ce4c63fc7a8dd76ccfe113
- GitHub Actions run: 43001399092

This aligns the published file statements, their recorded SHA-256 values, and the previously inspected source commit/workflow. PyPI's documentation states that it verifies the Trusted Publisher identity for PyPI Publish attestations at upload time. These are **PyPI Publish attestations**, not SLSA build-provenance attestations: they establish the publishing identity and artifact digest, not a complete reproducible build chain. The attestation payloads were retrieved and their statements/certificate claims decoded in this review; an independent local cryptographic verification of the Sigstore bundles and transparency proofs has **not** been performed.

The PyPI JSON description still contains stale README text saying PyPI provides 1.5.0 and that 1.6.0 is not yet published. That text conflicts with the same API response's structured info.version and releases["1.6.0"] records. Treat the structured release/file records and per-file Integrity API responses as the relevant evidence; record the README inconsistency as an upstream documentation defect, not as evidence that the release is missing.

#### Revised Razin disposition

**Razin 1.6.0 advances from provenance-blocked to artifact-verification eligible.** Before any scanner execution:
1. Download the two exact PyPI files into a disposable staging area and independently recompute SHA-256 against the values above.
2. Verify both Sigstore attestations and transparency-log inclusion with a trusted verifier, checking repository, workflow, event, ref, commit and subject digest.
3. Resolve and hash-pin the complete dependency set, including transitive dependencies, for an offline environment.
4. Obtain the user's explicit approval before installing or executing the candidate in a disposable, read-only, no-network environment.

No artifact was downloaded, no signature was locally verified, no package was installed or executed, and no fixture was run.

#### SkillSpector 2.14.0 status

Fresh requests to the PyPI Integrity API for the recorded 2.14.0 wheel and sdist filenames returned HTTP 404, consistent with PyPI's "Without provenance" state. At this point the separate GitHub release/build chain had not yet been cross-checked; the follow-up verification below supersedes the earlier blocked distribution assessment. The lack of per-file PyPI attestation remains a recorded limitation.

#### Corrected overall decision

- Razin 1.6.0: PyPI Publish attestations present for wheel and sdist; advance to exact-byte hash and independent signature verification only.
- SkillSpector 2.14.0: no per-file PyPI provenance returned; subsequent GitHub source/build/release/publish chain and artifact digests are corroborated below, but no PyPI Sigstore attestation is claimed.
- SkillClash: composite Action remains rejected; CLI remains evidence-only pending fixes and distribution/provenance verification.

The ten synthetic fixtures remain unchanged. No scanner is approved as a dependency, execution, benchmark result or CI gate. Issues #21 and #22 remain deferred.


#### Publisher-run and source-commit cross-check — 20 December 2026

A follow-up read of the public GitHub API independently confirmed the referenced publisher workflow run and source commit:

- GitHub Actions run [43001399092](https://github.com/theinfosecguy/razin/actions/runs/43001399092) exists, is named **Release to PyPI**, was triggered by `workflow_dispatch`, and completed with conclusion `success`.
- The run's `head_sha` is `2e1c6479ad73a783a5ce4c63fc7a8dd76ccfe113`, matching the source commit named in both PyPI attestation certificates.
- GitHub's commit API reports that exact source commit's GPG signature as verified (`reason: valid`).

This is an independent consistency check of the workflow-run and source-commit claims. It is not a substitute for Sigstore bundle verification and does not prove the build was reproducible.

#### Exact-byte verification remains outstanding

The available read-only fetch interfaces returned the PyPI JSON and Integrity API payloads but did not provide the wheel or sdist as raw downloadable bytes. The artifact URLs exposed by the canonical JSON API are:

- Wheel: https://files.pythonhosted.org/packages/6f/8f/65d58f7b5d95b94dc7edea9e005f94c3f6eb85e06155e0de5add954c98dc/razin-1.6.0-py3-none-any.whl
- sdist: https://files.pythonhosted.org/packages/09/ea/121e680ee29bf751b67750d5c10cbd218003adaf9962bde1b5522f7d4329/razin-1.6.0.tar.gz

No raw artifact bytes were obtained in this review, so the published SHA-256 values have **not** been independently recomputed. The Sigstore bundles and transparency proofs also remain unverified by a cryptographic verifier. Do not mark either artifact as locally hash-verified or cryptographically verified. The next safe step is a download-only retrieval into disposable staging, followed by SHA-256 and Sigstore verification without installing or executing package code.


### Read-only artifact retrieval and build reproducibility follow-up — 20 December 2026

This follow-up records additional verification attempts against the pinned Razin 1.6.0 source commit and the exact PyPI artifacts. It does not install, build or execute Razin.

#### Rekor v1 index interpretation

The wheel's PyPI transparency entry reports an outer logIndex of 3807700462, while the nested inclusion proof reports logIndex 3685796200 and a checkpoint tree size of 3685796215. This is **not a mismatch or evidence of a malformed bundle**. Sigstore's Rekor client guidance explains that Rekor v1 used both a global index and a shard-specific index; the top-level value is global and the nested inclusion-proof value is shard-specific. See [Sigstore's Rekor client migration guidance](https://github.com/sigstore/rekor-tiles/blob/main/CLIENTS.md#L306-L315). This interpretation removes the apparent index discrepancy; it does not itself verify the inclusion proof or signed checkpoint.

#### Exact artifact retrieval attempt

The exact wheel and sdist URLs recorded above were attempted as download-only requests. The available browser and page-extraction interfaces rejected the binary content type, and the local download attempt could not resolve files.pythonhosted.org. No wheel or sdist bytes were obtained. Consequently:
- the two SHA-256 values remain PyPI-published metadata, not independently recomputed results;
- no archive was extracted or inspected;
- the Sigstore envelope signatures, Fulcio certificate chain and Rekor checkpoint/inclusion proofs have not been cryptographically verified.

No trusted Sigstore verifier (cosign or sigstore) was already available in the local environment. No verifier or package was installed. The Sigstore Trust Root is the trust basis for verifying Fulcio certificates and Rekor entries; see [Sigstore's security model](https://docs.sigstore.dev/about/security/). A complete verification must use a current, trusted TUF root and verify both the publisher identity and transparency-log evidence, not merely decode the statement or compare the attested digest text.

#### Pinned source-build review

The attested source commit 2e1c6479ad73a783a5ce4c63fc7a8dd76ccfe113 contains a uv.lock with 56 package records and hashes for its locked runtime, development and documentation dependency groups. Its direct runtime packages resolve to PyYAML 6.0.3 and Rich 14.3.3.

However, the release workflow does not use that lockfile for its build toolchain:
- pyproject.toml specifies hatchling>=1.24.2 as the PEP 517 build backend requirement, without an exact version or hash.
- .github/workflows/release-pypi.yml installs build and twine using pip install --upgrade build twine, then invokes python -m build.
- The workflow does not resolve or install a locked build dependency set from uv.lock; the isolated build environment can resolve a different Hatchling version as the index changes.

Pinned source references: [pyproject.toml at the attested commit](https://github.com/theinfosecguy/razin/blob/2e1c6479ad73a783a5ce4c63fc7a8dd76ccfe113/pyproject.toml), [uv.lock at the attested commit](https://github.com/theinfosecguy/razin/blob/2e1c6479ad73a783a5ce4c63fc7a8dd76ccfe113/uv.lock), and [release workflow at the attested commit](https://github.com/theinfosecguy/razin/blob/2e1c6479ad73a783a5ce4c63fc7a8dd76ccfe113/.github/workflows/release-pypi.yml).

**Conclusion:** the lockfile is useful evidence for application dependencies, but it does not make the published build reproducible. A source-build fallback must additionally pin and hash the build frontend/backend and every build dependency, establish an offline wheelhouse, and preserve the exact build environment and output hashes. Do not represent the current upstream workflow as a reproducible source build.

#### Current gate

- Razin 1.6.0 remains eligible for further artifact verification only. Exact-byte SHA-256 recomputation and cryptographic Sigstore verification remain outstanding.
- SkillSpector 2.14.0's PyPI Integrity endpoints still return 404, but its GitHub release chain is now corroborated: signed source commit, peer-approved release PR, lockfile-based build, downloaded release artifact hashes independently recomputed, and subsequent Trusted Publishing succeeded. This is not a PyPI per-file attestation; keep it as a restricted secondary comparator and do not install or execute without explicit approval.
- No scanner was installed, cloned, built, executed or benchmarked by this reassessment. The ten synthetic benchmark fixtures remain unchanged. No CI scanner gate is approved. Issues #21 and #22 remain deferred.


### SkillSpector 2.14.0 release-chain and artifact-byte cross-check — 20 December 2026

This follow-up supersedes the earlier conclusion that no source-build route had been established. It remains read-only with respect to the scanner: no SkillSpector package, dependency or verifier was installed, and no scanner command was run.

#### Source and approval chain

- GitHub tag v2.14.0 resolves to commit 507556b02a3025923859f9e6bc3b539d46ef8c4e. GitHub reports its GPG signature as verified (reason: valid). The commit merges release PR #1410, "Release SkillSpector 2.14.0".
- PR #1410 was merged into main on 15 December 2026 and carried the release:publish label. The release approval check reports a peer approval from mohgupta-ship-it on the final release source.
- The pinned release workflow at that commit uses uv 0.10.10 and `uv sync --locked --extra dev --no-install-project`, then `uv run --no-sync python -m build --no-isolation`, `twine check` and a bundled-asset check. The 168-package uv.lock includes hashed records for the locked build toolchain, including build 1.5.0, hatchling 1.31.0 and twine 6.2.0. This is a lockfile-controlled build path, unlike the Razin release workflow examined above; it is not a separate reproducible-build certification.

#### Build and publish runs

- GitHub Actions run [49613117873](https://github.com/NVIDIA/SkillSpector/actions/runs/49613117873) checked out merge commit 507556b..., passed the release-source and peer-approval check, completed the locked build and distribution checks, verified 15 bundled runtime assets, and passed the installed-distribution regression gate. It uploaded the resulting `release-distributions-1` artifact (ID 16916005589) and created the v2.14.0 GitHub Release.
- The publish-index job in that PR-close run failed. Its detailed log was not available from the retained Actions-log endpoint, so the cause is not inferred.
- The subsequent [workflow_dispatch run 49613865309](https://github.com/NVIDIA/SkillSpector/actions/runs/49613865309) completed successfully. Its logs show the v2.14.0 tag and peer approval were rechecked; the exact wheel and sdist SHA-256 values were supplied; the GitHub release assets were downloaded and their actual bytes verified against those pins; the tag was checked against the approved source commit; and installed-distribution regression checks passed. The Publish to Python package index job then downloaded the qualified artifact, rechecked `SHA256SUMS`, and successfully uploaded both files to PyPI using Trusted Publishing.
- GitHub's release metadata reports these same SHA-256 digests for its two v2.14.0 assets:
  - Wheel `skillspector-2.14.0-py3-none-any.whl`: `c3e5b68d1094562676cfaf2b12c15935cac06f7b9e9916498cec6b61419109af`, 1,405,274 bytes.
  - sdist `skillspector-2.14.0.tar.gz`: `5485cd90f3ffac49a696134611a3e7b031e6af78dde01ac54fd226b5f7a482b8`, 1,294,124 bytes.

#### Independent byte check of the GitHub Actions build artifact

The `release-distributions-1` workflow artifact was downloaded from run 49613117873 without extracting or executing its contents. The archive size was 2,685,449 bytes and its locally recomputed SHA-256 was `79cd10362d6632106216d00bb8bd4df90db70795afde96b576045c10c47e5716`, matching the GitHub Actions artifact API digest. Reading the ZIP entries as inert bytes and recomputing their SHA-256 values produced:

| File | Local size | Locally recomputed SHA-256 |
|---|---:|---|
| `skillspector-2.14.0-py3-none-any.whl` | 1,405,274 | `c3e5b68d1094562676cfaf2b12c15935cac06f7b9e9916498cec6b61419109af` |
| `skillspector-2.14.0.tar.gz` | 1,294,124 | `5485cd90f3ffac49a696134611a3e7b031e6af78dde01ac54fd226b5f7a482b8` |

Both recomputed values match the PyPI canonical file records, GitHub Release asset digest fields, the `SHA256SUMS` file inside the workflow artifact, and the hashes passed to the successful Trusted Publishing run. The published PyPI binary URLs were not directly downloaded; this is an independently recomputed GitHub Actions artifact whose hashes match the PyPI metadata and the publishing logs, not a claim that the PyPI bytes themselves were downloaded locally.

#### Revised SkillSpector disposition

**The SkillSpector 2.14.0 distribution chain is corroborated by the signed source commit, peer-approved release, lockfile-controlled build, GitHub release asset digests, independently recomputed workflow-artifact bytes, and successful Trusted Publishing run.** The two PyPI Integrity API endpoints still return 404, so do not describe the files as carrying per-file PyPI provenance attestations or Sigstore bundles.

Keep SkillSpector as a restricted secondary benchmark candidate, not a dependency or security gate. Its optional LLM data egress, OSV network requests, large dependency graph and other source-review limitations remain material. No scanner was installed or executed here, no ForgeKit benchmark fixture was touched, and explicit approval for a disposable read-only/no-network execution remains required.
