# ForgeKit Design Playbook

This guide turns practical interface-design principles into decisions and checks that an AI agent can apply while planning, implementing and reviewing a user interface. It complements the [Interface Design and Data Visualization Guide](INTERFACE-DESIGN-AND-DATA-VISUALIZATION.md), which covers information architecture, interaction patterns, motion and charts.

The guidance is technology-neutral. It does not prescribe a framework, CSS system, component library, visual style or brand. Adapt the system to the product, users, content, platform and existing codebase.

## 1. Design for the user's task

Before choosing a layout or component, establish:

- **User:** who is using this screen, and what knowledge or constraints do they bring?
- **Task:** what are they trying to do now?
- **Priority:** what information or action matters most at this moment?
- **Context:** what happened before this screen, and what should happen next?
- **Constraints:** device sizes, input methods, accessibility needs, localization, connectivity, permissions and data sensitivity.
- **Evidence:** what user research, existing product patterns or requirements support the design?

Write a one-sentence task statement, for example: "A project maintainer needs to identify failed checks and reach the relevant log without searching through unrelated settings."

### Identify the dominant surface intent

| Intent | User outcome | Design priority |
|---|---|---|
| **Persuade** | Decide whether to trust, choose or act. | Clear value, credible evidence, objections and a focused next action. |
| **Operate** | Complete a task or manage a workflow. | Scanability, predictable controls, status feedback and efficient recovery. |
| **Read** | Understand information or guidance. | Structure, legibility, navigation and traceable sources. |
| **Experience** | Explore or appreciate an artifact. | Let the work lead; keep surrounding controls and chrome out of the way. |

A product can combine these intents, but name the dominant one for the screen being designed. Do not let conversion patterns dominate a task interface or dashboard density dominate a reading experience.

Then define the primary action and the information needed to complete it. Organize the screen around that task, not around internal service boundaries, database entities or the component tree.

Do not invent user research. Label assumptions and validate high-impact assumptions before committing to a costly design.

### Set an experience direction

A task statement explains what the screen must help someone do; an experience direction explains how the product should feel while doing it. Define only enough direction to make consistent decisions:

- **Personality:** choose a few useful descriptors grounded in the audience and product purpose (for example, calm and precise, exploratory and expressive, or operational and information-dense).
- **Design principles:** state two or three observable rules that translate that personality into interface decisions.
- **Existing authority:** identify the brand guidance, design system, platform conventions or established screens that must be preserved.
- **References:** when examples are supplied, record what to learn from each—such as hierarchy, density, navigation or interaction—and what should not be copied.
- **Anti-goals:** name patterns that would make this product harder to use, less credible or less distinctive.

Keep this direction specific enough to guide a real choice, but do not turn adjectives into a rigid visual theme. A product can be restrained without being generic, expressive without being noisy, and consistent without making every screen identical. Do not introduce gradients, cards, dashboards, sidebars, oversized hero areas, rounded containers or decorative metrics by habit; use them only when they serve the task and content.

For substantial interface work, record a short direction statement, for example: "A focused operations workspace: dense but scannable information, direct language, restrained colour reserved for status, and actions placed beside the records they affect." For a small change, infer direction from the existing product and proceed without extra paperwork.

## 2. Establish visual hierarchy

A screen should communicate importance before the user reads every word.

Use a deliberate hierarchy:
1. **Primary:** the page purpose and the most important task or result.
2. **Secondary:** supporting information and common next actions.
3. **Tertiary:** metadata, optional detail and infrequent actions.

Create hierarchy with a small number of coordinated differences: position, spacing, size, weight, contrast and grouping. Do not make every element loud. If everything is emphasized, nothing is emphasized.

Practical rules:
- Give each screen one clear primary action unless the task genuinely has multiple equal outcomes.
- Use headings that describe the content or action that follows.
- Keep labels close to the controls or values they explain. Omit a repeated visible label only when context makes the meaning unmistakable; preserve an accessible name for every control.
- Keep semantic heading order correct independently of visual size. A heading's HTML level describes document structure, not the font size it must use.
- Group related content and separate unrelated content.
- Use muted styling for secondary information only when contrast remains sufficient.
- Do not use colour, size or position as the only way to communicate status or meaning.
- Avoid making decorative metrics or oversized hero text compete with the actual task.

**Agent decision:** before adding another visual emphasis, identify what should become less prominent. Prefer removing competing emphasis over increasing every element's size or colour.

## 3. Build a spacing and sizing system

Use a constrained spacing scale instead of choosing unrelated values throughout the interface. The exact scale is a project decision; derive it from the existing design system or establish it from the product's density, typography and platform.

A reasonable starting scale might use a base unit with steps such as 4, 8, 12, 16, 24, 32, 48 and 64. This is an example, not a mandatory token list. Larger values should be reserved for larger structural separations.

Apply spacing by relationship:
- Tight spacing for a label and its control, an icon and its text, or items within a compact group.
- Medium spacing between related controls or content blocks.
- Larger spacing between distinct sections or major regions.
- Consistent page gutters and content widths across sibling screens.

Rules:
- Prefer shared spacing tokens over repeated arbitrary values.
- Use padding to create space inside a component and margins or layout gaps to separate components.
- Do not add whitespace merely to make a page look sparse; preserve scanability and information density.
- Do not compress touch controls below the platform's usable target guidance.
- Test the scale with real content, narrow screens and dense data before standardizing it.
- Avoid using one spacing token for every relationship; hierarchy requires meaningful differences.
- Do not rely on a rigid grid when content has a clearer natural structure. Use columns where they improve comparison or alignment, and let content determine when regions stack, wrap or scroll.
- Avoid ambiguous spacing: keep related elements consistently closer to one another than to unrelated groups.

## 4. Define typography by role

Choose a readable typeface appropriate to the product's language coverage, platform, performance and licensing constraints. A system font stack is a valid choice.

Define roles rather than styling each text instance independently:
- Display or page title.
- Section heading.
- Subsection heading.
- Body text.
- Supporting or metadata text.
- Labels and controls.
- Code and technical identifiers.

For each role, define size, weight, line height and (where useful) letter spacing. Keep the number of roles small and document exceptions.

Rules:
- Use body text that remains comfortable at the expected viewing distance and device size.
- Keep long-form line length readable; do not stretch paragraphs across very wide screens.
- Use line height that supports the font size and language.
- Avoid relying on very light weights or tiny text for hierarchy.
- Use tabular numerals when columns of numbers need to align.
- Align mixed-size text and inline controls by their visual baseline when that makes a row easier to scan; do not center-align everything by habit.
- Set line height in proportion to the type role and font metrics. Larger display text often needs tighter leading than body copy; dense labels and long-form text need different treatment.
- Style links according to context. Use a clear affordance, but do not make every link compete with primary actions through the same bright accent treatment.
- Preserve text resizing and browser zoom; do not lock users into fixed text dimensions.
- Test translated strings, long headings and user-generated content for wrapping and overflow.

## 5. Design colour semantically

Define colours by purpose, not by the component that happens to use them. Typical semantic roles include:

- Page and raised surfaces.
- Primary text and secondary text.
- Borders and separators.
- Primary action and its hover/focus states.
- Informational, success, warning and danger states.
- Focus indicators and selection.
- Disabled controls, where disabled state is appropriate.

Use a small palette with enough tonal range for hierarchy and states. A brand colour is not automatically suitable for every background or text combination.

Rules:
- Check text and non-text contrast against the actual background in every supported theme.
- Never communicate success, danger, selection or chart series by colour alone.
- Pair status colours with text, icons or patterns where useful.
- On coloured surfaces, choose text colours from that surface's tested palette. Do not assume neutral grey or reduced opacity will remain legible or look intentionally secondary.
- Ensure focus indicators remain visible and distinct from hover styling.
- Check disabled controls carefully; disabled styling must not make important explanatory text unreadable.
- Test light, dark and high-contrast contexts when supported.
- Avoid hard-coded colour values scattered across components; centralize shared tokens.

Do not select or alter a brand palette without an owner-approved requirement. When contrast fails, adjust the relevant foreground/background pair rather than assuming the brand colour must remain unchanged.

## 6. Use surfaces, borders and depth with restraint

Use grouping and contrast before decoration. A page background, raised surface, divider or shadow should communicate a real relationship.

Choose the simplest treatment that makes the structure clear:
- Use whitespace and alignment to group related content.
- Use a subtle surface difference when a region needs separation from its surroundings.
- Use a border when an edge, boundary or control outline needs to be explicit.
- Use a shadow when elevation or overlay hierarchy matters, such as a menu or dialog.
- Reserve strong elevation for a small number of important floating layers.

Avoid:
- Wrapping every paragraph or group in a card.
- Stacking multiple borders, shadows and backgrounds on the same element.
- Using shadows as a substitute for clear layout.
- Applying elevation to elements that do not float or overlap.
- Removing every border when boundaries are needed for usability.
- Before adding a border, check whether spacing, alignment, a surface change or a subtle shadow communicates the relationship more clearly.

Check surfaces in both light and dark themes. A shadow that works on a light page may disappear or become muddy on a dark one.

## 7. Choose components from behavior

Select a component because it matches the user's task and interaction contract, not because it is fashionable or available in a library.

Before using or building a component, define:
- Its purpose and expected outcome.
- Its content and data requirements.
- Its states: default, hover, focus, active, selected, disabled, loading, empty and error as applicable.
- Keyboard, pointer, touch and assistive-technology behavior.
- Responsive behavior and overflow handling.
- Validation, permissions and failure behavior.
- Whether a native platform element already solves the need.

Prefer semantic native elements when they meet the requirement. Adopt a component library only after checking maintenance, compatibility, accessibility, license, bundle/runtime cost and dependency footprint. Do not add a large dependency for a small interaction.

A component is not complete merely because its default appearance is polished. Its states and behavior are part of its design.

## 8. Design empty, loading, error and success states

Treat non-default states as first-class screens. They are often the first experience a new user sees.

### Empty states
Explain why the area is empty and what the user can do next. Provide one clear, relevant action when an action exists. Do not show filters, tabs or controls that cannot help until data exists. Distinguish a genuinely empty account from an empty search result or a permission-limited view.

### Loading states
Use feedback appropriate to the expected wait. Avoid indefinite spinners when progress or a useful skeleton is possible. Prevent layout shifts where practical, and do not announce decorative loading changes repeatedly to assistive technology.

### Error states
Explain what failed in user-understandable language, whether the user's work was preserved, and what recovery is possible. Provide retry only when retry is safe. Do not expose secrets, stack traces or internal implementation details.

### Success states
Confirm the result and make the next useful step clear. Do not use success styling for an operation that is merely queued or still processing.

For every state, verify permissions, offline/slow-network behavior and retry or recovery paths where they apply.

## 9. Treat imagery and content as interface elements

Use images only when they add information, recognition or meaningful atmosphere. Do not add decorative imagery to fill empty space.

Rules:
- Preserve the subject's aspect ratio unless a deliberate crop is justified.
- Define crop behavior and focal point for responsive layouts.
- Provide useful alternative text for informative images; use empty alternative text for purely decorative images.
- Avoid embedding essential text in images.
- Check licensing, provenance, privacy and user consent before using supplied or sourced imagery.
- Provide a useful fallback for missing, blocked or slow-loading media.
- Test realistic content, including unusually long text, missing values, large numbers and user-generated content.

Content is part of layout. Do not finalize visual decisions using placeholder copy alone.

## 10. Make responsive behavior intentional

Responsive design is not simply shrinking a desktop layout.

Identify the supported viewport range and test meaningful content widths, not only named device presets. At each width, decide:
- What remains visible?
- What changes order or grouping?
- What can become a disclosure?
- Which columns can collapse or scroll?
- How do navigation and primary actions remain discoverable?
- What happens with zoom, large text, long translations and touch input?

Do not hide essential information or functionality merely to make a layout fit. Prefer content-driven breakpoints and robust wrapping over device-specific assumptions.

### Make responsive verification repeatable

For a substantial interface change, build a small coverage matrix before declaring the UI verified:

| Coverage dimension | Record |
|---|---|
| Route or page template | Each affected route; identify dynamic templates and representative content. |
| Viewport | Actual project breakpoints and meaningful content widths, including the width just below and at each relevant breakpoint. |
| State | Relevant default, selected, empty, loading, error, disabled, expanded and long-content states. |
| Input mode | Keyboard/focus first, then pointer and touch where relevant; include zoom and reduced motion. |
| Evidence | Browser and viewport used; whether the claim was measured, inspected in source, documented or seen in a screenshot; issue found; and whether it was fixed or left for a design decision. |

Use the project's own breakpoints and realistic fixtures. Label each material observation as measured, inspected in source, documented or seen in a screenshot. A source-level width or CSS rule tells you what to inspect; it is not proof that the rendered interface failed. A visual finding needs a browser observation at a named width. If a browser, route, authenticated state or fixture is unavailable, mark that coverage **Not verified** and state why; do not imply that uninspected routes passed. Avoid installing a new browser tool just for the audit without approval. Fix bounded constraint failures within the agreed scope; a new layout, navigation pattern or redesign is a product decision that needs owner approval.

## 11. Use motion only when it helps

Motion should communicate a state change, spatial relationship or feedback. It must not delay or block the task.

- Prefer short, interruptible transitions for toggles and repeated interactions.
- For very frequent actions, such as command-palette toggles or common toolbar controls, prefer an immediate state change unless motion materially improves spatial understanding.
- Reuse the project's existing easing and duration tokens. Do not invent precise timing values without a design rationale and a way to verify the result.
- Animate opacity and modest movement before complex layout changes.
- Avoid gratuitous parallax, bouncing, looping decoration or movement on every element.
- Respect reduced-motion preferences and keep functionality available without animation.
- Preserve focus, keyboard operation and predictable navigation when overlays open or close.
- Do not use motion as the only indication of state.

See the [Interface Design and Data Visualization Guide](INTERFACE-DESIGN-AND-DATA-VISUALIZATION.md) for detailed interaction and accessibility patterns.

## 12. Design and build in thin, useful slices

For a new product or a substantial feature, do not begin by designing the complete application shell. Start with one representative user task and the smallest useful end-to-end feature. Let the real feature reveal which navigation, shared layout and reusable components are actually needed.

Use progressive fidelity:

1. **Structure first:** arrange real content, controls and the task sequence with the simplest practical layout. A sketch or low-fidelity wireframe can help when the structure is uncertain, but it is optional.
2. **Prove the task:** implement a small, usable path with real behavior before polishing every visual detail. Do not design controls or states that the agreed scope cannot support.
3. **Refine deliberately:** once the structure works, apply the product's typography, colour, spacing, surfaces, imagery and motion systems. Grayscale exploration can help isolate hierarchy, but it is a technique—not a required phase.
4. **Learn from the running product:** inspect realistic content and edge states in the actual interface. Adjust the design when implementation exposes constraints that were hard to predict in the abstract.
5. **Repeat:** complete and verify one coherent slice before moving to the next feature. Revisit the shared shell when multiple real features provide evidence that it needs to change.

Do not over-design future features, build speculative navigation, or block a shippable core task on optional polish. A mockup is a decision aid, not a deliverable by default; keep it disposable once the working interface answers the design question.

### Constrain low-level choices without freezing the design

Reuse the project's existing tokens and component variants. When repeated decisions create inconsistency or slow the work, define a small set of options for the relevant property—such as type roles, spacing, colour tones, radii, borders or elevation. Compare a few meaningfully different options against the actual content, choose the one that best serves the task, and record the decision in the existing system.

Do not introduce a token for every isolated value, copy a sample scale as a universal standard, or add a design-system layer to a one-off screen. A system should reduce repeated decisions while preserving room for product-specific exceptions.

### Refine hierarchy by removing noise

When a screen feels crowded, first identify what can be de-emphasized or removed. Reduce the contrast, weight or prominence of secondary information before enlarging every heading or adding more accent colour. Keep important values legible and accessible; muted does not mean low-contrast or disabled-looking.

Use visible labels when they improve comprehension, especially for unfamiliar controls, but do not repeat information that is already obvious from context. Keep semantic document structure correct independently of visual styling: heading levels and accessible names must reflect meaning, not the desired font size.

## 12A. Refine hierarchy, content and responsive layout

### Balance emphasis across an entire screen

Do not assume that semantic importance automatically determines visual prominence. A destructive action may be high consequence but still secondary to the user's current task; make it discoverable without letting it dominate unrelated work. If confirmation is required, make the final destructive choice clear at the point where the user commits.

Use size, weight, contrast, position and grouping together. A heavier icon or filled control can overpower adjacent text; reduce its contrast or visual weight when it is not the focal point. Conversely, a slightly stronger weight can make a subtle boundary or label legible without resorting to harsh contrast. Check the combined composition, not each token in isolation.

### Present data with meaningful hierarchy

Do not default to repeating identical label-and-value pairs. Where the value and context are unambiguous, present the value directly or combine the qualifier with it. Keep labels when they disambiguate similar values, support scanning, satisfy accessibility, or match the user's known lookup strategy. In technical and comparison views, labels may be the primary scan target; do not hide them merely to make a screen look minimal.

Use the same judgement for links: links embedded in prose need an unmistakable affordance, while dense application interfaces may use quieter link treatments when context and interaction conventions remain clear. Never make a link indistinguishable from ordinary text.

### Size content for its purpose

Use the width the content needs, not all available space by default. Keep reading columns comfortable, forms focused, tables wide enough for meaningful comparison, and operational workspaces dense when simultaneous visibility is important. A page can combine a constrained reading column with wider media or data regions.

Prefer intrinsic sizing, content-aware fixed or maximum widths, and flexible remaining space over blindly assigning every region a percentage. A sidebar, control or dialog often needs a stable usable width while the main region absorbs available space. Let components shrink only when necessary, and define sensible minimums, maximums and overflow behavior.

Do not scale every dimension proportionally across breakpoints. Re-evaluate type, spacing, control size and component relationships at each meaningful width. Large display elements often need to contract more aggressively than already-small interface text. Preserve readable text, usable targets and complete information rather than forcing a desktop composition onto a phone.

### Make spacing communicate grouping

When spacing alone expresses relationships, keep the gap inside a group visibly smaller than the gap between groups. Apply this to form labels and controls, list items, headings and paragraphs, and horizontally arranged metadata. If users could associate a label with the wrong field or a heading with the wrong section, correct the grouping before adding decorative separators.

## 12B. Build colour and depth as coherent systems

### Design a useful palette

A product palette needs more than a brand colour. Identify the neutral surface and text range, primary/action colours, and semantic or data-category colours the product actually needs. Provide enough tonal variation for foregrounds, backgrounds, borders, focus and states, but do not create shades that have no real use.

Choose and review shades in context. Perceived brightness and saturation vary by hue, so mathematically adjusting lightness or opacity does not guarantee a balanced or accessible result. Coloured surfaces need foreground colours selected and tested for those surfaces; avoid fading text with opacity when it makes content look disabled or washed out.

Centralize recurring values in the existing token system. Prefer explicit, reviewed semantic tokens over generating arbitrary shades at each call site. Keep status, chart and selection meaning available through labels, symbols, patterns or shape as well as colour.

### Use depth only to explain relationships

Treat elevation as a small, consistent hierarchy for elements that genuinely float above other content—such as menus, popovers, dialogs and drag interactions. Use shadows, borders, surface contrast and overlap to communicate that hierarchy; do not add shadows to every container.

If shadows are used, keep their direction and intensity consistent with one implied light source and the product's elevation levels. A tighter shadow can indicate a small lift; a broader, softer shadow can indicate a higher floating layer. Interaction may adjust elevation when it clarifies pressing, dragging or opening, but motion and shadow must not be the only state cue.

Flat interfaces can still communicate depth through tonal surface changes and deliberate layering. Overlap is useful only when the foreground/background relationship remains clear, content is not obscured, and responsive layouts have a safe fallback. Check light and dark themes independently.

## 12C. Treat imagery and finishing details as functional design

### Use images at their intended role and size

Use real, appropriately licensed imagery when photography materially helps the task or product identity. Do not rely on placeholder imagery as proof of a finished visual design. Choose a crop and aspect ratio that fit the content, and provide a useful fallback and alternative text when the image conveys information.

Keep text readable over images at every crop and responsive size. If contrast varies across the image, change the composition, crop, overlay or text placement, or use a stable surface behind the text. Do not assume one text colour will remain legible over arbitrary imagery.

Treat user-provided images as untrusted and unpredictable content: constrain their display area, preserve a sensible aspect ratio or intentional crop, prevent background bleed where needed, and avoid letting one unusual image distort the surrounding layout. Never enlarge a small raster image or icon beyond a quality-appropriate size; do not shrink detailed screenshots until their text becomes unreadable. Create simplified or purpose-sized assets when a small display cannot preserve the original detail.

### Polish existing patterns before adding decoration

Improve native controls and familiar patterns in ways that reinforce the product's existing direction: clear selected states, purposeful icons, concise status treatments, considered focus styles and useful empty-state illustrations can add clarity without adding new interface concepts.

Accent borders, background treatments, patterns, gradients and illustrations are optional expressive tools—not default requirements. Use them sparingly to reinforce grouping, hierarchy or identity. Keep decorative contrast subordinate to content, and remove decoration that does not improve comprehension or recognition.

Do not redesign a familiar component solely to make it unusual. Explore alternatives only when the current pattern fails the task, and preserve expected keyboard, pointer, touch and assistive-technology behavior.

## 12D. Refine typography, colour and familiar patterns

### Tune typography for the actual reading task

Use a small, intentional type scale, but choose the steps for the product rather than applying a mathematical ratio automatically. Interface text often needs useful intermediate sizes; long-form editorial content may benefit from a different scale. Avoid letting nested relative sizing create accidental sizes outside the intended roles.

Choose typefaces for legibility at their actual display sizes, language coverage, available weights, rendering, performance and licensing. A system font is often the most robust choice. Do not choose a display face for dense small text merely because it looks distinctive.

Set line length and line height together. Long lines generally need more leading to help readers find the next line; short lines can tolerate less. Small text often needs more generous leading than large display text. Check the actual font metrics and translated content rather than applying one ratio to every role.

Align text for reading, not decoration. Follow the language's writing direction. Long-form copy is normally easier to read when aligned to the start edge; centered text is best reserved for short headings or compact independent messages. Align numeric columns consistently—often to the end edge or decimal position—so values can be compared. When mixed type sizes share a row, use baseline alignment when it improves scanning.

Trust the typeface's built-in letter spacing by default. Adjust it only with a visible reason: a modest tightening may suit a large headline in a face designed for body text, while uppercase labels may need more spacing to remain distinguishable. Do not apply tracking changes indiscriminately, especially to small body text or scripts whose shaping and spacing behavior differs.

### Tune colour by perception, not formulas alone

A useful palette usually needs coordinated neutral, primary and semantic/accent roles—not merely a single brand colour or a handful of unrelated swatches. Add only the shades required for actual text, surfaces, borders, actions, focus and states. Choose the lightest and darkest endpoints for their real use cases, then fill intermediate steps by comparing them in context.

Colour spaces such as HSL can help describe and adjust hue, saturation and lightness, but equal numeric changes do not look equally bright across hues. A lightness adjustment can wash out a colour; perceived brightness varies by hue, and neutrals can carry a subtle warm or cool bias. Inspect the resulting palette visually in the interface, including adjacent shades and both supported themes. Do not turn any particular hue rotation, saturation curve or shade count into a universal formula.

When a coloured background makes text difficult to distinguish, consider changing the foreground/background relationship rather than making every element more saturated or more prominent. A light tinted surface with a darker foreground can preserve the colour cue without making the whole panel visually dominant. Validate the actual contrast and hierarchy for each pair.

### Reduce borders and improve familiar controls

Before drawing a border around every region, test whether spacing, alignment or adjacent surface tones already make the grouping clear. Keep borders where they define an input, table boundary, focus target or other necessary edge. Remove redundant borders when a second surface or shadow already provides the same separation. Do not remove boundaries that users need to distinguish controls or interpret dense data.

Improve familiar defaults where the task benefits: give selected controls a clear product-consistent state, make links recognizable in their context, and use icons only when they clarify the content or action. A specific, meaningful icon can improve scanning; arbitrary icons added to every list item create noise. Keep visible labels and accessible names even when a custom checkbox, radio group or selectable card changes the visual treatment.

Treat accent borders, tinted sections, subtle patterns, gradients and small illustrations as optional ways to reinforce a real hierarchy or product identity. Keep their contrast subordinate to content and check readability over the finished background. An empty state may use an illustration when it helps explain the feature or encourage the first useful action, but useful copy and a clear next step matter more than decoration.

Do not assume a familiar component must have only one visual arrangement. A menu can group related choices, a table can combine related content, and a choice group can use selectable cards when that makes the options easier to compare. Change the pattern only when it improves comprehension or task completion; retain expected keyboard, focus, touch and assistive-technology behavior.


### Make scales useful rather than mechanically uniform

A spacing and sizing scale should make choices meaningfully different. Small dimensions need finer steps because a few pixels can change the feel of an icon, border or control; larger layout dimensions can use progressively wider steps. Do not assume a linear scale or a universal four-pixel rule is automatically useful. Compare adjacent choices in the real component, then keep only values that serve recurring needs. Apply the same principle to type, radii, border widths and elevation: constrain repeated decisions without forcing unrelated properties into one formula.

### Give shadows a consistent physical explanation

When an elevated surface needs a more convincing shadow, consider both the tight contact shadow near the surface and the broader, softer ambient shadow around it. Keep both consistent with the same implied light source and elevation model. A single restrained shadow is often enough; use a two-part treatment only when it improves separation or communicates a meaningful layer. Avoid accumulating shadow recipes that make every component appear to float.

### Select imagery for its actual composition

Choose photographs for subject clarity, useful context, appropriate lighting and a focal point that survives the intended crop—not simply because the image is attractive in isolation. Check the image at its final rendered size and against the actual surrounding surface. Avoid using a detailed full-page screenshot as a tiny thumbnail; crop to the meaningful region or create a simplified representation. For decorative background treatments, prefer low-contrast shapes or patterns that support the composition without competing with text or controls.

### Learn from strong interfaces without copying them

When a design feels unusually clear or polished, identify the specific decision that produced the effect—such as a surprising alignment, a compact action placement, a distinctive hierarchy or a restrained state treatment. Record the principle and test whether it fits the current product. Reconstructing a small reference pattern can be a useful learning exercise, but do not copy a complete interface, brand identity or proprietary assets. Respect licensing and the product's established direction.

## 13. Use a practical design workflow

For a screen or user journey, follow this sequence:

1. **Understand:** inspect requirements, existing screens, components, tokens, platform conventions and user constraints.
2. **Describe:** write the user task, primary action, supporting information and key states; define an experience direction when the scope warrants it.
3. **Structure:** organize real content and the interaction flow before choosing decorative treatments or polishing components.
4. **Systematize:** reuse existing tokens and components; define missing roles only when needed.
5. **Prioritize:** establish hierarchy through grouping, spacing, typography and contrast.
6. **Complete states:** design empty, loading, error, success, disabled and permission states that apply.
7. **Adapt:** test narrow and wide content, touch, keyboard, zoom and localization.
8. **Verify:** run the implementation and inspect the actual interface with realistic content; check functional behavior and accessibility separately.
9. **Critique:** compare the result with the task, direction and acceptance criteria; fix the highest-impact usability or hierarchy issue, then review again.
10. **Reconcile:** remove one-off styling, duplicate tokens and unused components introduced during the task.

### Run a useful visual critique

Do not review a screen with the vague question "Does it look good?" Review it against the intended task:

1. Open the actual route or flow with realistic content and the state being changed.
2. Identify the first thing a user notices. Is it the correct information or action?
3. Scan the page at normal speed. Can the user understand grouping, sequence, status and next action without reading every detail?
4. Check whether decoration, repeated containers, competing actions or excessive metadata obscure the task.
5. Test a narrow content width and a wider layout, plus the relevant empty, loading, error and populated states.
6. Check keyboard focus and operation, text resizing/zoom, contrast and reduced motion where applicable.
7. Record each material finding as an observed issue, a source-level concern, an assumption or an unverified area. Fix the highest-impact issue first and repeat the same review.

A screenshot can document a particular route, viewport and state; it cannot prove unshown states or accessibility. A code inspection can identify likely problems; it cannot substitute for observing rendered behavior. If the application cannot be run or a required state cannot be reached, report that coverage as not verified.

For a small change, use this as a short checklist. Do not create design paperwork, mockups or screenshot automation disproportionate to the risk.

### Three compact design examples

These examples show how to reason about common product surfaces. They are decision patterns, not layouts to copy.

| Surface | Weak default | Stronger direction | Why it works |
|---|---|---|---|
| **Data-dense operations** | A grid of equal-weight metric cards above a wide table, with status communicated only by colour. | Put the operational question and urgent exceptions first; group records by the user's workflow; keep exact values in a readable table; place actions beside the records they affect; pair status colour with text or an icon. | Users can scan what needs attention, inspect the underlying facts and act without navigating between unrelated panels. |
| **Form or workflow** | One long form with generic labels, unexplained required fields and a single error banner at the top. | Order fields by the decisions users must make; group related inputs; explain prerequisites before they block progress; show specific validation beside the affected field; preserve valid input after recoverable errors; make progress and the next action clear. | The interface reduces uncertainty and makes correction and recovery part of the normal path. |
| **Reading or reference** | Repeated cards around every paragraph, narrow content, oversized sticky controls and unrelated calls to action. | Give the document a clear heading structure and readable line length; provide a table of contents for long material; keep copyable commands close to their explanation; preserve source/context; make reading preferences optional. | The content remains the main experience while navigation and tools support rather than interrupt comprehension. |

For each example, adapt information density, language, controls and visual treatment to the actual users, content, device and existing design system. A stronger direction is not automatically a requirement to add a table, workflow stepper or reading control; use the simplest pattern that solves the real problem.

## 14. Visual and interaction quality checklist

Use the applicable items during review. Mark items not applicable with a reason rather than silently skipping them.

### Purpose and hierarchy
- [ ] The screen supports a clearly stated user task.
- [ ] The primary action and important information are easy to identify.
- [ ] Headings, labels and grouping communicate a coherent reading order.
- [ ] Secondary details do not compete with primary content.

### Consistency and layout
- [ ] Existing design tokens and components are reused where appropriate.
- [ ] Spacing and sizing follow a deliberate, documented scale.
- [ ] Typography uses consistent roles and readable line lengths.
- [ ] Content width, alignment and page gutters work across screen sizes.
- [ ] Realistic and long content does not break the layout.

### Visual treatment
- [ ] Colour roles are semantic and contrast has been checked.
- [ ] Borders, surfaces and shadows clarify structure rather than decorate it.
- [ ] Images have appropriate crops, fallbacks and text alternatives.
- [ ] Status and chart meaning do not rely on colour alone.

### Behavior and accessibility
- [ ] Every control has a clear label, purpose and observable outcome.
- [ ] Keyboard focus is visible and interaction order is logical.
- [ ] Touch targets and pointer interactions are usable.
- [ ] Empty, loading, error, success and disabled states are handled.
- [ ] Zoom, text resizing and assistive technology remain usable.
- [ ] Reduced-motion preferences are respected.
- [ ] Validation, permission and failure paths are understandable.

### Verification
- [ ] Functional tests cover the primary task and relevant edge states.
- [ ] Accessibility checks include automated and manual review where possible.
- [ ] Visual review uses realistic content at narrow and wide widths.
- [ ] Screenshots or other evidence are captured for material UI changes when the project supports it.
- [ ] The final diff contains no accidental one-off styles, duplicate tokens or unrelated redesign.

## 15. Agent handoff checklist

When an AI agent completes interface work, its report should state:

- The user task and screens or components changed.
- Existing tokens/components reused and any new design decisions.
- States and viewport sizes reviewed.
- Accessibility and interaction checks actually performed.
- Tests, builds and visual checks actually run, with results.
- Known limitations, assumptions and deferred states.

Never claim a visual or accessibility audit was completed when only source code was inspected. Distinguish code-level checks from browser-based and assistive-technology verification.

## 16. Relationship to other ForgeKit guidance

- [Interface Design and Data Visualization](INTERFACE-DESIGN-AND-DATA-VISUALIZATION.md) — information architecture, component selection, motion, charts and interaction accessibility.
- [AI Agent Guide](AI-AGENT-GUIDE.md) — how agents inspect, plan, implement and report work.
- [Quality Gates](QUALITY-GATES.md) — project-wide verification and release criteria.
- [Make No Mistakes Standard](MAKE-NO-MISTAKES.md) — evidence, safe changes and honest completion reporting.

This guide is original ForgeKit guidance informed by general interface-design principles. It does not reproduce a third-party book or require any specific design product, framework or library.


## 17. Diagram visual language

Treat diagrams as designed communication, not as an exception to the interface system. Reuse the product's typography, spacing rhythm, semantic colours and contrast rules, while allowing the diagram's structure to be determined by its subject.

For diagrams and technical illustrations:

- Establish a clear reading order and a single focal point.
- Use one restrained accent for the critical path, selected state or key risk; keep supporting elements neutral.
- Prefer alignment, grouping, whitespace and line weight over decorative cards, gradients or repeated badges.
- Give identical concepts identical visual treatment throughout a diagram set.
- Use colour tokens with sufficient contrast, and pair colour with text or shape.
- Keep diagram labels in the same typographic family and tone as the surrounding product.
- Do not force every diagram into the same template: architecture, sequence, state, data flow, dependency and timeline diagrams communicate different relationships.
- Keep diagrams legible at the smallest supported content width; provide scrolling and a text equivalent when a dense diagram cannot reflow.
- Default to static diagrams. Any animation must explain a meaningful transition, respect reduced motion and leave all information available without movement.

Review the rendered artifact at its actual display size. A diagram that looks polished when zoomed in may be unusable in an article, on a phone or when exported.

See [the diagram selection and accessibility guidance](INTERFACE-DESIGN-AND-DATA-VISUALIZATION.md#9-design-diagrams-as-explanations) for diagram forms, editorial rules and a review checklist.

