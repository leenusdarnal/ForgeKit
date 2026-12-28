# ForgeKit documentation site — design specification

Project-specific design baseline for the SvelteKit documentation site. Approved by the repository owner for continued application and maintenance through the ForgeKit self-application review dated 28 December 2026. This approval establishes the current site direction; it does not certify every rendered state, browser combination or assistive-technology behavior. The repository-wide design specification standard in `docs/DESIGN-SPECIFICATION-STANDARD.md` remains normative.

## Status and ownership

- Status: Approved baseline — 28 December 2026
- Approval scope: current site direction and existing design contracts; changes remain subject to evidence and the verification contract below.
- Applies to: `site/` documentation website
- Primary users: developers and maintainers reading, searching and applying ForgeKit guidance
- Dominant surface intent: Read, with secondary discovery and navigation tasks
- Canonical implementation sources: `site/src/app.css`, `site/src/interactions.css`, `site/src/routes/+layout.svelte`, `site/src/routes/[section]/[slug]/+page.svelte`, and the relevant Playwright tests

## 1. Experience direction

The site is a focused technical reading and discovery interface. It should make the right guidance easy to find, comfortable to read and practical to apply without competing with the content.

- Prioritize readable long-form content, clear information hierarchy and predictable navigation.
- Use restrained brand colour for links, focus, current location and meaningful emphasis.
- Keep article content primary; keep navigation, metadata and related links secondary.
- Preserve task-first entry points and the Understand → Plan → Build → Verify → Maintain journey.
- Use distinct surfaces only for the primary task choices and controls that need a clear boundary; present the lifecycle, resource directory and supporting navigation as compact lists.
- Keep collection filters in a compact toolbar and resource results in a scan-friendly list rather than a grid of equal-weight promotional cards.
- Avoid decorative metrics, repeated shadows and unnecessary card surfaces.

**Evidence:** The home page presents task-first pathways and a project journey; article pages use a reading column, table of contents, related reading and previous/next navigation. These are observed in the current route components.

## 2. Evidence and open decisions

| Decision or observation | Status | Evidence |
|---|---|---|
| The site is a reading and discovery experience | Observed | `site/src/routes/+page.svelte`, `site/src/routes/[section]/[slug]/+page.svelte` |
| Semantic surface, text, border and brand tokens exist | Observed | `site/src/app.css` |
| Light and dark themes are supported | Observed | `site/src/app.css`, `site/src/routes/+layout.svelte` |
| Article content uses a 70ch default measure, 16px base size and 1.7 line height | Observed | `site/src/app.css` |
| Mobile navigation is a modal drawer; desktop navigation is inline | Observed | `site/src/routes/+layout.svelte` |
| Article pages provide a mobile table of contents and a desktop sidebar | Observed | `site/src/routes/[section]/[slug]/+page.svelte` |
| Code blocks provide copy and line-wrap controls | Observed | `site/src/routes/+layout.svelte` |
| Exact browser support and assistive-technology compatibility | Unknown | Requires a separately defined support matrix and manual testing |
| Inter font asset provenance and redistribution rights | Unknown | CSS lists Inter with system fallbacks; no bundled font licence was established in this review |
| Whether every theme combination meets contrast requirements | Unknown | Requires measured contrast checks for the rendered states |

Do not turn the observed values into universal ForgeKit defaults. They describe this site only.

## 3. Tokens

The following values are observed in `site/src/app.css`. Change the source tokens centrally; do not scatter one-off overrides.

| Role | Light/default value | Dark value | Scope |
|---|---|---|---|
| Page surface | `oklch(98.4% 0.004 255)` | `oklch(18% 0.018 257)` | Site canvas |
| Raised surface | `#fff` | `oklch(22% 0.02 257)` | Cards, dialogs, elevated content |
| Primary text | `oklch(22% 0.025 257)` | `oklch(94% 0.008 257)` | Main content |
| Muted text | `#475569` | `#cbd5e1` | Supporting content |
| Border | `oklch(90% 0.012 257)` | `oklch(34% 0.018 257)` | Dividers and component boundaries |
| Brand/action | `#174f9f` | `oklch(75% 0.14 260)` | Links, selected and primary actions |
| Soft brand surface | `#dcecff` | `oklch(31% 0.055 260)` | Selected and supporting emphasis |
| Body type | Inter, then system sans-serif fallbacks | Same stack | All site content |
| Article measure | `70ch` | `70ch` | Default reading width |
| Article base type | `16px` | `16px` | User-adjustable reader setting |
| Article line height | `1.7` | `1.7` | User-adjustable reader setting |

The user can adjust reading width, type size and line spacing through the reading preferences UI. Do not hard-code those settings into article components.

## 4. Component contracts

### Global header and navigation

- Desktop: show the primary Guides, Skills, Templates, Examples and About navigation.
- Narrow layouts: replace the inline navigation with the mobile navigation trigger and drawer.
- Mark the current section with `aria-current="page"`.
- Keep the skip-to-content link available.
- The mobile drawer is modal, identifies itself as “Explore ForgeKit”, isolates the background while open and closes on Escape or navigation.
- Preserve visible keyboard focus and a minimum 44px control target.

### Home, onboarding and collections

- Keep the three task-first home pathways prominent; these are the primary entry points and may use restrained, consistent surfaces.
- Represent repeated navigation choices and resource directories as semantic lists; retain heading levels for link titles and use ordered lists only for genuinely ordered sequences.
- Present the project lifecycle as a linked sequence with clear numbering, not five competing cards.
- Present the Guides, Agent skills, Templates and Examples directory as a compact set of links with concise descriptions.
- On the getting-started page, show task choices and workflow steps as grouped lists with separators; reserve a filled brand action for the single primary next step.
- On collection pages, keep search, stage filters, result count and sort controls together in a compact toolbar. Display resources as semantic list items with title, summary and secondary stage/read-time metadata.
- Preserve 44px touch targets for filter and clear controls; resource rows must remain fully keyboard-focusable and free of page-level horizontal overflow.

### Search and reading preferences

- Search opens in a labeled dialog and supports keyboard navigation.
- Closing the search dialog returns focus to its opener.
- A failed search-index request must expose a retry path.
- Reading preferences expose system/light/dark theme and reader typography controls.
- Dialog open/close and focus restoration must remain keyboard-operable.

### Article reading view

- Keep one clear article title, breadcrumb context and readable article measure.
- Use a mobile table of contents on narrow layouts and a desktop table-of-contents sidebar when space permits.
- Preserve heading order and stable anchor navigation.
- Related reading and previous/next links are secondary to the article body.
- Code blocks may scroll horizontally or wrap when the user activates line wrapping; copying must preserve the original code text.
- Copy success and failure must be announced to assistive technology.

### Data visualizations and diagrams

- Prefer responsive, lightweight native SVG for charts, workflow diagrams and architecture illustrations when a visual is clearer than prose alone. Keep simple navigation and ordered tasks as semantic HTML rather than converting everything into graphics.
- Use a meaningful `viewBox` and fluid sizing; avoid fixed pixel dimensions that force page-level overflow. Keep labels legible at narrow widths.
- Give each informative SVG a `<title>` and `<desc>`, connected through `aria-labelledby`. Do not rely on color alone; pair color with labels, shape or position.
- Provide the exact underlying values in an adjacent semantic HTML table or equivalent text. Chart tests must verify representative labels and values, not merely the presence of the SVG or table.
- Match the chart to the data: use bars or dot plots for independent categories, line charts only for ordered continuous sequences or meaningful trends, and donut charts only for a small number of parts that make up one whole. Do not connect unrelated categories to imply continuity.
- Mark sample values clearly as illustrative and never present them as live project telemetry. Use current theme tokens for SVG strokes, fills and text.
- Keep simple visualizations dependency-free. Consider Layer Cake for repeated custom scales and coordinate systems, LayerChart for a broader family of reusable charts, or Svelte Flow for genuinely interactive node graphs. Add one only when the required functionality justifies its bundle, accessibility and maintenance cost.

## 5. Responsive behavior

- The site layout must work from 320 CSS pixels upward; test 320, 360, 390, 768, 1024 and 1440 CSS-pixel widths.
- Collapse the desktop navigation into the mobile drawer at the existing responsive breakpoint.
- Keep article content as the primary column; show the desktop table of contents only when the wide layout has sufficient room.
- Use the mobile table of contents on narrow screens.
- Tables and code blocks may have their own keyboard-accessible horizontal scroll region; do not create page-level horizontal overflow.
- Preserve readable content measure rather than stretching paragraphs across the full desktop viewport.

The exact breakpoints are implementation details in the existing Tailwind/CSS layout. Change them only when actual content pressure and browser tests justify the change.

## 6. Accessibility and motion

- Use semantic landmarks, headings, labels, buttons and links.
- Preserve the skip link, visible focus ring, dialog names, focus restoration, live status announcements and current-page semantics.
- Keep keyboard operation available for navigation, search, preferences, table of contents and code actions.
- Keep interactive targets at least 44 CSS pixels where the current UI and tests require it.
- Do not rely on colour alone for status or meaning.
- Honor `prefers-reduced-motion`; remove or substantially reduce non-essential transitions and entrance motion.
- Automated axe checks and Playwright keyboard tests are useful regression evidence, not a substitute for manual screen-reader or assistive-technology testing.

## 7. Verification contract

For meaningful site UI changes:

1. Run unit tests, Svelte/TypeScript checks and a production build.
2. Run Playwright browser tests at representative desktop and narrow/mobile widths.
3. Check page-level overflow, keyboard navigation, visible focus, dialog behavior and relevant state transitions.
4. Run automated accessibility scans on affected page templates and interactive states.
5. Review screenshots or the rendered page when visual changes materially affect hierarchy, density, spacing or responsive behavior.
6. Record actual results, limitations and any unverified assistive-technology behavior.

Current CI coverage includes collection/article/home routes, viewport checks at 320–1440 CSS pixels, keyboard and focus behavior, and serious/critical axe scans. A passing CI run does not establish user research, visual approval or comprehensive screen-reader compatibility.

## 8. Maintenance

- Keep this file aligned with `site/src/app.css`, route components and Playwright coverage.
- Update it when the site owner approves a durable design decision.
- If an implementation intentionally departs from this specification, explain why in the change or decision record.
- Do not add a second token system or copy this site-specific style into the technology-neutral ForgeKit standard.
