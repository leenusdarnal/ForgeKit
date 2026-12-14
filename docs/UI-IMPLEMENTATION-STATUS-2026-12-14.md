# ForgeKit UI implementation and verification status

**Updated:** 14 December 2026  
**Scope:** Responsive documentation-site UI, interaction quality and browser regression coverage.

## Implemented and covered

- Responsive layout checks across desktop (1440px), mobile (390px) and narrow mobile (320px).
- A sitemap-driven browser matrix that visits every published documentation route and checks for document-level horizontal overflow and exactly one main page heading.
- Mobile navigation viewport-boundary and Escape-close checks across representative home, collection and detail routes.
- Reading preferences for theme, font size, content width and line height, including persistence and reset behavior.
- Search keyboard navigation, result selection, retry behavior, focus restoration and no-result recovery.
- Article reading progress, table-of-contents behavior, code-copy and code-wrap controls.
- Automated accessibility scans and keyboard/touch-target regression checks.

## Verification boundaries

Automated browser tests are repeatable regression checks, not a replacement for a human visual review or assistive-technology testing. The following remain manual tasks:

1. Screen-reader walkthroughs with supported desktop and mobile assistive technologies.
2. Keyboard-only end-to-end walkthrough across all dialogs, collection controls and article navigation.
3. Independent reader feedback and usability sessions.
4. Recheck the published GitHub Pages artifact for the previously observed duplicate-H1 mismatch after the owner-authorized Pages publication. Do not trigger that publication without owner approval.

## Release checks

For each UI change, require repository CI and site CI. Site CI must include unit tests, Svelte/TypeScript validation, production static build, Playwright browser tests and accessibility checks. Repeat the visual review after material layout or theme changes.
