# Project Design Specification Standard

**Purpose:** Define a small, project-owned contract for how an interface should look, behave and adapt. This standard explains when to create a `DESIGN.md`, what belongs in it, and how agents should use it.

This document is a ForgeKit method, not a preset visual style. It complements the [Design Playbook](DESIGN-SYSTEM-GUIDE.md), which explains design decisions, and the [Interface Design Guide](INTERFACE-DESIGN-AND-DATA-VISUALIZATION.md), which covers information architecture and interaction patterns.

## 1. When to use a DESIGN.md

Create a project-owned `DESIGN.md` when one or more of these conditions apply:

- Multiple screens or contributors need a consistent visual language.
- The project has established brand, platform or product patterns that must be preserved.
- Agents repeatedly need to infer the same tokens, component variants or interaction rules.
- A substantial redesign or new interface needs an agreed design contract.
- A design system already exists and needs a concise, agent-readable entry point.

Skip it for a one-off text change, a small isolated component, a backend-only task, or a project whose existing design-system documentation already serves the same purpose. Do not create a second source of truth merely to satisfy a filename convention.

A `DESIGN.md` is optional. Its scope should be proportional to the interface and the decisions that need to remain consistent.

## 2. Authority and precedence

A design specification describes interface decisions; it does not replace operational instructions, product requirements or accessibility obligations.

When sources disagree, use this order and surface unresolved conflicts:

1. Applicable law, safety, accessibility and platform requirements.
2. Explicitly approved product requirements and owner decisions.
3. Existing project-owned design-system decisions and documented architecture constraints.
4. The current project `DESIGN.md`, within its stated scope and approval status.
5. ForgeKit's general design guidance.
6. External examples and agent recommendations.

This is not permission to silently override a source. If two approved project sources conflict, identify the exact conflict, explain its impact and ask the owner to resolve it. Record the decision and update the affected source.

Operational files such as `AGENTS.md` explain how work is performed. `DESIGN.md` explains the intended interface. Link between them; do not duplicate their full contents.

## 3. Recommended document structure

Use the following sections as a menu, not a mandatory checklist. Include only sections that materially guide implementation. Mark unknowns explicitly.

| Section | Include when | Minimum useful content |
|---|---|---|
| Status and ownership | Always | Draft/approved, owner, date or revision |
| Product and experience | Interface is meaningful | Users, primary tasks, personality and observable principles |
| Existing authority | Existing patterns must be preserved | Brand, platform, product and component sources |
| Foundations and tokens | Repeated visual decisions exist | Token names, values, roles, units and consumers |
| Themes | More than one theme is supported | Semantic mappings and theme-specific exceptions |
| Layout and responsive behavior | Layout changes by context | Content constraints and transformations |
| Typography and content | Text hierarchy matters | Roles, metrics, language and overflow behavior |
| Components and states | Components are reused or complex | Purpose, variants, anatomy, states and behavior |
| Accessibility | Always consider; document specifics | Names, keyboard, focus, contrast and announcements |
| Motion | Meaningful motion exists | Trigger, purpose, timing source and reduced-motion behavior |
| Imagery and icons | Visual assets are used | Style, source, licensing, crop, fallback and semantics |
| Anti-goals and exceptions | Always useful for substantial work | Patterns to avoid and approved deviations |
| Implementation notes | Needed to preserve constraints | Existing implementation locations and boundaries |
| Open questions and provenance | Evidence is incomplete or externally informed | Unknowns, source/revision/date and observed vs inferred |

Do not fill sections with generic prose. A short, precise specification is better than a long inventory no agent can apply.

## 4. Token architecture

Use three layers only when they solve a real reuse or theme problem:

### 4.1 Primitive tokens

Primitive tokens name raw values without assigning interface meaning. Examples:

- `color.blue.600`
- `space.4`
- `radius.medium`
- `font.family.sans`
- `shadow.raised`

Primitives may be useful for palette, type, spacing, sizing, radius, border width, opacity, motion and elevation values. Define only the families the product uses.

### 4.2 Semantic tokens

Semantic tokens describe purpose in the interface, independent of a particular component. Examples:

- `color.text.primary`
- `color.surface.canvas`
- `color.surface.raised`
- `color.border.subtle`
- `color.action.primary`
- `color.focus.ring`
- `color.status.danger`

Semantic tokens map to primitives for a given theme. Components should normally consume semantic tokens rather than reaching directly for arbitrary palette values.

### 4.3 Component tokens

Component tokens are optional aliases for a component-specific decision that genuinely needs independent control, such as `button.primary.background` or `field.border.invalid`. Do not create a component token when a semantic token already expresses the correct role.

Avoid a fourth layer unless a real multi-brand or platform architecture requires it. Do not build token abstractions for hypothetical future themes.

## 5. Token definition contract

For each token, record only the fields needed to make it unambiguous:

| Field | Meaning |
|---|---|
| Name | Stable, unique token identifier |
| Value | Literal value or reference to another token |
| Type | Colour, dimension, font, shadow, duration, etc. |
| Role | What decision or relationship it represents |
| Theme | Theme mapping, if applicable |
| Consumers | Components or contexts that use it |
| Status | Approved, proposed, deprecated or unknown |
| Provenance | Existing source, measured value, owner decision or estimate |

Rules:

- Use one consistent naming convention and state it once.
- Keep units explicit for dimensions and time values.
- Prefer references over duplicated values when two tokens intentionally share a value.
- Avoid circular references and undocumented aliases.
- Do not infer exact tokens from screenshots; label estimates as estimates.
- Do not add unused tokens or speculative scales.
- Keep contrast-sensitive foreground/background pairs testable.
- Mark deprecated tokens and provide a migration path before removal.
- If tokens are encoded in CSS, JSON or another machine-readable format, document which file is canonical and how generated outputs are kept in sync.

Example (illustrative only; values are not ForgeKit defaults):

```yaml
tokens:
  primitive:
    color:
      neutral:
        0: "#ffffff"
        950: "#101216"
    space:
      2: "0.5rem"
      4: "1rem"
  semantic:
    color:
      text:
        primary: "{primitive.color.neutral.950}"
      surface:
        canvas: "{primitive.color.neutral.0}"
```

The example demonstrates relationships only. Projects must choose values from their own requirements and approved visual direction.

## 6. Themes

Document themes only when the product supports them. Map semantic roles to theme-specific values; do not mechanically invert a palette.

For each supported theme, check:

- Text and non-text contrast on actual surfaces.
- Borders, dividers, selection and focus visibility.
- Inputs, menus, dialogs, overlays and disabled states.
- Charts, status indicators and data visualization.
- Images, illustrations and assets with baked-in backgrounds.
- System preference behavior and any user override.
- Persistence behavior, if the product provides a theme preference.

State which theme is the default and how unsupported or system-selected contexts behave. Do not claim a theme is supported merely because a CSS selector exists.

## 7. Component specification contract

Specify a component when it is reused, task-critical, visually distinctive or has non-trivial behavior. Each component entry should include only applicable items:

1. **Purpose:** user task and why this component is appropriate.
2. **Anatomy:** meaningful parts and their hierarchy.
3. **Variants:** named visual or behavioral differences and when to use them.
4. **States:** applicable states, including unavailable or unknown states.
5. **Behavior:** activation, dismissal, validation, loading and recovery.
6. **Responsive behavior:** what changes with space, input mode or orientation.
7. **Accessibility:** accessible name/description, keyboard operation, focus behavior and announcements.
8. **Implementation source:** existing component, token or file to reuse.
9. **Exceptions:** intentional deviations and their rationale.

Do not require every component to implement every possible state. A static article link does not need a loading state; an asynchronous submit button may. Select states from actual behavior.

## 8. Evidence and provenance

For each external reference or reverse-engineered observation, record:

- Source name and exact URL or artifact identity.
- Revision, version or access date where available.
- What was directly observed.
- What was inferred or estimated.
- What remains unknown.
- Which transferable principle was adopted and why.

Do not copy third-party design files, brand assets, logos, proprietary fonts or complete visual systems. A collection's repository license does not automatically license every linked asset or source analysis. Prefer independently written descriptions of general patterns. Respect attribution and license terms where reuse is explicitly permitted.

## 9. Applying and maintaining the specification

Before interface work, an agent should:

1. Discover project instructions and any existing design authority.
2. Read the project `DESIGN.md` if present and applicable.
3. Inspect actual screens, components, tokens and behavior; do not assume the document is current.
4. Separate approved decisions from proposals, observations and unknowns.
5. Reuse existing tokens and components where suitable.
6. Surface contradictions before making a material visual change.
7. Update the specification when an approved reusable design decision changes.
8. Verify the rendered interface against the relevant requirements and record what could not be checked.

A specification is not proof that the implementation matches it. Verification must inspect the actual interface and relevant states.

## 10. Lightweight review checklist

- [ ] The file is needed and does not duplicate an existing source of truth.
- [ ] Status, owner and scope are clear.
- [ ] Product tasks and experience principles are observable.
- [ ] Tokens have distinct roles, explicit values/units and real consumers.
- [ ] Semantic tokens are used where they improve consistency or theme support.
- [ ] Component variants and applicable states are described.
- [ ] Responsive behavior describes actual transformations.
- [ ] Accessibility expectations are included for relevant interactions.
- [ ] Unknowns, estimates, exceptions and provenance are visible.
- [ ] The specification is readable as plain Markdown and remains framework-neutral.
- [ ] The implementation has a proportionate verification plan.

## 11. Related ForgeKit guidance

- [Design Playbook](DESIGN-SYSTEM-GUIDE.md) — how to make sound visual decisions.
- [Interface Design Guide](INTERFACE-DESIGN-AND-DATA-VISUALIZATION.md) — information architecture, interaction and visualization.
- [AI Agent Guide](AI-AGENT-GUIDE.md) — operating workflow and source discovery.
- [Project Brief](../templates/project-brief.md) — problem, outcomes, constraints and optional experience direction.
- [Project DESIGN.md template](../templates/DESIGN.md) — optional starting point.
