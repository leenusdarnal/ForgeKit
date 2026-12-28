# ForgeKit site self-application review — 2026-12-28

## Purpose

Apply ForgeKit's own project-discovery, design-engineering, implementation-review and verification guidance to the ForgeKit documentation website. This is a maintainer self-application exercise, not an independent adoption study and not a controlled with/without-ForgeKit comparison.

## Project context confirmed

- Repository: `leenusdarnal/ForgeKit`
- Reviewed revision: `ae0296b165bb794a43f5c4b484c8f3f83b4d443068166243b231b8ab91e6b154` (main)
- Product: searchable, guide-first documentation site for developers and AI coding agents.
- Runtime and build: SvelteKit 3, Svelte 5, TypeScript, Tailwind CSS 4, static output for GitHub Pages.
- Primary user outcomes: find the right engineering guidance, understand it, apply it to a project, and verify the resulting work.
- Operating constraints: keep the site lightweight, maintainable, keyboard-accessible and compatible with the existing free GitHub Pages deployment; do not add paid services, external integrations or new dependencies without an evidenced need.
- Design authority: `site/DESIGN.md`, constrained by the shared `docs/DESIGN-SPECIFICATION-STANDARD.md`.

## User journeys reviewed

1. New project: home → Get started → First Project Workflow / Project Starter Guide.
2. Existing project: home → quality gates → relevant lifecycle guidance.
3. Agent-assisted work: home → AI Agent Guide → smallest relevant skill and verification guidance.
4. Reference reading: collection → article → table of contents / related reading / previous-next navigation.
5. Discovery: global search and keyboard shortcut; reader preferences for theme and reading comfort.

The live homepage DOM exposed a single primary H1, named primary navigation, skip link, three task-first entry paths, five lifecycle stages, four content collections, and the design/visualization guide. It also exposed search, reading-preference and mobile-navigation controls. Homepage link destinations observed in the browser used the published ForgeKit base path.

## Design decisions reviewed against ForgeKit guidance

- **Product fit:** reading and discovery remain primary; the site does not present itself as a generic SaaS dashboard.
- **Information hierarchy:** the homepage starts with the product promise and agent quick reference, then offers task-based entry points, the lifecycle, and the resource library.
- **Reuse:** the site uses its existing Tailwind utilities, CSS semantic tokens and shared layout rather than introducing a competing component or token system.
- **Responsive intent:** the site design contract specifies 320–1440 CSS-pixel coverage, a mobile navigation drawer, mobile article contents and a desktop article sidebar.
- **Accessibility intent:** semantic landmarks, skip navigation, visible focus, keyboard-operable dialogs, current-page semantics, reduced-motion support and automated axe/Playwright coverage are part of the existing contract.
- **Scope discipline:** no new dependency, service, integration, framework or visual feature is justified by this review.

## Verification performed

| Check | Result | Boundary |
|---|---|---|
| Read current project design specification and key site source files | Completed | Source review, not a full repository audit |
| Read live published homepage text and interactive element inventory in a browser | Completed | Homepage only |
| Inspect homepage heading structure, landmarks, navigation labels and link destinations | Completed | DOM-level inspection; not a full link crawler |
| Capture desktop and mobile homepage screenshots | Completed | Mobile screenshot inspected; desktop screenshot captured but not used for pixel-level claims |
| Exercise search, theme, reader settings and mobile drawer interactions | Not performed | Requires a controlled interactive browser session |
| Run local unit, Svelte/TypeScript, build and Playwright suites | Pending for the follow-up UI adjustment | PR CI is the acceptance gate; the earlier PR check run predates this adjustment |
| Manual screen-reader / assistive-technology testing | Not performed | No certification is claimed |

Existing CI evidence remains the source for prior automated checks. This review does not represent a fresh CI run.

## Findings and decisions

### Accepted

- The current site direction is coherent with its actual purpose: technical reading, resource discovery and task-first onboarding.
- The home-page information architecture has clear paths for new projects, existing projects and agent-assisted work.
- Existing search, preferences, article navigation and responsive patterns are worth maintaining; no speculative redesign is warranted.
- The site-specific design record is approved as the current baseline. Approval does not imply every state or assistive technology has been tested.

### UI improvement implemented

- Mobile homepage capture showed an oversized hero consuming much of the initial viewport before users reached the task-first entry points. The mobile hero now uses a smaller heading scale, tighter top/section spacing and a more compact supporting paragraph. Desktop typography and layout breakpoints remain unchanged. This is a responsive density adjustment, not a redesign; CI browser/accessibility checks are required before acceptance.

### Follow-up maintenance observation

- `site/src/app.css` has accumulated later contrast corrections and repeated token/semantic-token declarations. The cascade contains explicit light/dark `.text-muted` overrides in addition to the base semantic tokens. This is a maintainability and source-of-truth clarity concern, not a demonstrated visual defect. Do not refactor it without tracing token consumers and running the full site/browser checks.

### Evidence not claimed

- This maintainer self-review is not independent developer adoption evidence.
- Homepage DOM inspection is not proof of successful task completion or usability.
- Automated accessibility checks are not formal accessibility certification or manual screen-reader verification.
- No controlled comparison against an equivalent project without ForgeKit guidance was run.

## Outcome

ForgeKit has been applied to its own site as a bounded project review. The existing product direction is retained. A small mobile-only homepage density improvement is implemented based on the mobile screenshot; no dependency or service is introduced. The CSS cascade observation is retained as a separate maintenance candidate and is not refactored here.

This report partially informs Issue #181 Workstream 7. It does **not** complete the controlled comparison, independent scoring or evidence-based correction requirements, and must not be used to close Issue #181.
