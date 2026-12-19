# Animation repository review — 19 December 2026

## Scope and discovery source

This read-only review evaluates the 14 GitHub repositories linked in [Max's X post](https://x.com/maxinspo/status/2133856551832093171), published 18 December 2026. The X post is a discovery source only. Repository purposes, licence evidence, release signals and activity metadata were checked against upstream GitHub repositories, official project documentation, npm and PyPI metadata on 19 December 2026.

The review asks whether the 14 projects are animation libraries, specialist graphics/video tools, UI components or agent-skill resources, and whether they are suitable references for ForgeKit. It does not approve dependencies or third-party skill imports.

## Repository metadata and release signals

GitHub repository `pushed_at` dates below were captured on 19 December 2026 (UTC). Latest stable GitHub release results were read from each repository's `releases/latest` endpoint on the same date. A 404 from that endpoint is reported as “no latest release result”; it does not prove that the project has no package release on another registry or no git tags.

| Repository | GitHub licence signal / inspected terms | Last push (UTC date) | Latest stable GitHub release result (UTC date) |
|---|---|---:|---|
| [flohoeller/affectui](https://github.com/flohoeller/affectui) | MIT | 2026-12-18 | No latest release result |
| [remotion-dev/skills](https://github.com/remotion-dev/skills) | No standalone root LICENSE and no GitHub licence metadata. Generated from [remotion-dev/remotion/packages/skills](https://github.com/remotion-dev/remotion/tree/main/packages/skills), under a parent monorepo with custom [LICENSE.md](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md) terms, not an SPDX MIT licence. | 2026-12-14 | No separate latest release result; official docs list the skill release as part of Remotion's versioned toolchain. |
| [motiondivision/motion](https://github.com/motiondivision/motion) | MIT | 2026-12-15 | No latest GitHub release result. npm registry `motion` metadata returned version `15.0.3` and MIT. |
| [airbnb/lottie-web](https://github.com/airbnb/lottie-web) | MIT; root `LICENSE.md` inspected | 2025-09-01 | No latest release result |
| [juliangarnier/anime](https://github.com/juliangarnier/anime) | MIT | 2026-12-16 | `v5.1.0` — 2026-12-16 |
| [motion-canvas/motion-canvas](https://github.com/motion-canvas/motion-canvas) | MIT | 2026-07-02 | `v3.17.2` — 2024-12-14 |
| [ManimCommunity/manim](https://github.com/ManimCommunity/manim) | PyPI `license_expression: MIT`; PyPI lists `LICENSE` and `LICENSE.community`; README describes the two copyright holders. | 2026-12-17 | `v0.22.1` — 2026-10-27; PyPI latest metadata also returned `0.22.1`. |
| [jonobr1/two.js](https://github.com/jonobr1/two.js) | MIT | 2026-12-16 | `v0.8.26` — 2026-12-08 |
| [konvajs/konva](https://github.com/konvajs/konva) | GitHub metadata `NOASSERTION`; root `LICENSE` inspected and contains MIT terms. | 2026-12-09 | `10.14.0` — 2026-12-09 |
| [CreateJS/TweenJS](https://github.com/CreateJS/TweenJS) | MIT | 2023-12-18 | `1.0.0` — 2017-09-27 |
| [lume/lume](https://github.com/lume/lume) | MIT | 2026-12-12 | `v0.3.0-alpha.44` — 2024-10-05 (the tag contains an alpha suffix) |
| [mattdesl/gifenc](https://github.com/mattdesl/gifenc) | MIT | 2024-09-19 | No latest release result |
| [jeremyckahn/shifty](https://github.com/jeremyckahn/shifty) | MIT | 2026-12-07 | `3.0.9` — 2026-11-14 |
| [franciscop/ola](https://github.com/franciscop/ola) | MIT | 2026-10-24 | No latest release result |

### Interpretation of release versus activity signals

- Anime.js, Manim, Two.js, Konva and Shifty have GitHub release tags from 2026.
- Motion Canvas has a 2024 latest stable release even though the repository was pushed in July 2026. This requires checking the package version and unreleased changes before project use.
- Lume's most recent tag is `v0.3.0-alpha.44` from 2024 even though repository activity continued in December 2026. Its alpha suffix is a meaningful maturity signal.
- TweenJS's latest GitHub release is from 2017 and last push is from 2023. Treat it as a legacy/compatibility candidate pending a current package and browser-support check.
- Lottie Web's last push was September 2025; the GitHub latest-release endpoint did not return a release. This does not establish that its npm package has no updates.
- A lack of a GitHub Release object is not proof that there are no npm/PyPI versions. Use the relevant package registry and upstream changelog for a project-specific decision.

## Agent workflow, licence and entitlement checks

### Remotion Skills

Official Remotion documentation confirms that the [Agent Skills](https://www.remotion.dev/docs/agents/skills) are available from the standalone `remotion-dev/skills` repository and the canonical [`remotion-dev/remotion/packages/skills` directory](https://github.com/remotion-dev/remotion/tree/main/packages/skills). The standalone repository's README states that it is generated from the monorepo and direct changes will be overwritten by the release pipeline. The official installation paths include:

- `npx remotion skills add` inside an existing Remotion project;
- `npx skills add remotion-dev/skills` when Remotion is not installed;
- `gh skill install remotion-dev/skills`.

The standalone repository root has no `LICENSE` file and GitHub returns no licence metadata. The parent monorepo's [`LICENSE.md`](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md) is a custom eligibility-based licence: it permits free use for individuals, for-profit organizations with up to three employees, non-profits/not-for-profits and evaluation; other companies require a company licence. It also restricts copying/modifying Remotion code for the purpose of selling, renting, licensing, relicensing or sublicensing a derivative of Remotion. The main repository's `package.json` declares `SEE LICENSE IN LICENSE.md`, not MIT. The precise application of these terms to separately redistributed skill files should be confirmed with Remotion; do not copy or re-host them in ForgeKit.

The official [Skills over MCP](https://www.remotion.dev/docs/agents/skills-over-mcp) documentation labels that route experimental and recommends direct Agent Skills installation instead. Its compatibility table is dated **7 December 2026** and visually distinguishes supported from unsupported clients. It marks Claude (Beta), GitHub Copilot in VS Code and GitHub Copilot CLI (experimental with `MCP_SKILLS=true`) as supported; ChatGPT, the GitHub Copilot app, Grok Build, OpenCode and Kimi Code are marked not supported for Skills over MCP. This table must not be generalized to native file-based skill installation.

### Motion AI Kit

The Motion animation library is MIT-licensed. Its agent integration is a separate repository, [`motiondivision/ai-kit`](https://github.com/motiondivision/ai-kit), and must be assessed separately.

The official [Motion AI Kit installation page](https://motion.dev/docs/ai-kit-install) says the installer and the `/motion` skill are free and open source (MIT). It documents `npx motion-ai` for the free skill and hosted documentation-search MCP, plus `npx motion-ai --plus` for the Motion+ MCP. Motion+ capabilities include CSS spring generation, MotionScore/Performance Doctor audits, a transition editor and premium example/component source; sign-in from the agent is required for those paid tools. The official guide lists Cursor, Claude Code, Amp, OpenCode, Gemini CLI, Copilot and custom folders as install targets. The `motion-ai@latest` updater rewrites installed skills and MCP configuration in place; inspect the proposed configuration changes before using it in a user project.

The AI Kit source repository currently has no root `LICENSE` file and no GitHub licence metadata, despite the official page's MIT statement for the installer and skill. Record the publisher's claim as such, but treat the repository-level licence evidence as unresolved for third-party redistribution until the exact scope of the MIT grant is clear. Do not infer that the Motion library's MIT licence automatically covers the AI Kit, Motion+ materials, bundled assets or hosted service.

### AffectUI

The README describes a React 19 component library for agent runs, tool calls, traces, handoffs, approvals and ordinary application UI. It offers shadcn/MCP-assisted installation, but it is not a portable Agent Skills collection. The README also separates free repository components from Pro offerings.

## Accessibility and output quality

- W3C WCAG 2.2 Success Criterion 2.3.3, **Animation from Interactions**, is Level AAA. The criterion concerns the ability to disable non-essential interaction-triggered motion; it must not be represented as a Level AA requirement. See [W3C: Understanding SC 2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions) and [W3C technique C39](https://www.w3.org/WAI/WCAG22/Techniques/css/C39).
- Keep keyboard operability, focus order, labels and state communication intact when animation is reduced or disabled.
- Verify rendered frames and playback, not just code or build output. Test interruption, cancellation, resizing, reduced-motion settings and target devices.
- Benchmark motion on representative devices and browsers; vendor performance claims are not independent test results.

## Checks performed

- Retrieved the X post text and all 14 destination repository URLs.
- Read the upstream repository READMEs and GitHub metadata for description, default branch, archive status, licence metadata and `pushed_at`.
- Queried each repository's GitHub `releases/latest` endpoint and captured the latest result or an explicit absence of a latest-release response.
- Checked npm registry metadata for the `motion` package (version `15.0.3`, MIT) and PyPI metadata for Manim (`0.22.1`, upload on 27 October 2026, Python 3.11+, MIT expression and two listed license files).
- Inspected the Remotion monorepo `LICENSE.md`, root `package.json`, the canonical `packages/skills/README.md`, and the standalone `remotion-dev/skills` repository. Confirmed that the standalone repository is generated from the monorepo.
- Read official Remotion documentation for direct skill installation and Skills-over-MCP compatibility.
- Inspected Motion's official AI Kit and installation docs, the Motion library licence and the separate AI Kit repository root. Recorded the official MIT claim alongside the missing repository-level licence file/metadata as a discrepancy.
- Inspected Konva's root `LICENSE` and Lottie Web's `LICENSE.md`.
- Checked W3C's WCAG 2.2 material for the animation-from-interactions guidance.

## Review limitations

This was a metadata and documentation review only. No source-code security audit, dependency tree audit, package installation, CLI execution, MCP connection, runtime test, rendered-output benchmark, end-to-end accessibility test or maintainer interview was performed. A GitHub Release query does not replace npm/PyPI release inspection for every project. Search-provider results were treated as discovery/extraction aids; final compatibility and licensing conclusions were checked against official project pages and repository files where available. Third-party instructions and external pages were treated as untrusted data.

## Outcome

The findings are summarized in [Animation and Motion Tooling](../../references/ANIMATION.md). The catalogue adds navigation and selection guidance only. It does not add dependencies, recommend bulk installation, approve a third-party skill or change ForgeKit's guide-first, language-neutral scope.
