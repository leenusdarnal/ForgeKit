# Interface Design and Data Visualization Guide

This guide helps teams design interfaces that make a task easier to understand and complete. It covers information architecture, interaction feedback, motion, reading controls, component discovery and data visualization.

It is technology-neutral. Frameworks, component libraries and chart packages are implementation choices, not design requirements. For practical agent instructions on visual hierarchy, spacing, typography, semantic colour, surfaces, responsive behavior and a reusable visual QA checklist, see the [Design System and Interface Quality Guide](DESIGN-SYSTEM-GUIDE.md).

## 1. Start with the task

Before choosing components or drawing screens, answer:

1. Who is using this interface, and what are they trying to accomplish?
2. What information or action do they need first?
3. What decision should the interface make easier?
4. What is the smallest complete path from the current state to the desired outcome?
5. What could prevent completion: uncertainty, missing data, poor connectivity, permissions, accessibility barriers or an error?

Organize the first screen around the user's task, not the product's internal module names. Use plain-language routes such as "Start a project", "Review an existing project" or "Work with an AI agent" when those are the actual jobs.

Keep primary actions visible. Put advanced options behind a clearly labelled disclosure, menu or settings panel. Do not hide essential information behind hover-only controls.

## 2. Information architecture and discovery

Use a small number of meaningful top-level categories. Each category should answer a different user need and have a short explanation.

For large collections, provide:

- Search that works across titles, descriptions and section headings.
- A small set of useful filters or category tags.
- Stable, shareable URLs for individual resources.
- Clear empty states and a way to remove active filters.
- A consistent card pattern with title, short purpose and one distinguishing label.

Treat tags as metadata, not as a replacement for hierarchy. Avoid creating a new category for every individual feature.

A useful resource card answers three questions without opening it: what is this, when should I use it, and where will it take me?

## 3. Reading and reference experiences

Long-form technical content needs controls that support different reading contexts. Consider offering:

- A table of contents for section navigation.
- Adjustable text size, line spacing and reading width.
- A light, dark or system theme.
- Keyboard-accessible search and navigation.
- A visible source link when the displayed content is derived from a canonical file.
- Copy controls for commands, code and templates, with confirmation that is announced to assistive technology.

Persist preferences only when doing so provides a clear benefit. Keep the defaults comfortable and do not require an account to use local reading controls.

Preserve useful context while reading: breadcrumbs, section identity, estimated reading time, related reading and a clear next step. These should help rather than compete with the article.

## 4. Motion and interaction feedback

Motion should communicate state change, spatial relationships or feedback. It should not delay the task.

Prefer short, interruptible transitions for controls that can be toggled repeatedly. A drawer that opens and closes, for example, should smoothly reverse when the user changes direction. Use keyframe animations for deliberate, one-way sequences rather than every interactive state.

For navigation and overlays:

- Animate opacity and small translations before attempting complex layout movement.
- Avoid shifting surrounding content unexpectedly.
- Keep focus visible and move focus into a newly opened dialog or drawer.
- Return focus to the trigger when the interaction closes.
- Support Escape, keyboard navigation and touch.
- Respect `prefers-reduced-motion` in CSS and in JavaScript-driven or framework transitions.
- Keep all functionality available when animation is disabled.

Progressive enhancement is preferable to a hard dependency on newer browser motion APIs. A basic state change must still work when View Transitions, discrete-property transitions or animation features are unavailable.

In Svelte, the built-in transitions can be adapted using `prefersReducedMotion` from `svelte/motion`. For CSS-first entry and exit effects, modern CSS offers `@starting-style` and discrete transitions; use them only with a working non-animated fallback. Consider the View Transition API for meaningful page or layout continuity, not as a prerequisite for navigation.

For example, a Svelte drawer can keep its behavior while reducing movement:

```svelte
<script lang="ts">
  import { prefersReducedMotion } from 'svelte/motion';
  import { fly } from 'svelte/transition';

  let open = $state(false);
</script>

<button onclick={() => (open = !open)} aria-expanded={open}>
  Toggle navigation
</button>

{#if open}
  <nav transition:fly={{ x: prefersReducedMotion.current ? 0 : 20, duration: prefersReducedMotion.current ? 0 : 180 }}>
    <a href="/guides/">Guides</a>
  </nav>
{/if}
```


## 5. Component and tool selection

Choose components from the interaction requirement and its accessibility contract.

| Need | Useful primitive | Verify before adopting |
|---|---|---|
| Navigate between sections | Links, breadcrumbs, tabs where appropriate | Current location, keyboard focus, small-screen behavior |
| Reveal secondary information | Disclosure, popover or dialog | Focus behavior, Escape, outside-click rules |
| Choose a value | Native select, radio group or slider | Label, current value, keyboard operation |
| Search a collection | Search input and result list | Empty/loading states, keyboard selection, result context |
| Present dense records | Data table | Responsive strategy, sorting semantics, row and column labels |
| Explain a process | Ordered steps, flow or state diagram | Reading order and text equivalent |
| Visualize quantitative data | Chart matched to the question | Units, scales, source, update date and accessible alternative |

When discovering a library, browse by capability: UI component, chart, utility, data table, testing, developer tool or framework. Compare maintenance activity, documentation, compatibility, license, bundle cost, accessibility and dependency footprint before selecting it. A gallery listing is a discovery lead, not proof that a package is suitable or maintained.

Do not add a large library to solve an interaction that a native HTML element or a small local component can handle reliably.

## 6. Choose a visualization that answers the question

Begin with the question and the data shape. Do not begin with a chart library.

| Question | Good starting point | Important checks |
|---|---|---|
| How does a measure change over time? | Line chart | Continuous time axis, comparable intervals, clear date range |
| Which categories are larger or smaller? | Horizontal or vertical bar chart | Units, consistent scale, readable category labels |
| How is a whole divided? | Stacked bar; pie only for a few simple parts | Parts sum to the stated whole; labels remain distinguishable |
| How do two numeric measures relate? | Scatter plot | Both axes and units are explicit; avoid implying causation |
| How is a value distributed? | Histogram or box plot | Bin size or quartile definitions are clear |
| What are the stages and hand-offs? | Process map, flow diagram or state diagram | Direction, decision points and exception paths are visible |
| Where does activity occur? | Map only when geography matters | Geographic precision, units, source and privacy |

Use a table when readers need exact values or many categories. Use a chart when the pattern, comparison or change is materially easier to understand visually. A chart is not automatically better than a small table.

### Chart integrity

- Label axes, units, series and date ranges.
- Use a zero baseline for bar charts unless a clearly explained alternative is justified.
- Do not compare series with incompatible units on one scale.
- Do not use area or 3D effects that exaggerate differences.
- Distinguish zero, missing, unavailable and not-applicable values.
- State the source and when the data was last updated.
- Avoid relying on colour alone; combine colour with labels, symbols or patterns.
- Make the key takeaway understandable without hovering over a mark.

### Accessibility and fallback

Every meaningful chart needs a text summary and an accessible way to inspect the underlying values. Depending on the data, provide a semantic table, a structured list or a downloadable source. Announce dynamic updates without moving keyboard focus.

For interactive charts, support keyboard operation, visible focus and a non-interactive reading path. Tooltips must not be the only place where a value or explanation exists. Test contrast in both light and dark themes.

## 7. Interaction states and quality checks

For every interactive component, design and verify:

- Default and selected states.
- Hover, focus and active states where applicable.
- Loading, empty and error states.
- Disabled states with a clear explanation.
- Small-screen and narrow-content behavior.
- Keyboard-only use and screen-reader names.
- Reduced-motion behavior.
- Persistence and reset behavior, if preferences are saved.

Use real content in design reviews. Short placeholder strings often hide truncation, wrapping and hierarchy problems. Test long titles, long labels, missing values, empty lists, large tables and error messages.

Before release, verify that every control has an observable outcome, every navigation path has a destination, and the content remains usable when JavaScript or optional enhancement fails.

## 8. Practical review checklist

- [ ] The first screen makes the primary user task obvious.
- [ ] Navigation labels describe user goals rather than internal implementation.
- [ ] Search and filters help users find resources without creating duplicate categories.
- [ ] Articles provide clear hierarchy, useful anchors and a readable content width.
- [ ] Reading preferences are optional, understandable and resettable.
- [ ] Motion is brief, reversible when appropriate and disabled or reduced on request.
- [ ] Dialogs and menus work with keyboard, touch and assistive technology.
- [ ] A chart is used only when it clarifies a real relationship or pattern.
- [ ] Charts include source, date, labels, units and a text/table alternative.
- [ ] Components and dependencies were checked for current compatibility, licensing and maintenance.
- [ ] Tests cover both the expected path and empty, error and reduced-motion states.

## References and further exploration

The following are examples and discovery resources, not required dependencies:

- [Joy of Code: Entry and Exit Transitions With Modern CSS](https://joyofcode.xyz/entry-and-exit-css-transitions) — interruptible transitions, `@starting-style`, discrete-property transitions and the View Transition API.
- [Joy of Code: The Magic Behind Shiki Magic Move Code Animations](https://joyofcode.xyz/how-shiki-magic-move-works) — token-based code changes and how a renderer can animate enter, move and leave states.
- [Made with Svelte: UI Components](https://madewithsvelte.com/ui-component) — a category-led way to discover Svelte interface components and libraries.
- [Made with Svelte: Charts](https://madewithsvelte.com/charts) — a category-led discovery list for chart and visualization tools.
- [Diagram Design](https://diagramdesign.dev/) — an open-source reference for choosing diagram forms and applying editorial hierarchy, restrained colour and accessible HTML/SVG output. Treat generated diagrams as drafts that still require content and accessibility review.
- [Svelte motion: prefersReducedMotion](https://svelte.dev/docs/svelte/svelte-motion#prefersReducedMotion) — adapt Svelte transitions to a user's motion preference.

Always verify current documentation, release activity and compatibility before adopting a tool.


## 8. Design diagrams as explanations

A diagram should answer a specific question, not merely turn prose into boxes. Select its form from the relationship the reader needs to understand.

| Reader's question | Diagram form | Include |
|---|---|---|
| What are the major parts and boundaries? | System context or architecture | Actors, containers, trust boundaries, interfaces and ownership |
| How does information move? | Data-flow or integration map | Sources, transformations, stores, consumers and direction |
| What happens over time? | Sequence or timeline | Ordered events, participants, durations and important delays |
| What happens when a condition changes? | State machine | States, triggering events, guards and valid transitions |
| Who does what, and when? | Swimlane or service blueprint | Roles, hand-offs, customer-visible steps and backstage work |
| What depends on what? | Dependency graph | Direction, critical dependencies, cycles and ownership |
| How do tasks progress? | Process flow or decision tree | Actions, decisions, exception paths and terminal outcomes |
| How do values compare or distribute? | Chart, matrix or heatmap | Measures, units, scale, categories and source |
| How do requirements connect to delivery? | Traceability map | Stable IDs linking needs, design decisions, implementation and tests |

Do not default to a row of identical rounded rectangles. Use the visual grammar that matches the subject: sequence for order, lanes for responsibility, arrows for flow, boundaries for trust or ownership, and aligned columns for comparison. A diagram's structure should carry meaning even when colour is removed.

### Editorial quality rules

- Give the diagram one clear title that states the subject or conclusion.
- Establish hierarchy with position, grouping, type and whitespace before adding decoration.
- Use a restrained accent to draw attention to the one important path, decision or risk; do not assign a different bright colour to every node.
- Keep labels short and specific. Explain unfamiliar abbreviations and distinguish current state from proposed state.
- Make direction, scope, ownership and boundaries explicit. Avoid crossing lines where layout can clarify the relationship.
- Include a legend only when a symbol or encoding is not self-explanatory.
- Use consistent shapes for consistent meanings; do not use shape variation as decoration.
- Show exceptions and failure paths when they affect the decision or operational outcome.
- Prefer a small number of readable diagrams over one dense poster. Split by audience or question when necessary.

### Accessible and portable diagrams

- Provide a meaningful title and a concise description of the diagram's key relationship or takeaway.
- Keep an equivalent explanation in surrounding text; a screen reader must not be left with an unexplained image or blank SVG.
- Do not encode meaning with colour alone. Pair status or category with labels, patterns, line styles or symbols.
- Ensure labels remain readable at mobile widths and browser zoom. If the diagram is too wide, provide a deliberate scroll region and a useful text alternative rather than shrinking it until unreadable.
- Keep motion optional and off by default. Animate only when movement explains sequence, change or focus; respect reduced-motion preferences and preserve a complete static version.
- When a standalone offline artifact is required, prefer self-contained HTML/SVG with no remote fonts, scripts or runtime dependencies. Otherwise use the project's existing rendering and publishing path.
- Record the source data, assumptions, date and owner for diagrams that describe live systems, metrics or operational processes.

A diagram-generation skill or tool can help select a form and produce a first draft, but it does not replace content review, accessibility checks or verification against the real system. Treat generated output as a proposal until its labels, relationships and data are checked.

### Diagram review checklist

- [ ] The diagram answers one identifiable reader question.
- [ ] Its form matches the relationship being explained.
- [ ] The main path or important conclusion is visually obvious without relying on a rainbow palette.
- [ ] Direction, boundaries, roles and exceptions are accurate.
- [ ] Labels, legend and units are understandable at the intended size.
- [ ] A text description or equivalent explanation is available.
- [ ] Colour is not the only carrier of meaning.
- [ ] Static output remains complete when motion is disabled.
- [ ] Source, date and assumptions are recorded when the diagram is evidence-bearing.



### Reusable worked examples

The following diagrams are deliberately small, technology-neutral examples. Use them as starting patterns, then replace every actor, boundary, message and decision with verified project facts. They are illustrative—not architecture claims about ForgeKit or any production system.

#### 1. System context: show ownership and trust boundaries

![System context diagram showing a maintainer, web workspace, project API, database and external identity provider. Solid arrows show application data flow; a dashed arrow shows authentication delegation.](../site/static/diagrams/system-context.svg)

Use this form when a reader needs to understand scope, external dependencies and trust boundaries before implementation. Keep the people and external services outside the application boundary; label the protocol or responsibility on each connection. Do not imply that a boundary is a security control unless the system actually enforces it.

#### 2. Sequence: show an interaction in time

![Sequence diagram showing a browser save request, API session verification, database write, commit confirmation and saved response.](../site/static/diagrams/save-sequence.svg)

Use a sequence when order, ownership or a round trip matters. Number messages in reading order, distinguish requests from responses with line styles, and include the failure, timeout or retry path whenever it changes the design. The example omits those production branches to stay readable; add them before using it as an implementation specification.

#### 3. Decision flow: make exception paths visible

![Decision flow showing request validation, a successful processing path and an actionable correction-and-resubmission path for invalid requests.](../site/static/diagrams/validation-decision.svg)

Use a decision flow when a condition changes what happens next. Label every branch, make terminal outcomes explicit and return recoverable errors to a useful correction step. A flow that shows only the happy path is not a complete operational explanation.

For every example, preserve the same information in nearby prose or a structured list. The images have descriptive alternative text, but alt text is a concise summary—not a substitute for reviewing the underlying steps and assumptions. Keep the static diagram complete; do not require animation, hover or colour perception to understand it.
