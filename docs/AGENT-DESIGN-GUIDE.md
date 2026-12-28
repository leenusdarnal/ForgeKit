# Agent design guide

Use this guide whenever a task creates or changes a user-facing interface, visual system, interaction pattern or design specification. For backend-only work and isolated corrections, use the existing project conventions without creating extra design documentation.

This is the short operational entrypoint for agents. The [Project Design Specification Standard](DESIGN-SPECIFICATION-STANDARD.md) is the single normative contract; the [ForgeKit Design Playbook](DESIGN-SYSTEM-GUIDE.md) and [Interface Design Guide](INTERFACE-DESIGN-AND-DATA-VISUALIZATION.md) provide the broader design method.

## Workflow

1. **Understand the task.** Identify the user, task, affected surface, acceptance criteria and constraints. Do not design beyond the agreed scope.
2. **Inspect the project.** Read repository and project instructions. Inspect the actual screens/routes, existing design system, tokens, shared components, assets, responsive rules and relevant tests before proposing changes.
3. **Reuse before creating.** Follow an existing project-owned design source when it answers the task. For substantial work with missing shared decisions, create or update the optional `DESIGN.md` using the [template](../templates/DESIGN.md). Skip it for backend work, a one-off fix or a small prototype.
4. **Ground decisions.** Label material statements **Observed**, **Verified**, **Inferred**, **Assumed** or **Unknown** and cite the local file, route, asset, test or owner decision. Never invent token values, breakpoints, themes, component states, permissions or asset rights.
5. **Specify only what matters.** Capture the experience direction, semantic token roles, shared component variants, applicable interaction states, responsive transformations, accessibility behavior, motion and asset provenance only where relevant. Remove unused template sections.
6. **Resolve authority.** Approved project requirements, legal and accessibility obligations, and platform constraints take precedence over inferred visual preferences. The project design source governs approved visual conventions; repository instructions govern how work is performed. If approved sources conflict, stop and ask the owner rather than silently choosing.
7. **Implement and verify.** Reuse existing components and tokens. Inspect the rendered result with realistic content at representative narrow and wide widths. Test relevant states, keyboard operation, visible focus and accessibility behavior. Keep automated checks, manual review and visual critique distinct.
8. **Report honestly.** State the decisions made, evidence used, assumptions and unknowns, checks actually run, observed results, deviations and anything not verified. Do not equate a passing build or axe scan with visual approval or screen-reader certification.

## Required references

- [Project Design Specification Standard](DESIGN-SPECIFICATION-STANDARD.md) — normative structure, evidence labels and conflict rules.
- [Optional DESIGN.md template](../templates/DESIGN.md) — use only when a project-owned specification is justified.
- [ForgeKit Design Playbook](DESIGN-SYSTEM-GUIDE.md) — visual hierarchy, composition and critique.
- [Interface Design and Data Visualization Guide](INTERFACE-DESIGN-AND-DATA-VISUALIZATION.md) — interaction, accessibility, charts and information design.
- [Worked design specification exercises](../examples/design-specification-workflow-exercises.md) — illustrative outputs for three product contexts, not independent agent validation.

Do not copy ForgeKit's site-specific styles into another project. The goal is a coherent interface that fits the actual product, not a prescribed ForgeKit aesthetic.
