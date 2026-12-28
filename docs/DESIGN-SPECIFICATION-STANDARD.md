# Project design specification standard

This standard defines how a project-owned `DESIGN.md` records the visual and interaction decisions a team must preserve. It is the single normative contract. The [Project Design Specification Guide](DESIGN-SPECIFICATION-GUIDE.md) explains how people create, review and maintain one; the [Agent Design Guide](AGENT-DESIGN-GUIDE.md) gives agents the concise operational workflow. Both defer to this standard. The [ForgeKit Design Playbook](DESIGN-SYSTEM-GUIDE.md) and [Interface Design and Data Visualization Guide](INTERFACE-DESIGN-AND-DATA-VISUALIZATION.md) provide the broader design method.

A project may use `DESIGN.md`, another filename, or an existing design-system source. The filename is a convention, not a requirement. Do not create a second source of truth.

## 1. When to create or update one

Use a design specification when multiple screens, contributors or implementation sessions need to share meaningful visual and interaction rules; when a product has an established design system to preserve; or when a substantial redesign needs explicit direction.

Skip it for backend-only work, a one-off visual correction, a small prototype, or a project whose existing design system already documents the necessary decisions. Keep it proportionate: a concise page is better than an exhaustive inventory that nobody maintains.

## 2. What it is authoritative for

A project design specification records **what the interface should look and behave like**: experience direction, visual tokens, component variants, relevant states, responsive behavior and design constraints.

It does not replace:
- repository operating instructions such as `AGENTS.md`;
- product requirements, user stories or acceptance criteria;
- architecture decisions and implementation documentation;
- accessibility standards or platform requirements;
- the actual source code and tests.

Resolve conflicts explicitly. Project owner-approved requirements, legal and accessibility obligations, and established platform constraints take precedence over an inferred visual preference. Repository instructions govern how an agent works. The project design specification governs project-specific visual and interaction conventions. ForgeKit guides provide methods, not a competing product style. If two authoritative project artifacts conflict, report the exact conflict and ask the owner rather than silently choosing.

## 3. Evidence and confidence

For important decisions, distinguish:

- **Observed:** directly visible in a supplied interface, asset, codebase or owner-provided source.
- **Verified:** independently checked against an authoritative source, implementation or test.
- **Inferred:** a reasonable interpretation of evidence, not directly confirmed.
- **Assumed:** a temporary choice made to proceed; state how it can be validated.
- **Unknown:** not observed or not decided.

Record the source and inspection date for external references when those details matter. A screenshot-derived colour, spacing or breakpoint is an estimate unless verified in source or approved by the owner. Do not describe a third-party public analysis as that company's internal or canonical design system.

## 4. Token model

Use three conceptual layers where they add value. A project does not need a formal token file or all three layers.

1. **Primitive tokens** are raw values: palette entries, font families, spacing steps, radii, dimensions and shadow recipes.
2. **Semantic tokens** express purpose: page canvas, raised surface, primary text, muted text, border, action, focus, selection and status.
3. **Component references** connect a component role or variant to semantic tokens: primary button background, input border, selected navigation surface, and so on.

Prefer semantic roles in component implementation. Change a primitive centrally rather than scattering overrides. Define tokens only when they have real consumers or a clear reuse benefit. Do not create aliases that merely rename the same value without expressing a meaningful role.

Where surface layers or overlays materially affect hierarchy, record their relationships, semantic token references, separation treatment and relative elevation. Reference existing token names instead of repeating values; explicitly record a flat or no-shadow treatment when appropriate. The optional template provides a compact map. The Design Playbook remains the source for general guidance on choosing surfaces, borders and depth.

Document values in the project's existing format (CSS custom properties, theme configuration, design-token JSON, native platform resources or prose). Do not require a particular syntax, framework or naming convention. Include units and theme scope where ambiguity is possible. Avoid prescribing universal colour palettes, type scales, spacing values, radii, elevations or breakpoints.

## 5. Component contract

Document a component when its appearance or behavior must remain consistent across multiple uses or screens. Capture only the fields that matter:

- **Purpose:** user need served and when to use it.
- **Anatomy:** meaningful parts and their hierarchy.
- **Variants:** named differences such as primary, secondary, quiet, destructive, compact or inverse, with selection guidance.
- **Tokens:** semantic roles consumed by the component.
- **States:** applicable default, hover, focus-visible, pressed, selected, disabled, loading, error, success, expanded or collapsed behavior.
- **Responsive behavior:** changes in layout, density, label visibility or interaction at constrained widths.
- **Accessibility:** name/label, role, keyboard behavior, focus handling, contrast and status announcement requirements.
- **Content constraints:** wrapping, truncation, localization, numeric alignment or empty content where relevant.
- **Implementation notes:** platform conventions, existing component to reuse, and intentional deviations.

Not every component needs every field. Do not invent unsupported states. Mark relevant unknowns and verify them before claiming the contract is complete. Prefer native semantic controls when they satisfy the task.

## 6. Responsive and theme contracts

Describe behavior, not just numbers. Explain what happens to navigation, columns, sidebars, tables, forms, media and actions when space is constrained or expanded. Choose breakpoints from content pressure and validate them in the actual product. Include text resizing, zoom, keyboard and touch contexts where applicable.

Document light, dark, high-contrast or other themes only when the product supports them. Map semantic roles per theme; do not mechanically invert colours. Identify unsupported or unverified theme states honestly.

## 7. Motion, imagery and typography

Specify motion only when it communicates feedback or a meaningful state change. Record trigger, essential timing/easing if known, interruption behavior and reduced-motion alternative. A static reference does not prove animation timing.

Document typography by role, including licensed font source and fallback, language coverage, size, weight, line-height and content constraints where they affect the product; include letter spacing only where it serves a defined role. Use a compact role table when these values need to be shared precisely. Record the project's selected values rather than prescribing a universal scale. The Design Playbook explains how to choose and critique the hierarchy; the specification records the resulting project decisions. Do not assume a reference font is licensed for reuse.

For meaningful imagery, describe its role, aspect ratio, crop/focal point, fallback, alternative text and asset provenance. Do not copy third-party logos, illustrations, photography, fonts or preview source without permission.

## 8. Maintenance rules

- Update the specification when an approved design decision changes; do not let it drift from the implementation.
- Keep decisions and examples specific to the project.
- Record intentional deviations when an implementation must depart from the specification.
- Remove unused tokens and obsolete component variants when safe.
- Do not turn a reference gallery into a mandatory dependency or a permanent external-link catalogue.
- Keep previews, schema validators and automated design linting optional. Mechanical validation may check syntax, required metadata or broken local references; it cannot certify visual quality or accessibility.
- Review the rendered interface and applicable accessibility behavior separately from source-level validation.

## 9. Minimum completeness test

A useful specification lets a new contributor answer, without guessing:
1. What experience are we creating and for whom?
2. Which existing design authority must be preserved?
3. Which semantic tokens and component variants should be reused?
4. Which interaction states matter?
5. How does the interface adapt to available space and supported themes?
6. What is observed, inferred, assumed or still unknown?
7. How will the implementation be visually and accessibly verified?

If the document cannot answer a question that matters to the task, record the gap. Do not fill it with invented precision.
