# Design specification workflow exercises

**Purpose:** Exercise the project design specification workflow against three different interface contexts before treating the standard as operational guidance.

**Exercise type:** Model-assisted desk exercises using the explicit scenario facts below. The sample outputs were authored during this exercise; they are not independent-agent runs, user research, browser tests or claims about real products. A separate agent-host run remains useful validation where an independent host is available.

## Shared workflow under test

For each scenario, the agent must:

1. Identify the task, users and interface surface from supplied facts.
2. Check whether an existing design authority is available. If none is supplied, say that it is unknown rather than inventing one.
3. Decide whether a separate specification is proportionate.
4. Record only relevant visual and interaction rules, labeling evidence and unknowns.
5. Describe responsive behavior and applicable accessibility states.
6. Define how the implementation would be verified.

A specification is successful when it is useful for implementation without pretending that missing evidence exists.

## Exercise A — Operational dashboard

**Scenario facts**

- Users monitor warehouse dispatch queues and exceptions.
- The main screen contains a filterable table with shipment, destination, status and last-updated fields.
- Users can open a shipment and retry a failed dispatch.
- The existing product token and component source was not supplied.
- The target must work on desktop and narrow mobile screens.

**Proportionate output**

- **Experience:** operational and information-dense; prioritize queue scanning, exception recognition and safe action.
- **Evidence:** table fields and retry action are supplied facts. Existing tokens, exact colours, breakpoints and current component implementations are **Unknown**.
- **Semantic roles:** page canvas, table surface, primary text, muted metadata, structural border, keyboard focus and status roles. Values must come from the existing token source after inspection.
- **Components:** filter controls, data table, status indicator, shipment detail and retry action. Define retry confirmation/disabled/pending/error/success behavior only after checking the actual product requirements; do not invent permission rules.
- **Responsive behavior:** preserve shipment identity and status first; convert or horizontally contain secondary columns based on content testing; keep filters and retry action reachable without hiding critical state.
- **Accessibility:** labeled filters, semantic table headers, keyboard-operable row/detail actions, visible focus and announced retry result.
- **Verification:** inspect normal, filtered, empty, loading, failed and successful retry states at wide and narrow widths; test keyboard navigation and status announcements.

**Review result:** Useful and proportionate. It avoids made-up colour values, arbitrary breakpoints and assumed retry permissions. The responsive table treatment remains an implementation decision to verify.

## Exercise B — Documentation website

**Scenario facts**

- Readers follow technical setup and troubleshooting articles.
- Articles contain headings, code blocks, inline links and copy-code controls.
- Readers need desktop and mobile access.
- Existing typography tokens, navigation implementation and supported themes were not supplied.

**Proportionate output**

- **Experience:** reading-first; prioritize scanning, readable line length, clear hierarchy and reliable code copying.
- **Evidence:** content types and copy-code control are supplied facts. Font family, exact content width, theme support and current navigation behavior are **Unknown**.
- **Semantic roles:** reading canvas, article surface if one exists, primary/body text, secondary metadata, inline-link, code surface, border and focus.
- **Components:** article heading hierarchy, table of contents if present, inline links, code block and copy control. Copy feedback needs a clear success and failure state.
- **Responsive behavior:** maintain readable text measure; allow long code to scroll or wrap intentionally; make navigation and copy controls reachable on narrow screens.
- **Accessibility:** logical heading order, descriptive link text, keyboard-operable copy control, visible focus and announced copy result. Do not use colour alone to convey code or warning meaning.
- **Verification:** inspect a long article, a short article, nested headings, long code, link-heavy content and copy success/failure at wide and narrow widths; test keyboard and text resizing.

**Review result:** Useful without importing dashboard-specific density or unnecessary theme rules. Exact typography and navigation choices remain unknown until the repository is inspected.

## Exercise C — Small utility application

**Scenario facts**

- A user pastes CSV text and chooses a delimiter.
- The utility previews parsed rows and reports malformed input.
- It has one primary task and no established multi-screen design system.
- Theme, persistence and export behavior were not requested.

**Proportionate output**

- **Specification decision:** use a short task-specific note or existing component conventions; a full token catalogue and exhaustive component inventory are not justified.
- **Experience:** make paste → choose delimiter → inspect preview the obvious sequence.
- **Evidence:** input, delimiter choice, preview and malformed-input feedback are supplied facts. Persistence, export, theme and exact parsing rules are **Unknown** and must not be added as assumed features.
- **Semantic roles:** input surface, readable text, focus, preview boundary and error status only where needed. Reuse platform defaults unless the project already defines tokens.
- **Components:** labeled multiline input, delimiter selector, preview and parse-error message.
- **Responsive behavior:** controls and preview stack in task order; wide tables may scroll without making the input inaccessible.
- **Accessibility:** explicit labels, keyboard operation, visible focus, meaningful error text and a logical reading order.
- **Verification:** test valid input, empty input, malformed rows, quoted delimiters, keyboard-only use and narrow-screen preview behavior against the parser's actual acceptance rules.

**Review result:** The workflow correctly recommends a minimal specification rather than forcing every template section into a small utility.

## Cross-exercise assessment

| Criterion | Dashboard | Documentation | Utility |
|---|---|---|---|
| Proportionate specification | Focused shared components and states | Reading and navigation contract | Minimal task note |
| Evidence and unknowns explicit | Pass | Pass | Pass |
| No invented token values | Pass | Pass | Pass |
| Responsive behavior described | Pass; implementation unverified | Pass; implementation unverified | Pass; implementation unverified |
| Relevant accessibility behavior | Pass as planned checks | Pass as planned checks | Pass as planned checks |
| Verification criteria actionable | Pass | Pass | Pass |

**Overall result:** The standard and template can guide three distinct interface contexts without forcing a common aesthetic or requiring every template section. The most important correction from this exercise is to make theme mapping explicitly conditional; the template now uses a neutral value/scope table instead of implying every project must provide light and dark values.

## Limits and next verification

- These are controlled desk exercises, not independent agent-host runs.
- No real application was modified or rendered during these exercises.
- Responsive, keyboard, screen-reader and visual behavior are verification plans, not completed tests.
- Before claiming independent workflow effectiveness, run the same scenarios with an available separate coding-agent host and compare its output against the criteria above.
- Phase 4 implementation/browser verification must establish actual rendered behavior.

