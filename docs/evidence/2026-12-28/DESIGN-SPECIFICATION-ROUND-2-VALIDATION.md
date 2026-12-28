# Round 2 — design specification cross-context check

**Status:** Desk review of the proposed standard and template; not a browser or user study.  
**Date:** 28 December 2026

The purpose of this check is to ensure the optional project design specification is not accidentally optimized for one product category. These are representative hypothetical project contexts used to test scope and field applicability, not claims about actual customer research.

## 1. Operational dashboard

**Relevant sections:** task and experience direction; semantic tokens for dense surfaces and status; table, filter, form and navigation component contracts; loading, empty, error, selected and permission states; responsive table/navigation behavior; keyboard and contrast verification.

**Keep concise:** image direction may be omitted if the product is data-only. Marketing personality and decorative motion are unnecessary unless they support a real task.

**Potential failure caught:** a dashboard template that documents colours and cards but omits data density, table overflow, status meaning, keyboard use or permission states.

## 2. Documentation website

**Relevant sections:** reading intent; content width and typography; code and numeric text roles; heading hierarchy; links, navigation, search, tabs and copy controls; narrow-screen navigation; light/dark theme only if supported; keyboard and text-resizing checks.

**Keep concise:** component contracts focus on reading and navigation controls. Data-dashboard states and image art direction may be omitted.

**Potential failure caught:** a specification that focuses on component appearance but ignores long-form readability, code blocks, heading structure, localization and source attribution.

## 3. Small utility application

**Relevant sections:** one-sentence user task; a few semantic tokens; the small number of components actually present; relevant input, validation, success and error states; narrow viewport behavior; focus and keyboard checks.

**Keep concise:** avoid a full token taxonomy, elaborate component catalogue, theme system, motion rules or design history if the utility does not need them. Existing platform defaults may be sufficient.

**Potential failure caught:** a mandatory, exhaustive design document that costs more to maintain than the interface itself.

## 4. Cross-context findings

| Test | Dashboard | Documentation | Small utility |
|---|---|---|---|
| Experience direction | Useful | Useful, concise | Optional / inferred from existing UI |
| Primitive tokens | As needed | As needed | Often unnecessary |
| Semantic tokens | Useful | Useful | Only where reused |
| Component contracts | Several shared controls | Reading/navigation controls | Only the few actual controls |
| Interaction states | Rich set | Search, navigation, copy | Input and result states |
| Responsive behavior | Tables, filters, navigation | Reading width, navigation, code | Core task layout |
| Theme mapping | If supported | If supported | Not required |
| Motion | Usually limited | Usually limited | Only if meaningful |
| Provenance / unknowns | Required for inferred rules | Required for inferred rules | Required where uncertainty affects behavior |
| Visual/accessibility verification | Required for UI changes | Required for UI changes | Required for UI changes |

## 5. Result

The standard and template can represent all three contexts without prescribing the same visual style or requiring every section. The strongest design choice is to keep the template as a set of prompts with explicit permission to remove irrelevant sections.

This is a desk validation of document structure only. It does not prove that a real agent will produce a good specification or that a rendered implementation will be accessible. Those claims require Round 3 workflow exercises and Round 4 implementation/browser verification.

## 6. Adjustments carried into the standard

- Keep the template optional and delete irrelevant sections.
- Treat primitive tokens as optional; semantic roles matter only when they improve reuse or clarity.
- Require responsive behavior to describe content transformations, not merely breakpoint values.
- Make component state lists selective, not a checklist every component must satisfy.
- Preserve explicit unknowns and source provenance.
- Keep visual and accessibility verification separate from Markdown or schema validation.
