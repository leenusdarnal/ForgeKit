# Working with a project design specification

A project design specification is a compact record of the visual and interaction decisions a team wants to preserve. It helps people review work consistently across screens, contributors and implementation sessions. It is not a mockup, a complete component catalogue or a new design system by itself.

The [Project Design Specification Standard](DESIGN-SPECIFICATION-STANDARD.md) defines the shared rules. This guide explains when a specification is useful and how a person can create, review and maintain one.

## When it helps — and when it does not

A specification is useful when a product has several related screens, repeated components, multiple contributors, an established visual language or a substantial redesign. It gives reviewers a place to see what is intentional and what still needs a decision.

It is usually unnecessary for backend-only work, a one-off visual correction, a short-lived prototype or a small utility whose existing platform and component conventions already answer the design questions. Do not create a document just to complete a checklist. A short, accurate specification is more useful than an exhaustive document that quickly becomes stale.

## Keep the sources of truth distinct

Different project documents answer different questions:

- **Product brief and requirements:** who the product serves, what outcome matters and what is in scope.
- **Repository instructions:** how contributors work, test, handle permissions and deploy.
- **Design specification:** how the product's interface should look and behave, including approved visual conventions and relevant interaction states.
- **Source code and tests:** what is actually implemented and what behavior is verified.

Use an existing design system if it already answers the task. A `DESIGN.md` filename is optional; do not create a second source of truth under a new name. The specification records decisions, while the implementation and tests remain the evidence of what currently works.

## Build a useful specification

1. **Start with the product task.** Describe the primary users, their important tasks and the screens or surfaces in scope. Choose an experience direction that supports those tasks rather than selecting a fashionable style.
2. **Inspect what exists.** Review representative screens, tokens, shared components, responsive behavior and relevant states. Record the actual source of each important observation.
3. **Separate evidence from decisions.** Use the standard's five labels: **Observed**, **Verified**, **Inferred**, **Assumed** and **Unknown**. A value seen in a screenshot may be an estimate; a value confirmed in source or an approved decision has stronger authority. Do not disguise an open question as a design rule.
4. **Record only reusable decisions.** Include semantic colour and type roles, spacing or sizing references, component variants, surface relationships, content constraints, responsive transformations, themes, motion and imagery only where they matter to the product. Use the template's typography and surface maps only when precise project decisions need to be shared; reference existing tokens instead of repeating values. The Design Playbook explains the design reasoning, while the specification records what this project chose. Do not fill sections that have no real use.
5. **Make behavior visible.** A button's appearance is not its whole contract. Describe the states that apply, what happens after activation, how errors and success are communicated, and how keyboard, touch and assistive technology users complete the same task.
6. **Define how the work will be checked.** Name representative screens, content, states and viewport sizes. Identify contrast, keyboard, focus, reduced-motion and assistive-technology checks that are relevant.

The [optional DESIGN.md template](../templates/DESIGN.md) provides prompts for these decisions. Remove irrelevant sections instead of treating it as a mandatory form.

## Review and approve decisions

A useful review asks:

- Does the direction serve the actual user task and product context?
- Are the decisions consistent with approved requirements, brand rules, platform constraints and the existing implementation?
- Can each important token, component rule and responsive behavior be traced to evidence or an explicit owner decision?
- Are assumptions and unknowns visible, with an owner or follow-up where needed?
- Do the specified states preserve clear feedback, keyboard operation, focus, contrast and accessible names?
- Is the proposed level of detail proportionate, or is it creating maintenance work without reuse value?

Treat the document's lifecycle status as a real decision: **Draft** means it is open to change; **In review** means the relevant owners are checking it; **Approved** means the named owner has accepted the decisions for the stated scope. Approval does not prove the implementation is correct or accessible. Those claims require implementation and verification evidence.

When two approved project sources conflict, record the exact disagreement and ask the responsible owner to resolve it. Do not silently let a design preference override product requirements, legal obligations, accessibility needs or platform behavior.

## Worked examples

The [design specification workflow exercises](../examples/design-specification-workflow-exercises.md) show how to keep a specification proportionate for an operational dashboard, a documentation website and a small utility. They are model-assisted desk exercises: use them to understand the decision process, not as validated user research, independent agent trials or universal visual templates.

## Maintain it with the product

Update the specification when an approved decision changes or repeated implementation reveals that a rule is inaccurate. Remove obsolete tokens and variants. Record intentional deviations and why they were necessary. Keep the document short enough that a contributor can check it before changing the interface.

Do not add a new token for every isolated value, require light and dark themes when the product supports only one, or preserve a component state that the product does not use. The best specification is the smallest one that prevents meaningful guesswork.

## Shared standard and further reading

- [Project Design Specification Standard](DESIGN-SPECIFICATION-STANDARD.md) — the normative evidence, scope, token, component and maintenance rules.
- [ForgeKit Design Playbook](DESIGN-SYSTEM-GUIDE.md) — visual hierarchy, composition and practical critique.
- [Interface Design and Data Visualization Guide](INTERFACE-DESIGN-AND-DATA-VISUALIZATION.md) — information architecture, interaction patterns and accessible data presentation.
