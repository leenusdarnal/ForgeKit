# Selected resource technical verification — batch 4

**Review date:** 20 December 2026  
**Scope:** Source-level technical verification of ten security, application-assurance and software-supply-chain references from the owner-supplied engineering collection.  
**ForgeKit baseline:** main at `e8e76f51f77119e111bb6502868bfa21049001d7989d98df0134147ab1bd6d41`.  
**Method:** GitHub repository metadata, default-branch commit, latest release metadata where available, README and selected repository metadata.  
**Boundary:** No repository was cloned, built, installed, executed or connected to a service. This is not a complete code/dependency audit, security certification, legal opinion or runtime benchmark.

## Executive result

This batch reviewed ten references spanning threat modelling, application-security requirements, security guidance, secret detection, vulnerability scanning, SBOM generation, artifact signing and provenance.

The strongest ForgeKit contributions are **evidence and workflow patterns**: threat models should be tied to system boundaries and mitigations; security requirements should be verifiable; secret scanning, vulnerability scanning, SBOM generation and artifact signing are distinct controls; and provenance claims should be verified against an explicit trust model. These controls should be selected according to project risk rather than made universal prerequisites.

Important qualifications:
- Gitleaks' current README calls the project feature-complete and says future releases will be security patches only; it points to Betterleaks for further development.
- OWASP Threat Modeling Playbook repository metadata reports CC-BY-SA-4.0, while its README badge states CC BY 4.0. The discrepancy is unresolved; do not copy or redistribute its content until clarified.
- OWASP ASVS and Cheat Sheet Series use CC BY-SA 4.0 content terms, not software-style permissive licences. The Cheat Sheet Series README specifically says working Markdown sources are not intended for citation in external documentation; reference the official published website instead.
- The SLSA repository API reports `NOASSERTION` for its root licence. Do not assume a licence from the project's reputation or from a separate specification website.
- A scanner result, SBOM, signature or provenance attestation is evidence for a particular control; none alone proves an artifact is safe.

## Source verification

| Source | ForgeKit relevance | Verified source snapshot | Licence evidence | Decision and concrete contribution |
|---|---|---|---|---|
| [OWASP/threat-modeling-playbook](https://github.com/OWASP/threat-modeling-playbook) | **Medium (3/5)** | `a9ca8d1aaaea232da66d1d40b76034b76998b681` (8 Mar 2022); no latest GitHub release returned | GitHub repository metadata: CC-BY-SA-4.0; README badge: CC BY 4.0 — **conflict unresolved** | **Monitor; reference workflow structure only.** Stakeholder buy-in, organizational embedding, training and process improvement provide a lifecycle model for threat modelling. The source is old and its licence needs clarification. Do not copy text/assets or present it as a current technical standard. |
| [OWASP/ASVS](https://github.com/OWASP/ASVS) | **High (4/5)** | `55c2dab2cbfc9b80c8e838c114febf3b9dea733d` (8 Dec 2026); `latest` release published 8 Dec 2026 | CC BY-SA 4.0, explicitly stated in README | **Use as an optional requirements reference.** ASVS 5.0 provides testable security requirements for web applications and services. Map applicable requirement identifiers to project-specific acceptance evidence; do not copy large portions into ForgeKit or treat every requirement as applicable to every project. |
| [OWASP/CheatSheetSeries](https://github.com/OWASP/CheatSheetSeries) | **High (4/5)** | `b719b7ef2f74624981d6d9108683b4c810a70217` (19 Dec 2026); no latest GitHub release returned | CC BY-SA 4.0, stated in README | **Reference the official published site, not repository Markdown.** The series offers actionable secure-development guidance across application domains. Its README explicitly says working Markdown sources are not intended for citation in external documentation. ForgeKit should link to the official Cheat Sheet website and retain source attribution; do not bulk-copy content. |
| [gitleaks/gitleaks](https://github.com/gitleaks/gitleaks) | **High (4/5)** | `5f6ec56cfa6f8c67648d863582c7ae2f206d5c1c` (23 Oct 2026); `v8.30.1` (21 Mar 2026) | MIT | **Monitor for security fixes; evaluate alternatives for new feature work.** It detects likely secrets in repositories, files and stdin. Current README states feature complete and security-patches-only; directs future development interest to Betterleaks. Keep secret scanning separate from credential revocation and history cleanup. Do not assume a clean scan proves no secrets exist. |
| [aquasecurity/trivy](https://github.com/aquasecurity/trivy) | **High (4/5)** | `d44b6ba48c7fcb34d97fb7e79295697a1aab8678` (18 Dec 2026); `v0.77.0` (1 Dec 2026) | Apache-2.0 | **Optional scanner candidate, not a default dependency.** Scans container images, filesystems, Git repositories, VM images and Kubernetes targets for vulnerabilities, misconfiguration, secrets and licences. Broad scope increases configuration and noise-management needs. Pin database/tool versions, define severity and ignore policies, and review network/database update behavior before CI integration. |
| [anchore/syft](https://github.com/anchore/syft) | **High (4/5)** | `a18f5fe899ca317190cb329d3608e7d152de90bd` (18 Dec 2026); `v1.58.0` (16 Dec 2026) | Apache-2.0 | **Optional SBOM-generation reference.** Produces SBOMs from container images, filesystems and archives; output can support inventory, licence review and downstream vulnerability analysis. An SBOM is an inventory snapshot, not proof that components are safe, complete or correctly attributed. Preserve format, scope, source digest and generator version with each artifact. |
| [anchore/grype](https://github.com/anchore/grype) | **High (4/5)** | `6b0f2cddd74bdd45a7381c2466465ecccfacb768` (18 Dec 2026); `v0.124.0` (17 Dec 2026) | Apache-2.0 | **Optional vulnerability-analysis reference, paired conceptually with SBOM evidence.** Scans container images and filesystems for known vulnerabilities. Findings depend on package identification, advisory database freshness, distro context and matching quality. Record database timestamp, target digest and suppression rationale; validate high-impact findings rather than treating every match as confirmed exploitability. |
| [sigstore/cosign](https://github.com/sigstore/cosign) | **Medium–high (4/5)** | `7916e3d32e2d64891ebdac3238a2faf4bf938e3d` (18 Dec 2026); `v3.1.7` (17 Dec 2026) | Apache-2.0 | **Reference for release-integrity workflows.** Supports signing and verification of OCI artifacts, keyless signing through Sigstore Fulcio/Rekor, hardware/KMS keys and bring-your-own PKI. A signature proves a relationship between an artifact and a signing identity/key under a verification policy; it does not prove the artifact is benign. Verification must constrain expected identity, issuer, transparency and artifact digest. |
| [semgrep/semgrep](https://github.com/semgrep/semgrep) | **High (4/5)** | `1ddf67633d7d8330ca701918e1904a750772017c` (17 Dec 2026); `v1.190.0` (17 Dec 2026) | GitHub repository metadata: LGPL-2.1; verify component/edition-specific terms before redistribution or hosted use | **Optional static-analysis reference.** Pattern-based code scanning can identify selected bug classes and enforce focused rules. Rule quality, language coverage, configuration and false positives determine practical value. Distinguish the open-source CLI and rules from any hosted/proprietary service features; do not imply that repository licence metadata settles every product component or rule pack. |
| [slsa-framework/slsa](https://github.com/slsa-framework/slsa) | **High (4/5)** | `e5abc362ba194c88ce50c7953d73773c41609d7d` (7 Dec 2026); no latest GitHub release returned | GitHub API reports `NOASSERTION`; licence not established from inspected repository metadata | **Use the published specification as a provenance framework; licence verification remains open.** SLSA defines a shared vocabulary and levels for software supply-chain integrity. The repository README says main contains the current draft and released specifications are on versioned release branches. Pin the exact specification version and distinguish requirements from draft proposals. Do not infer the licence of this repository from adjacent SLSA tooling repositories. |

## Cross-source engineering implications for ForgeKit

### 1. Keep security controls distinct

Do not collapse these controls into a generic "security scan":
- Secret detection finds credential-like material; response still requires revocation, rotation, history remediation and exposure assessment.
- SAST/static analysis detects patterns in source code; coverage and false positives depend on rules, language and configuration.
- Vulnerability scanning matches components to advisory data; results depend on package identification and database freshness.
- SBOM generation inventories components and metadata; it does not determine whether those components are exploitable.
- Signing verifies artifact identity/integrity under a trust policy; it does not establish code quality or benign behavior.
- Provenance attestation records claims about how an artifact was produced; trust depends on the builder identity, workflow and verification policy.

### 2. Make security requirements verifiable

Use ASVS as an optional source of requirement identifiers for web applications. Select only requirements relevant to the architecture, data sensitivity and threat model. Each selected requirement should map to:
- a system/component boundary;
- a threat or risk rationale;
- an implementation or configuration control;
- a test or inspection method;
- an owner and retained evidence;
- an explicit not-applicable rationale where excluded.

This strengthens ForgeKit's existing specification and verification lifecycle without turning ASVS into a universal mandatory checklist.

### 3. Threat modelling must lead to decisions

A useful threat model is not only a diagram. It should identify assets, actors, trust boundaries, data flows, threats, assumptions, mitigations, residual risk and owners. Revisit it when architecture, trust boundaries, integrations or data handling change. The older Threat Modeling Playbook is a process reference only; its age and licence discrepancy prevent treating it as a current normative source.

### 4. Make supply-chain evidence reproducible

Where a project needs stronger release assurance, consider an evidence chain:
1. Record source revision and build environment.
2. Generate an SBOM against the exact artifact digest.
3. Run vulnerability and licence analysis against a timestamped advisory database.
4. Produce a signature and, where appropriate, provenance attestation.
5. Verify signature identity, issuer, artifact digest and provenance policy before release or deployment.
6. Retain raw reports, tool versions, configuration, database timestamps, exceptions and review decisions.

This is an optional maturity path, not a new ForgeKit default. Do not add a blocking gate until its coverage, operational cost, failure modes and recovery process have been evaluated on representative fixtures.

## Prioritized recommendations

| Priority | Improvement | Evidence basis | Disposition |
|---|---|---|---|
| P1 | Document the distinction between secret scanning, SAST, vulnerability scanning, SBOM inventory, signing and provenance. | Gitleaks, Semgrep, Trivy, Syft, Grype, Cosign and SLSA | **Add as a concise cross-reference to existing security/release guidance; avoid duplicating full tool manuals.** |
| P1 | Require target digest, tool version, advisory database timestamp and suppression rationale when retaining scanner/SBOM evidence. | Trivy, Syft, Grype | **Record as evidence-quality guidance; no scanner or CI gate adopted.** |
| P1 | Make artifact-signature verification policy explicit: expected identity, issuer, digest and transparency evidence. | Cosign/Sigstore | **Reference in optional release-hardening guidance; no signing workflow enabled.** |
| P2 | Map selected ASVS requirements to testable acceptance evidence for web projects. | OWASP ASVS 5.0 | **Optional reference; not a universal requirement.** |
| P2 | Revalidate Gitleaks' maintenance status and compare alternatives before recommending a new integration. | Gitleaks README | **Monitor; do not build new ForgeKit guidance around feature expansion.** |
| P2 | Resolve the Threat Modeling Playbook licence conflict and verify SLSA repository licensing before reproducing content. | Repository metadata/README comparison | **No copied content; link/reference only until clarified.** |

## Limitations and non-adoption record

- Repository metadata and README review are not full source-code or dependency audits.
- No binary, container, package, Action, rule pack, hosted service or scanner was installed or executed.
- No network-egress, telemetry, credential, performance, coverage or false-positive/negative tests were run.
- No ForgeKit CI gate, dependency, skill, action or external service was added.
- Root repository licence metadata may not settle all nested files, rules, documentation, assets, dependencies or hosted product terms.
- Tool versions and advisory databases change; recheck exact versions and database timestamps before a real project uses these controls.
- Popularity, recent commits, releases and green upstream checks are not security certification.

## Result

Ten additional sources now have explicit ForgeKit relevance ratings, immutable source snapshots, licence evidence, workflow mappings and adoption boundaries. The batch supports clearer security-control separation and stronger provenance/evidence handling. No third-party code, packages, skills, Actions, MCP servers or hosted services were adopted.
