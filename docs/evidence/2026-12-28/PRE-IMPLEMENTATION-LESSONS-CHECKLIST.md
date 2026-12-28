# Pre-implementation lessons checklist

**Purpose:** Convert Round 1 research into explicit safeguards before designing or implementing ForgeKit's project-owned design specification.

## 1. Scope and product fit
- [ ] Keep the design specification optional; do not make visual design work a prerequisite for every project.
- [ ] Keep ForgeKit framework-, language-, cloud- and agent-neutral.
- [ ] Extend existing canonical guidance instead of creating a parallel design handbook.
- [ ] Solve for a real user or agent task; omit decorative complexity and speculative features.

## 2. Source, licensing and provenance
- [ ] Do not copy or vendor third-party DESIGN.md analyses, preview HTML, brand assets or proprietary fonts.
- [ ] Check the exact license of any reference file; do not assume a repository-level license applies to every file.
- [ ] Record source, inspection date and scope when a design decision is based on an external reference.
- [ ] Label each design statement as observed, inferred, assumed, unknown or independently verified.
- [ ] Never present a screenshot-derived estimate as a canonical design token.

## 3. Design tokens
- [ ] Separate primitive values from semantic roles and component-level references.
- [ ] Use semantic roles for canvas, surfaces, text, borders, actions, focus and status where they are needed.
- [ ] Define only tokens that have actual consumers; avoid unused token inventories.
- [ ] Do not prescribe one global palette, spacing scale, radius scale or breakpoint set for all projects.
- [ ] Provide theme mappings only when the project actually supports multiple themes.

## 4. Component contracts
- [ ] Describe component purpose and the user task it supports.
- [ ] Name variants explicitly (for example primary, secondary, quiet, selected or destructive).
- [ ] Specify applicable states: default, hover, focus-visible, pressed, selected, disabled, loading, error, success and expanded/collapsed.
- [ ] Describe anatomy, hierarchy and relevant layout constraints without over-specifying invisible implementation details.
- [ ] Include keyboard, touch, accessible-name and status-announcement expectations where applicable.
- [ ] Mark unobserved states as unknown instead of inventing them.

## 5. Responsive and content behavior
- [ ] Describe what changes as space narrows or grows, not just breakpoint numbers.
- [ ] Cover navigation, grids, sidebars, tables, forms, media and long-content behavior when present.
- [ ] Choose breakpoints from content pressure and test results, not from a copied brand specification.
- [ ] Consider keyboard access, touch targets, zoom and text resizing.
- [ ] Define image crop, focal point, aspect ratio, fallback and alternative text when imagery is used.

## 6. Motion and interaction
- [ ] Add motion only when it clarifies state, hierarchy or feedback.
- [ ] Specify trigger, duration, easing and reduced-motion behavior for meaningful transitions.
- [ ] Avoid animation that delays core tasks or causes unnecessary layout movement.
- [ ] Do not invent timing values from a static reference image.

## 7. Implementation and verification
- [ ] Keep the Markdown specification readable without a special parser, design tool or paid service.
- [ ] Keep any schema or validator small, deterministic and dependency-free unless evidence justifies more.
- [ ] Validate references and structure mechanically; do not claim a linter can judge visual quality.
- [ ] Verify representative components at narrow, typical and wide widths.
- [ ] Check contrast, focus visibility, keyboard flow, touch behavior and reduced motion.
- [ ] Compare implementation against the approved specification and record intentional deviations.
- [ ] Use existing repository checks and test conventions; do not add redundant CI jobs.

## 8. Documentation integration
- [ ] Decide the exact role of DESIGN.md relative to project instructions, briefs and ForgeKit guides.
- [ ] Define conflict handling: surface contradictions and ask for a decision rather than silently overriding instructions.
- [ ] Add the smallest useful template and link it from the existing workflow only where relevant.
- [ ] Update navigation and cross-references without duplicating existing design principles.
- [ ] Keep examples short and independently authored.

## 9. Round 2 exit criteria
- [ ] A first-time user can tell when a design specification is useful and when to skip it.
- [ ] An agent can create and apply one without requiring a specific framework or external tool.
- [ ] The template works for at least three different product contexts (for example a dashboard, a documentation site and a simple utility).
- [ ] Tokens, components, states, responsive behavior and unknowns are represented clearly.
- [ ] Licensing and provenance safeguards are explicit.
- [ ] Existing ForgeKit guidance remains the single source of truth for general design methods.
- [ ] The proposed change has a clear verification plan and no unnecessary dependency or deployment requirement.

## Decisions carried forward from Round 1
- Adopt the structured, agent-readable specification pattern, not third-party brand files.
- Adopt semantic tokens, component/state contracts, responsive behavior and explicit known gaps.
- Keep previews and validation tooling optional and proportionate.
- Reject fixed universal design values, mandatory design files and mandatory external linters.
- Preserve the current operating constraints: one production environment, free-only services, GitHub storage for now, no R2, and no staging or preview environment.

**Status:** Checklist prepared for design review. No implementation has been approved by this checklist alone.