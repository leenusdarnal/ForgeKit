# Project Design Specification

> Status: Draft
> Owner: [Owner or team]
> Last reviewed: [YYYY-MM-DD]
> Scope: [Product, application, surface or feature]

This document describes the approved design decisions for this project's interface. It is optional and should stay proportionate to the product. Replace the prompts, remove irrelevant sections and mark unknowns; do not leave generic guidance pretending to be a decision.

## 1. Product and experience

- **Users and context:** [Who uses this, where and with what constraints?]
- **Primary tasks:** [What must users accomplish?]
- **Dominant surface intent:** [Persuade / operate / read / experience]
- **Experience direction:** [A concise description of the intended feel]
- **Observable principles:** [Two or three rules that guide actual design choices]
- **Anti-goals:** [Patterns or outcomes to avoid]

## 2. Existing authority and references

- **Existing brand/platform/product guidance:** [Links or "none known"]
- **Existing components and tokens to preserve:** [Locations or "not yet inspected"]
- **Reference:** [Source and exact URL]
  - Observed: [What is directly visible or documented?]
  - Inferred: [What is a reasoned interpretation?]
  - Unknown: [What cannot be established?]
  - Adopt: [Transferable principle and why; do not copy brand assets]
- **Precedence/conflicts:** [Relevant project decisions or unresolved conflict]

## 3. Design foundations and tokens

Document only token families that have actual consumers. State the naming convention and canonical source.

- **Canonical token source:** [File or "not established"]
- **Naming convention:** [For example, dot-separated semantic names]
- **Units:** [Explicit units for dimensions and durations]

| Layer | Token | Value or reference | Type / role | Consumers | Status |
|---|---|---|---|---|---|
| Primitive | [name] | [value] | [type] | [consumers] | [approved/proposed/unknown] |
| Semantic | [name] | [primitive reference] | [purpose] | [consumers] | [status] |
| Component (optional) | [name] | [semantic reference] | [specific component decision] | [consumers] | [status] |

Rules and exceptions:
- [Token reuse, constraints, deprecated values or intentional exceptions]

## 4. Themes (remove if not applicable)

- **Supported themes:** [Light / dark / system / other]
- **Default:** [Theme]
- **Selection behavior:** [System preference, user override and fallback]
- **Semantic mappings:** [Describe how semantic roles map in each theme]
- **Known exceptions:** [Charts, images, overlays or controls]

## 5. Layout and responsive behavior

| Context | Content constraints | Layout behavior | Navigation / interaction changes |
|---|---|---|---|
| Narrow | [Available width and content pressure] | [What stacks, hides, wraps or scrolls?] | [What changes?] |
| Typical | [Expected working width] | [Primary composition] | [What changes?] |
| Wide | [Maximum content width and density] | [What expands or remains constrained?] | [What changes?] |

- **Breakpoints:** [Only if implementation needs named thresholds; explain their content-based rationale]
- **Overflow strategy:** [Tables, long labels, code, media and navigation]
- **Zoom/text resizing:** [Expected behavior]
- **Input/orientation constraints:** [Touch, keyboard, pointer, portrait/landscape]

## 6. Typography and content

| Role | Typeface / fallback | Size | Weight | Line height | Notes |
|---|---|---|---|---|---|
| Page title | [value] | [value] | [value] | [value] | [usage] |
| Section heading | [value] | [value] | [value] | [value] | [usage] |
| Body | [value] | [value] | [value] | [value] | [usage] |
| Supporting / metadata | [value] | [value] | [value] | [value] | [usage] |
| Code (if needed) | [value] | [value] | [value] | [value] | [usage] |

- **Language coverage and fallback:** [Languages, font fallback and licensing]
- **Long-content behavior:** [Wrapping, truncation, localization and user-generated content]

## 7. Components and interaction contracts

Specify only shared, task-critical or non-trivial components.

### [Component name]

- **Purpose:** [User task]
- **Anatomy:** [Meaningful parts and hierarchy]
- **Variants:** [Name, appearance/behavior and when to use]
- **Applicable states:** [Default, hover, focus-visible, pressed, selected, disabled, loading, error, success, expanded/collapsed — select only those that apply]
- **Behavior:** [Activation, dismissal, validation, loading and recovery]
- **Responsive behavior:** [Changes across contexts]
- **Accessibility:** [Name, role, keyboard, focus, status announcement and target considerations]
- **Implementation source:** [Existing component/token/file]
- **Exceptions:** [Rationale]

## 8. Accessibility and input

- **Keyboard path:** [Expected sequence and shortcuts, if any]
- **Focus behavior:** [Visible focus, focus order and management]
- **Names and descriptions:** [How controls and status are announced]
- **Contrast:** [How text and non-text contrast are verified]
- **Touch and pointer:** [Target size, hover alternatives and gesture alternatives]
- **Motion preferences:** [Reduced-motion behavior]
- **Zoom and text resizing:** [Supported behavior]
- **Known gaps:** [Explicitly list unverified items]

## 9. Motion (remove if not applicable)

| Interaction | Purpose / trigger | Duration and easing source | Reduced-motion behavior |
|---|---|---|---|
| [Transition] | [Why and when] | [Token or measured value] | [Alternative] |

Do not invent timings from screenshots or add motion solely for decoration.

## 10. Imagery and icons (remove if not applicable)

- **Visual approach:** [Photography / illustration / icon family / none]
- **Asset sources and licenses:** [Source, license and attribution]
- **Aspect ratio and crop:** [Rules and focal points]
- **Alternative text:** [Meaningful vs decorative treatment]
- **Fallback and loading:** [Missing, slow or failed assets]

## 11. Implementation boundaries

- **Existing implementation locations:** [Components, styles, tokens and routes]
- **Reuse before adding:** [Existing components or primitives]
- **Framework/library constraints:** [Project-approved constraints; do not infer]
- **Performance constraints:** [Relevant asset, font and rendering limits]
- **Do not change without approval:** [Brand, shared tokens, platform behavior or other boundaries]

## 12. Open questions, decisions and exceptions

| Item | Type (unknown / assumption / proposal / decision) | Owner | Resolution or next check |
|---|---|---|---|
| [Question or exception] | [type] | [owner] | [next step] |

## 13. Verification evidence

| Requirement / component | Viewport and state | Check | Result / evidence | Limitation |
|---|---|---|---|---|
| [Requirement] | [context] | [visual / keyboard / contrast / responsive / reduced motion] | [result] | [not checked / issue] |

A specification does not prove conformance. Record actual inspection and tests; never claim visual or accessibility verification that was not performed.
