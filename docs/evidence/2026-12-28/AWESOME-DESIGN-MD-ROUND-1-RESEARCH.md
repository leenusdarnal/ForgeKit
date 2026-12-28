# Awesome DESIGN.md reference — Round 1 research

**Research date:** 28 December 2026  
**Source revision:** `VoltAgent/awesome-design-md` main at `990a5dcc995de6690a4af28ad65c2cad0b2eb475` (commit dated 21 December 2026; inspected 28 December 2026).  
**License references inspected:** getdesign.md License (last updated 2 December 2026) and Terms of Service (last updated 15 December 2026).  
**Status:** Research completed; adoption decisions proposed, not yet implemented at the time of this research pass.  
**Scope:** Public VoltAgent/awesome-design-md repository and its linked getdesign.md licensing terms, compared with the current ForgeKit design guidance.

## Executive finding

Awesome DESIGN.md is useful primarily as a practical format for expressing a project-specific visual system in agent-readable form. It complements Refactoring UI rather than replacing it:

- Refactoring UI informs design judgment and visual problem-solving.
- DESIGN.md examples show how visual decisions can be expressed as tokens, component contracts, responsive rules and implementation guardrails.
- ForgeKit should turn those ideas into an optional, concise project artifact and a workflow for creating, applying and validating it.

The collection README currently advertises 134 design analyses. The repository tree at the time of review contains 134 brand folders with DESIGN.md files. The sample below covers 12 materially different interface contexts. The collection is a source of patterns to study, not a canonical or authoritative specification for the analyzed brands.

**Critical licensing finding:** do not copy or commit the collection's DESIGN.md files or preview HTML into ForgeKit. The repository has a root MIT license, but many individual files identify a separate getdesign.md license. That license explicitly prohibits public redistribution or republication of the files, including in a public repository or collection. ForgeKit should independently author its own templates and examples, using only general design methods and independently verified observations. Preserve this distinction in any future adoption work.

## 1. Source and inspection method

Primary source: VoltAgent/awesome-design-md

Reviewed:
- Repository metadata, default branch, root README, contributing guidance and root license.
- Recursive repository tree and the 134 DESIGN.md entries advertised by the README.
- Twelve representative DESIGN.md files selected across developer tooling, project management, documentation, infrastructure, internal tools, marketplaces, consumer marketing and enterprise interfaces.
- The current getdesign.md license and terms, because individual files carry license and attribution metadata that cannot be inferred from the repository's root license alone.
- ForgeKit's current design playbook, interface design guide, AI Agent Guide, First Project Workflow, project brief, kickoff prompt, evidence archive guidance and roadmap.

This is a source-level review of published analyses and repository documents. It is not an independent audit of every live brand website, a validation of every extracted token, or a claim that the examples reproduce the brands' internal design systems. The collection itself warns that analyses are third-party and unaffiliated. Site designs may change after analysis.

## 2. Representative sample

| Example | Interface context | Useful design-system material | Caution / what not to universalize |
|---|---|---|---|
| Linear | Engineering project management | Named surface ladder, restrained accent usage, named component variants, explicit pressed states, responsive grid transformations and known gaps | Its dark-only marketing rules and scarce lavender accent are product-specific. The analysis itself notes missing form validation and product-only color states. |
| GitHub | Developer platform and content-rich marketing | Light/dark surface mapping, grid-based composition, reusable screenshot trays, component variants and breakpoint-driven layout changes | Marketing-site analysis is not a complete specification for GitHub's application UI. Some compact controls and extracted dimensions need independent accessibility review. |
| Stripe | Financial infrastructure | Typography hierarchy, tabular numerals, component variants, pricing/product composition and restrained accent treatment | The analyzed visual language and proprietary typefaces must not be copied as a brand imitation. Financial data typography is a useful general concern, not a universal style. |
| Vercel | Developer platform | Semantic colour roles, brand gradient as a controlled visual device, component contracts and responsive structure | Gradient treatment, stark monochrome palette and exact tokens are brand-specific. |
| Anthropic | AI research and product marketing | Warm/cool neutral relationships, editorial serif/sans pairing, restrained controls and typography hierarchy | Proprietary fonts and brand-specific art direction require substitutes or separately licensed assets. |
| Notion | Workspace and productivity | Rich semantic/product colour roles, tables, badges, documentation components and reusable component families | Its broad brand palette and pastel card treatments should not become a default for unrelated products. |
| Supabase | Developer infrastructure | Minimal surface system, restrained accent, code-forward typography and reusable CTA/component definitions | A single green accent and dark developer aesthetic are choices, not general requirements. |
| Retool | Internal tools and dashboards | Dense comparison layouts, hairline structure, prompt/input surfaces, clear component variants and multi-surface behavior | The analysis includes very specific art direction and some unusual touch-target dimensions; validate actual usability rather than copying measurements. |
| Airbnb | Marketplace and search | Search surface, listing cards, date picker, listing detail and forms; a useful example of domain-specific component families | Marketplace photography, pill controls and brand color are not generic UI defaults. |
| Apple | Product marketing | Product imagery, focal-point composition, alternating light/dark surfaces and restrained chrome | Product-marketing layouts do not transfer directly to data-heavy applications. Image use and trademarks require separate rights. |
| Mintlify | Developer documentation | Three-column documentation layout, prose/code typography pairing, navigation, tabs, badges and responsive sidebar behavior | The file explicitly identifies gaps in dark-mode tokens, motion timings, validation states and syntax highlighting. It also documents a no-hover policy, which is not a universal interaction rule. |
| Palantir | Enterprise and data-intensive editorial interface | Strong information hierarchy, indexed lists, contrasting surface modes, navigation variants and content-specific components | Its unusual breakpoint density and highly distinctive editorial voice should not be treated as a general responsive or branding standard. |

## 3. Recurring structure worth learning from

Across the sample, the strongest recurring pattern is a structured design document with several layers:

1. **Identity and context:** what product surface is being described, its intended audience and the limits of the analysis.
2. **Tokens:** named colour roles, typography roles, spacing, radii, surfaces and elevation.
3. **Components:** named component families and variants, with enough detail to reproduce the intended hierarchy.
4. **Responsive behavior:** breakpoint or content-width behavior, navigation changes, grid transformations, image behavior and touch considerations.
5. **Guardrails:** positive and negative rules that explain which choices preserve the system's identity.
6. **Iteration and gaps:** a way to make controlled changes, plus explicit statements about what was not observed or cannot be inferred.

The examples use YAML-like front matter and token references in prose. This can make values reusable, but ForgeKit should not require a specific schema or parser unless validation demonstrates a real need. A human-readable Markdown specification should remain useful even when an agent ignores optional metadata.

## 4. Findings by design-system capability

### 4.1 Tokens and semantics

The examples consistently distinguish a product's visual primitives from their use in the interface. The useful lesson is not a particular token naming convention; it is the separation between:
- raw palette and dimensional values;
- semantic roles such as canvas, surface, text, border, action, focus and status;
- component-level variants that consume those roles.

**Proposed adoption:** teach agents to prefer semantic references over repeated hardcoded values, to define only tokens that have actual uses, and to avoid forcing every project into one fixed scale or naming scheme.

### 4.2 Component contracts

The examples go beyond listing components. Better entries describe a named variant, its purpose, visual relationship, dimensions or spacing where known, and state differences. Several distinguish primary, secondary, tertiary, inverse, selected, pressed and disabled variants.

**Proposed adoption:** a component entry should capture purpose, anatomy, variants, relevant states, responsive behavior, accessibility expectations and implementation notes. Do not require every property for every component; mark unobserved or inapplicable states honestly.

### 4.3 Responsive behavior

The sample documents navigation collapse, grid changes, content stacking, pricing-table transformations, sidebar drawers, image cropping and touch target changes.

**Proposed adoption:** describe behavior and content constraints, not only a copied list of pixel breakpoints. Breakpoints should be project-specific and justified by the content. Include narrow and wide states, zoom/text resizing and touch/keyboard contexts where relevant.

**Caution:** the Palantir example lists a very large set of observed breakpoint values. That is evidence of a complex source site, not a recommendation to reproduce that complexity.

### 4.4 Theme behavior

Some examples describe multiple surface modes; others explicitly lack a documented dark theme. This is useful because it shows that a design specification must describe what exists, not invent symmetry.

**Proposed adoption:** define semantic theme mappings only when the project supports multiple themes. Do not mechanically invert colours or require dark mode for every project. Identify unobserved theme states as gaps.

### 4.5 Typography and content

The examples distinguish display, body, labels, code and numeric roles. They also show why proprietary fonts need fallback decisions and why line length, line height and tabular numerals matter in technical or financial interfaces.

**Proposed adoption:** document type roles, font licensing/fallback, language coverage, line length, line height and special numeric/code use where relevant. Avoid copying proprietary font names as implementation requirements.

### 4.6 Imagery and visual composition

Photography-led and editorial examples show that image choice, focal point, crop, aspect ratio and surrounding surface are part of the system, not an afterthought.

**Proposed adoption:** describe image role, crop behavior, focal point, fallback, alternative text and licensing. Keep imagery optional when it does not improve the task.

### 4.7 Interaction states and accessibility

Component states are not consistently complete across the sample. One example explicitly omits hover states; other files document pressed or disabled variants while identifying gaps in validation behavior. This is a warning against treating a visual analysis as a full interaction specification.

**Proposed adoption:** ForgeKit's own guidance should require agents to identify relevant default, hover, focus-visible, pressed, selected, disabled, loading, error, success and expanded/collapsed states, then verify keyboard, touch and assistive-technology behavior. Not every state applies to every component.

### 4.8 Iteration and design drift

Several examples provide an iteration guide that asks the implementer to refer to named tokens and component entries, make one controlled change at a time, and add new variants explicitly. Some recommend a dedicated DESIGN.md linter.

**Proposed adoption:** retain the useful controlled-change method, but do not make a third-party linter or package a ForgeKit dependency. First determine whether a small standard-library validator can check only objective properties that ForgeKit itself defines. Avoid a linter that claims to validate subjective visual quality.

### 4.9 Explicit known gaps

The strongest examples say what is missing: unavailable validation states, absent dark-mode tokens, unobserved hover behavior, proprietary fonts or undocumented syntax highlighting.

**Proposed adoption:** add a standard way to record observed facts, inferred choices, assumptions and unknowns. This is a high-value protection against agents confidently inventing missing design rules.

## 5. Quality and reliability limitations in the reference

The collection is useful, but it is not a verified design-system source of truth.

- The analyses describe publicly visible pages and may mix marketing pages, documentation pages and selected product screenshots.
- A token observed in a screenshot or CSS snapshot may not be a canonical internal brand token.
- Responsive values can be observed, inferred or approximated; those categories must not be conflated.
- Component state coverage varies. Absence of a documented state does not mean the live product lacks it.
- The files include known-gap sections in some cases, but the completeness and depth of those sections vary.
- Font names may refer to proprietary typefaces. A reference to a font does not grant a license to use it.
- A preview demonstrates a particular rendering; it does not prove accessibility, responsive completeness or functional behavior.
- The collection's contributing guide asks maintainers to compare changes against live sites and update previews, but also states that DESIGN.md pull requests are not accepted. This is a repository-specific maintenance constraint, not a process ForgeKit should copy.

Therefore ForgeKit should require source/revision/date notes for extracted reference observations and independent browser verification before treating a proposed system as implementation-ready.

## 6. Licensing and provenance — mandatory boundary

Sources:
- Repository root license
- getdesign.md DESIGN.md license
- getdesign.md Terms of Service

The repository root contains an MIT license. However, individual DESIGN.md files can include front matter identifying getdesign.md as author and the separate getdesign.md license. That license says its analyses and preview HTML may be used and modified in projects, but may not be resold, redistributed, sublicensed or publicly republished, including as part of a public repository, collection, template pack or dataset. It also requires attribution metadata to remain in copies shared with others and prohibits confusing brand imitation. Proprietary fonts, logos and brand assets remain subject to their owners' rights.

**ForgeKit policy for this adoption:**
- Do not copy, vendor, mirror or commit third-party DESIGN.md files or preview HTML from the collection.
- Do not copy proprietary logos, fonts, images, illustrations or source code.
- Do not assume the root MIT license overrides file-specific licensing metadata.
- Use the reference to learn general methods and independently author ForgeKit's own schema, template, examples and prose.
- When a future project uses a specific third-party design analysis, its owner must check that file's exact license and attribution before use or redistribution.
- Keep the research record limited to the evidence needed for this design decision; do not create a permanent vendor or external-resource catalogue.

## 7. Comparison with current ForgeKit

ForgeKit already has substantial design guidance. The current gap is not a lack of general design principles; it is the bridge between design reasoning and a project-owned, agent-readable implementation specification.

| ForgeKit artifact | Existing strength | Remaining opportunity |
|---|---|---|
| DESIGN-SYSTEM-GUIDE.md | Experience direction, hierarchy, typography, colour, imagery, responsive review and visual critique | Define a concise design specification contract and how to express token/component relationships |
| INTERFACE-DESIGN-AND-DATA-VISUALIZATION.md | Information architecture, interaction, motion, component selection, charts and accessibility | Connect these behavior rules to project-specific component/state definitions |
| templates/project-brief.md | User outcomes, product personality, principles, references and anti-goals | Link the approved experience direction to a project-owned design specification |
| templates/project-kickoff-prompt.md | Conditional UI workflow and inspect-before-change behavior | Explain when to create, reuse or update DESIGN.md and how to record unknowns |
| docs/AI-AGENT-GUIDE.md | Project instructions, design specification distinction and agent workflow | Clarify precedence and conflict resolution between project instructions and design specification |
| docs/FIRST-PROJECT-WORKFLOW.md | Proportionate reading set and optional design specification | Provide a minimal adoption path without making the file mandatory |
| docs/QUALITY-GATES.md | General verification discipline | Add proportionate design-spec completeness and visual/accessibility evidence where applicable |

The existing guidance should remain canonical. Do not create a second general-purpose design playbook or duplicate the existing visual critique checklist.

## 8. Adoption decisions proposed for Round 2

| Candidate | Recommendation | Reason |
|---|---|---|
| Optional project-owned DESIGN.md template | Adopt | Makes visual decisions concrete and reusable by agents |
| Primitive / semantic / component token distinction | Adopt | Reduces inconsistent styling and hardcoded values |
| Component variant and state contracts | Adopt | Improves behavior and visual consistency |
| Responsive behavior descriptions | Adopt | Captures transformations, not just breakpoint numbers |
| Explicit observed / inferred / unknown labels | Adopt | Prevents false certainty |
| Light/dark theme mapping | Conditional | Only where the project supports multiple themes |
| Image and font provenance | Adopt | Reduces licensing and asset misuse |
| Do / don't guardrails | Adopt | Communicates product-specific boundaries compactly |
| Iteration guide | Adapt | Useful when controlled changes and named tokens matter |
| Visual preview | Conditional | Helpful for substantial systems; avoid mandatory preview tooling |
| Third-party DESIGN.md files and preview HTML | Reject for public vendoring | File-specific license prohibits public redistribution |
| Mandatory external linter | Reject | Adds dependency and may overclaim validation |
| Fixed global token values or breakpoints | Reject | Conflicts with ForgeKit's project- and technology-neutral purpose |
| Mandatory DESIGN.md for every project | Reject | Disproportionate for small or non-visual work |

## 9. Proposed Round 2 deliverables

1. An independently authored, optional project DESIGN.md template with concise required and conditional sections.
2. A documented token model: primitives, semantic roles and component-level references.
3. A component specification pattern covering purpose, variants, states, responsive behavior and accessibility.
4. A compact provenance model distinguishing observed, inferred, assumed, unknown and verified decisions.
5. A precedence rule: project-owned design specifications govern visual decisions; repository operating instructions govern how agents work; ForgeKit guidance supplies the method. Conflicts must be surfaced rather than silently overwritten.
6. A proportionate workflow for inspecting, creating, applying and maintaining the specification.
7. Acceptance criteria and verification examples before implementation begins.

No framework, UI library, design tool, paid service or external linter should become a prerequisite.

## 10. Round 1 completion and remaining work

**Completed in this research pass**
- Repository structure and advertised collection size inspected.
- Twelve representative design analyses sampled.
- Common structures and material differences compared.
- Responsive, theme, component, token, typography, imagery, accessibility and iteration findings recorded.
- Licensing distinction identified and translated into an explicit no-vendoring rule.
- Current ForgeKit documents compared against the reference.
- Round 2 adoption recommendations prepared.

**Not completed / not claimed**
- Exhaustive review of all 134 design analyses.
- Independent verification of every referenced live website.
- Browser testing of the reference previews.
- Creation of a ForgeKit DESIGN.md template or validator.
- Changes to ForgeKit's canonical design guidance or kickoff workflow.
- Any new dependency or deployment.

**Next:** Round 2 should turn these findings into the proposed ForgeKit design specification standard. It should begin with the smallest useful schema and validate that the template works for at least three different product contexts before integrating it into the agent workflow.

---

*This is a dated research record supporting a specific adoption decision. It is not a maintained directory of third-party design resources and does not reproduce the source analyses.*
