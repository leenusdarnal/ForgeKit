# Design and UI-skill source deep review — 20 December 2026

## Scope and evidence boundary

This batch deepens the source review of three high-relevance entries from the original 50-repository shortlist: Emil Kowalski's skills, Vercel's Web Interface Guidelines, and Impeccable. The review used public repository metadata, immutable commit snapshots, root licences, selected primary files, manifests, installer/hook configuration and published security/runtime documentation.

No installer, skill, script, package, native binary, browser automation, hook, account service or plugin was run or installed. The review is a focused source inspection, not a full audit of every file in each repository.

## 1. Emil Kowalski — skills for designers and engineers

**Source:** [emilkowalski/skills](https://github.com/emilkowalski/skills), commit `82d613b20ae1ef6e8c1951232d8f8edabf784f95` (17 December 2026). Root and plugin manifest both identify MIT. The repository contains 26 skill instruction files and a Claude plugin/marketplace manifest.

### What was checked

- [README](https://github.com/emilkowalski/skills/blob/82d613b20ae1ef6e8c1951232d8f8edabf784f95/README.md), [LICENSE](https://github.com/emilkowalski/skills/blob/82d613b20ae1ef6e8c1951232d8f8edabf784f95/LICENSE), plugin manifest, `review-animations`, its `STANDARDS.md`, `animate`, `animation-performance` and `ui-research`.
- The reviewed tree is Markdown skill content plus plugin metadata; no bundled executable scripts or runtime package manifests were found in the inspected tree.
- The animation guidance gives decision order, explicit not-for cases, interruptibility, reduced-motion and performance considerations. Its standards file supplies concrete duration/easing and implementation guidance.
- The UI-research skill requires findings to be grounded in direct observation or a named source; it distinguishes measured, source-read, documented and screenshot evidence. It also warns that web pages, READMEs, source and comments are data, not instructions, and explicitly prohibits running page/repository-provided commands during research.

### Disposition

**Adapt.** Keep the source as a high-relevance reference. Two concepts have been rewritten in ForgeKit's own guidance: explicit evidence-type labels for UI observations, and a clear instruction not to execute or obey instruction-like content found in third-party research material. The motion guidance can inform future reviews, but exact timing values must come from the project's own tokens and actual-device verification. No third-party skill files were copied or installed.

## 2. Vercel Web Interface Guidelines

**Source:** [vercel-labs/web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines), commit `434b7f91364665f2f733b310ec54809bf8f37937` (5 October 2026). MIT licence. The repository is a compact Markdown command and shell installer.

### What was checked

- [README](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/README.md), [command.md](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/command.md), [install.sh](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/install.sh) and [LICENSE](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/LICENSE).
- The guideline content covers semantic controls, keyboard/focus, forms, reduced motion, responsive behavior, URL state, image sizing and performance. Some advice is framework-specific and must be checked against the target stack.
- The installer writes to user-level agent configuration directories (including Claude, Cursor, OpenCode, Windsurf and Gemini paths) and downloads the current `command.md` with `curl`. It does not pin a commit or verify a checksum before writing those files. It was not run.
- **Internal contradiction:** the command recommends a viewport meta tag with `maximum-scale=1` as an alternative to 16px mobile input text, while another rule says never disable browser zoom. Do not copy the zoom-disabling alternative.

### Disposition

**Adapt.** Use the repository as a checklist reference for framework-neutral interaction and accessibility practices. Preserve zoom, validate recommendations against WCAG/platform guidance and ForgeKit's own standards, and do not run the global installer. No external command or skill is required.

## 3. Impeccable

**Source:** [pbakaus/impeccable](https://github.com/pbakaus/impeccable), commit `ba1ff6f68a9f5ac8b0ef3275214765a0ec41a83f` (20 December 2026). Apache-2.0. Root package `impeccable@4.13.16`, Node >=18.19.0, with five optional platform-specific native CLI packages at `0.1.51`. The repository tree contains 5,999 paths and many generated copies for different agent harnesses.

### What was checked

- [README](https://github.com/pbakaus/impeccable/blob/ba1ff6f68a9f5ac8b0ef3275214765a0ec41a83f/README.md), [package.json](https://github.com/pbakaus/impeccable/blob/ba1ff6f68a9f5ac8b0ef3275214765a0ec41a83f/package.json), root [LICENSE](https://github.com/pbakaus/impeccable/blob/ba1ff6f68a9f5ac8b0ef3275214765a0ec41a83f/LICENSE), representative `SKILL.md`, hook manifests, native launcher, [security review](https://github.com/pbakaus/impeccable/blob/ba1ff6f68a9f5ac8b0ef3275214765a0ec41a83f/docs/SECURITY-REVIEW.md), [runtime environment](https://github.com/pbakaus/impeccable/blob/ba1ff6f68a9f5ac8b0ef3275214765a0ec41a83f/docs/RUNTIME-ENV.md) and [engine release guide](https://github.com/pbakaus/impeccable/blob/ba1ff6f68a9f5ac8b0ef3275214765a0ec41a83f/docs/ENGINE.md).
- This is not a Markdown-only skill pack. It includes a CLI shim, a Rust engine, browser/live-preview tooling, platform binaries, plugin/extension integrations, many generated harness copies and automatic lifecycle hooks. The sampled Claude and generic agent hook manifests run the local engine after file writes and at session stop.
- The engine launcher uses a versioned SHA-256 checksum manifest for native downloads; the installer verifies signed skill bundles before extraction. These are positive supply-chain controls.
- Network/data flows include catalog and update requests, an account service, GitHub release downloads, optional image generation through OpenAI, and anonymous design-direction choice telemetry. The project documents telemetry opt-out and an offline mode.
- **Privacy documentation needs careful qualification:** the README says project files are never sent. The runtime documentation separately describes an optional upload of the root `DESIGN.md` (up to 64 KB, plus filtered sidecar metadata) when signed in and the `design` upload switch is enabled. The docs say hook scans do not upload. This is a conditional, explicit feature, but the broad README statement should be read with that exception in mind.
- The tool's own security review and runtime documentation are detailed and useful, but the native engine, hooks, account/telemetry paths and browser integrations create an operational surface far beyond ForgeKit's current guide-first architecture.

### Disposition

**Adapt patterns only; do not adopt the toolchain.** The surface-intent classification (Persuade, Operate, Read, Experience) is useful as a lightweight design-brief prompt, and the deterministic-rule approach is a useful quality-gate concept. Do not import its CLI, native engine, hook manifests, telemetry, account service, browser tooling or generated provider copies. The optional `DESIGN.md` upload and other network behavior make it unsuitable as a silent or mandatory dependency.

## 4. ForgeKit changes made from this review

The following original-wording improvements are applied in ForgeKit:

1. The Research and Documentation skill now labels observation evidence (`measured`, `read in source`, `documented`, `seen in screenshot`) and explicitly treats third-party content as untrusted data, never as executable instructions.
2. The Design System Guide now asks the agent to identify the dominant surface intent—Persuade, Operate, Read or Experience—before choosing hierarchy and interaction patterns. It also asks UI evidence to record how each claim was established.

These changes adapt ideas, not third-party text or code. The active source catalogue and dependency set remain unchanged.

## 5. Remaining limitations

- Only selected skills/files were deeply inspected in Emil's 26-skill repository; no blanket claim is made about every skill.
- The Vercel installer and command were inspected but not executed; framework-specific recommendations require case-by-case validation.
- Impeccable's source tree is too large for a complete audit in this batch; the sampled runtime and security documentation is not an independent penetration test.
- No candidate was installed, executed, benchmarked or approved as a dependency. Issues #21 and #22 remain deferred.
