# Design specification

> Optional project-owned visual and interaction contract. Keep only sections relevant to this product. Replace prompts with verified decisions; label assumptions and unknowns. Do not duplicate an existing design-system source.
>
> The [Project Design Specification Standard](../docs/DESIGN-SPECIFICATION-STANDARD.md) defines what to record. The [ForgeKit Design Playbook](../docs/DESIGN-SYSTEM-GUIDE.md) explains how to make visual decisions. This template records project decisions; it does not repeat the Playbook's general design advice.

## Status and ownership

- Status: Draft / In review / Approved
- Owner:
- Last reviewed:
- Applies to: [product, surfaces, platforms or packages]
- Canonical source: [this file or existing design-system source]

## 1. Experience direction

- Primary users and tasks:
- Dominant surface intent: Persuade / Operate / Read / Experience
- Product personality:
- Observable design principles:
- Existing brand, platform or product rules to preserve:
- Reference sources and qualities to learn from (not copy):
- Anti-goals:

## 2. Evidence and open decisions

Use labels: **Observed**, **Verified**, **Inferred**, **Assumed**, **Unknown**.

| Decision or observation | Status | Evidence / source and date | Follow-up or owner |
|---|---|---|---|
| [Example: existing navigation uses a persistent sidebar] | [Observed] | [Route or source] | [None / verify] |

## 3. Design tokens

Document only tokens that are used. Link to the actual token source when one exists.

### Primitive values

| Token | Value and unit | Scope / theme | Status / source |
|---|---|---|---|
| [e.g. font family] | [value] | [global / light / dark] | [Observed / Verified / Inferred / Assumed / Unknown; source] |

### Semantic roles

| Role | Meaning | Value / source reference | Theme or scope | Notes |
|---|---|---|---|---|
| Canvas | Main page background | | [global / light / dark / other] | |
| Surface | Raised or grouped content | | | |
| Text | Primary readable content | | | |
| Text muted | Secondary content | | | |
| Border | Structural boundary | | | |
| Action | Primary interactive action | | | |
| Focus | Visible keyboard focus | | | |
| Status | Success / warning / danger / info | | | |

If the product supports multiple themes, add the mappings that exist. Do not create empty light/dark columns or invent a theme the product does not support.

### Surface and elevation relationships

Use this optional map only when distinct surface layers or overlays affect hierarchy. Reference the semantic tokens above; do not repeat their raw values. Record a flat or no-shadow treatment when that is intentional.

| Layer / role | Semantic token reference(s) | Relationship / purpose | Separation treatment | Order / elevation | Theme / evidence |
|---|---|---|---|---|---|
| [e.g. floating dialog] | [e.g. surface-overlay, border-subtle] | [What it sits above and why] | [Spacing / tonal contrast / border / shadow / overlap / none] | [Relative order or existing elevation token] | [Theme; evidence label and source] |

The [ForgeKit Design Playbook](../docs/DESIGN-SYSTEM-GUIDE.md#6-use-surfaces-borders-and-depth-with-restraint) explains how to choose grouping, borders, surfaces and shadows. This table records the product's chosen relationships, not a second set of design rules.

### Component token references

| Component / variant | Semantic roles used | Notes |
|---|---|---|
| [e.g. primary button] | [action, text, focus] | |

## 4. Typography and content

### Typography roles

Use this optional role map when exact typographic decisions need to be shared across screens or contributors. Keep the role set small; omit roles the product does not use. Record project-approved values, not a universal scale. When a typography property (family, size, weight, line height or letter spacing) is already defined by a token, reference that token instead of repeating its value. Record the raw value and its source only when no existing token defines it.

| Role | Typeface token or family; fallback / licence source | Size / weight | Line height / letter spacing | Usage / exceptions | Evidence / source |
|---|---|---|---|---|---|
| [Display / title] | [Family, fallback, licence] | [e.g. 48px / 600] | [e.g. 1.1 / -0.02em] | [Where used; wrapping] | [Observed / Verified / Inferred / Assumed / Unknown; source] |
| [Heading] | | | | | |
| [Body] | | | | | |
| [Label / UI] | | | | | |
| [Code] | | | | | |
| [Numeric] | | | | | |

The [ForgeKit Design Playbook](../docs/DESIGN-SYSTEM-GUIDE.md#4-define-typography-by-role) explains how to establish hierarchy and assess readability. This table captures the project's selected roles and values; do not copy the Playbook's general advice into this specification.

- Long-form line length and language/script considerations:
- Numeric alignment, wrapping and truncation:
- Localization or user-generated-content constraints:

## 5. Layout and responsive behavior

- Content width and page gutters:
- Layout principles and spacing references:
- Narrow layout behavior:
- Typical layout behavior:
- Wide layout behavior:
- Navigation, table, form and sidebar transformations:
- Zoom, text resizing, keyboard and touch considerations:

Use content-driven breakpoints. Add exact values only when verified and needed by implementation.

## 6. Themes

- Supported themes: [light / dark / system / high contrast / not applicable]
- Theme selection behavior:
- Semantic role mapping:
- Known theme gaps:

## 7. Components and interaction contracts

Document only shared or high-impact components. Duplicate the block as needed.

### [Component name]

- Purpose:
- Anatomy:
- Variants and when to use each:
- Semantic token references:
- Applicable states: [default, hover, focus-visible, pressed, selected, disabled, loading, error, success, expanded/collapsed]
- Keyboard and touch behavior:
- Responsive behavior:
- Accessible name, role, contrast and status announcement:
- Content constraints:
- Existing implementation to reuse:
- Unknowns / verification needed:

## 8. Motion

- Meaningful transitions and triggers:
- Timing/easing (only when verified or intentionally specified):
- Interruption and reversal behavior:
- Reduced-motion alternative:
- Motion that must not be used:

## 9. Imagery and icons

- Image and illustration direction:
- Aspect ratios, crop and focal-point rules:
- Icon family and sizing/alignment:
- Alternative text and decorative-image rules:
- Asset source, licence and attribution:
- Fallback behavior:

## 10. Do and avoid

**Do**
- [Observable product-specific rule]

**Avoid**
- [Specific pattern that harms this product or its users]

## 11. Verification

- Representative routes and states to inspect:
- Narrow / typical / wide viewports to test:
- Keyboard and focus checks:
- Contrast and assistive-technology checks:
- Reduced-motion and theme checks:
- Known limitations and unverified areas:
- Intentional deviations approved by:

## 12. Change history

| Date | Change | Reason / decision reference |
|---|---|---|
| [YYYY-MM-DD] | Initial specification | [Brief / decision] |
