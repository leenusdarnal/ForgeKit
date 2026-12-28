# Design specification workflow exercises

**Purpose:** Exercise the project design specification workflow against three different interface contexts before treating the standard as operational guidance.

**Exercise type:** Model-assisted desk exercises using the explicit scenario facts below. The sample outputs were authored during this exercise; they are not independent-agent runs, user research, browser tests or claims about real products. A separate agent-host run remains useful validation where an independent host is available.

## Shared workflow under test

For each scenario, the agent must:

1. Identify the task, users and interface surface from supplied facts.
2. Check whether an existing design authority is available. If none is supplied, say that it is unknown rather than inventing one.
3. Decide whether a separate specification is proportionate.
4. Record only relevant visual and interaction rules, labeling evidence and unknowns.
5. Describe responsive behavior and applicable accessibility states.
6. Define how the implementation would be verified.

A specification is successful when it is useful for implementation without pretending that missing evidence exists.

## Exercise A — Operational dashboard

**Scenario facts**

- Users monitor warehouse dispatch queues and exceptions.
- The main screen contains a filterable table with shipment, destination, status and last-updated fields.
- Users can open a shipment and retry a failed dispatch.
- The existing product token and component source was not supplied.
- The target must work on desktop and narrow mobile screens.

**Proportionate output**

- **Experience:** operational and information-dense; prioritize queue scanning, exception recognition and safe action.
- **Evidence:** table fields and retry action are supplied facts. Existing tokens, exact colours, breakpoints and current component implementations are **Unknown**.
- **Semantic roles:** page canvas, table surface, primary text, muted metadata, structural border, keyboard focus and status roles. Values must come from the existing token source after inspection.
- **Components:** filter controls, data table, status indicator, shipment detail and retry action. Define retry confirmation/disabled/pending/error/success behavior only after checking the actual product requirements; do not invent permission rules.
- **Responsive behavior:** preserve shipment identity and status first; convert or horizontally contain secondary columns based on content testing; keep filters and retry action reachable without hiding critical state.
- **Accessibility:** labeled filters, semantic table headers, keyboard-operable row/detail actions, visible focus and announced retry result.
- **Verification:** inspect normal, filtered, empty, loading, failed and successful retry states at wide and narrow widths; test keyboard navigation and status announcements.

**Review result:** Useful and proportionate. It avoids made-up colour values, arbitrary breakpoints and assumed retry permissions. The responsive table treatment remains an implementation decision to verify.

## Exercise B — Documentation website

**Scenario facts**

- Readers follow technical setup and troubleshooting articles.
- Articles contain headings, code blocks, inline links and copy-code controls.
- Readers need desktop and mobile access.
- Existing typography tokens, navigation implementation and supported themes were not supplied.

**Proportionate output**

- **Experience:** reading-first; prioritize scanning, readable line length, clear hierarchy and reliable code copying.
- **Evidence:** content types and copy-code control are supplied facts. Font family, exact content width, theme support and current navigation behavior are **Unknown**.
- **Semantic roles:** reading canvas, article surface if one exists, primary/body text, secondary metadata, inline-link, code surface, border and focus.
- **Components:** article heading hierarchy, table of contents if present, inline links, code block and copy control. Copy feedback needs a clear success and failure state.
- **Responsive behavior:** maintain readable text measure; allow long code to scroll or wrap intentionally; make navigation and copy controls reachable on narrow screens.
- **Accessibility:** logical heading order, descriptive link text, keyboard-operable copy control, visible focus and announced copy result. Do not use colour alone to convey code or warning meaning.
- **Verification:** inspect a long article, a short article, nested headings, long code, link-heavy content and copy success/failure at wide and narrow widths; test keyboard and text resizing.

**Review result:** Useful without importing dashboard-specific density or unnecessary theme rules. Exact typography and navigation choices remain unknown until the repository is inspected.

## Exercise C — Small utility application

**Scenario facts**

- A user pastes CSV text and chooses a delimiter.
- The utility previews parsed rows and reports malformed input.
- It has one primary task and no established multi-screen design system.
- Theme, persistence and export behavior were not requested.

**Proportionate output**

- **Specification decision:** use a short task-specific note or existing component conventions; a full token catalogue and exhaustive component inventory are not justified.
- **Experience:** make paste → choose delimiter → inspect preview the obvious sequence.
- **Evidence:** input, delimiter choice, preview and malformed-input feedback are supplied facts. Persistence, export, theme and exact parsing rules are **Unknown** and must not be added as assumed features.
- **Semantic roles:** input surface, readable text, focus, preview boundary and error status only where needed. Reuse platform defaults unless the project already defines tokens.
- **Components:** labeled multiline input, delimiter selector, preview and parse-error message.
- **Responsive behavior:** controls and preview stack in task order; wide tables may scroll without making the input inaccessible.
- **Accessibility:** explicit labels, keyboard operation, visible focus, meaningful error text and a logical reading order.
- **Verification:** test valid input, empty input, malformed rows, quoted delimiters, keyboard-only use and narrow-screen preview behavior against the parser's actual acceptance rules.

**Review result:** The workflow correctly recommends a minimal specification rather than forcing every template section into a small utility.

## Cross-exercise assessment

| Criterion | Dashboard | Documentation | Utility |
|---|---|---|---|
| Proportionate specification | Focused shared components and states | Reading and navigation contract | Minimal task note |
| Evidence and unknowns explicit | Pass | Pass | Pass |
| No invented token values | Pass | Pass | Pass |
| Responsive behavior described | Pass; implementation unverified | Pass; implementation unverified | Pass; implementation unverified |
| Relevant accessibility behavior | Pass as planned checks | Pass as planned checks | Pass as planned checks |
| Verification criteria actionable | Pass | Pass | Pass |

**Overall result:** The standard and template can guide three distinct interface contexts without forcing a common aesthetic or requiring every template section. The most important correction from this exercise is to make theme mapping explicitly conditional; the template now uses a neutral value/scope table instead of implying every project must provide light and dark values.

## Limits and next verification

- These are controlled desk exercises, not independent agent-host runs.
- No real application was modified or rendered during these exercises.
- Responsive, keyboard, screen-reader and visual behavior are verification plans, not completed tests.
- Before claiming independent workflow effectiveness, run the same scenarios with an available separate coding-agent host and compare its output against the criteria above.
- Phase 4 implementation/browser verification must establish actual rendered behavior.


## Exercise D — Component behavior and state contracts

The following examples turn the three interface scenarios above into small component contracts. They describe behavior, not a prescribed visual style or framework API. Include only states the product actually supports; a state name without a defined trigger, feedback and recovery path is not a complete contract.

### 1. Retry action in the operational dashboard

| State | Entry condition | User-visible behavior | Interaction and recovery |
|---|---|---|---|
| Ready | A failed dispatch is eligible for retry | Action has a clear name and is enabled | Activation starts one retry request; prevent accidental duplicate submission |
| Pending | Retry request is in flight | Show progress and make the in-flight state perceivable | Keep the action's context; do not imply success |
| Succeeded | Server confirms retry was accepted | Announce confirmation and update the row from authoritative data | Keep the result associated with the shipment; refresh status when the source of truth changes |
| Failed | Request is rejected or cannot complete | Explain the failure in text, not colour alone | Preserve the row and offer a safe retry only when the failure is recoverable |
| Unavailable | Permission or current record state disallows retry | Explain why the action is unavailable when that information is known | Do not expose a misleading enabled action; do not invent permission rules |

**Contract notes:** A pending label or spinner is not enough if repeated activation can submit duplicate requests. Define idempotency and retry eligibility in the product/API contract where relevant. Do not optimistically mark a dispatch as successful before the server confirms the result. Announce asynchronous status changes without moving keyboard focus unexpectedly.

**Verification:** exercise success, server rejection, network interruption, repeated activation and an ineligible record. Confirm the correct shipment remains in context, status text is announced, focus remains predictable and a failure does not erase useful information.

### 2. Copy-code control on the documentation website

| State | Entry condition | User-visible behavior | Interaction and recovery |
|---|---|---|---|
| Ready | Code block is available | Labeled copy action is keyboard reachable | Copy the exact code block associated with this control |
| Pending | Clipboard operation has started | Provide brief progress only if the operation is not immediate | Avoid duplicate activation while the operation is unresolved |
| Copied | Clipboard API confirms success | Change feedback to “Copied” or an equivalent text status | Return to the ready label after a short, non-disruptive interval |
| Failed | Clipboard access is denied or unavailable | Explain that copying failed | Keep the code selectable and provide a manual-copy fallback |

**Contract notes:** The control needs a name that identifies which code block it affects. Do not announce success before the clipboard operation resolves. Keep feedback available to assistive technology; do not rely only on icon swaps or colour. A fallback should not unexpectedly select text or steal focus.

**Verification:** test keyboard activation, clipboard success, permission denial, unavailable clipboard support, multiple code blocks and narrow layouts. Confirm that each control copies only its own block and that status feedback is announced once.

### 3. CSV input and parse preview in the utility

| State | Entry condition | User-visible behavior | Interaction and recovery |
|---|---|---|---|
| Empty | No input has been provided | Show a concise instruction and an empty preview explanation | Input remains ready for editing |
| Editing | User enters or changes CSV text or delimiter | Keep the current input visible; indicate when the preview is being recalculated if needed | Do not discard text when the delimiter changes |
| Valid | Input parses under the documented rules | Show a preview with meaningful column headings and row context | Keep source text editable; identify truncation if preview rows are limited |
| Invalid | Input violates parsing rules | Explain the issue and, where possible, identify the affected row or field | Preserve the input and let the user correct it |
| No results | Input is valid but contains no data rows | Distinguish a valid empty result from malformed input | Explain what the preview represents without showing a false error |

**Contract notes:** Define parsing rules before specifying detailed error messages, including quoted delimiters, escaped quotes, line endings and inconsistent row lengths. Do not silently coerce malformed input or invent export/persistence behavior. If parsing is asynchronous for large input, prevent an older result from replacing a newer edit.

**Verification:** test blank input, headers only, valid rows, quoted delimiters, escaped quotes, malformed quoting, inconsistent columns, large input and rapid edits. Confirm errors preserve the original text and stale parse results cannot overwrite the latest preview.

### Reusable state-design checklist

For each interactive component, answer only the questions that apply:

1. **Trigger:** What event or condition enters the state?
2. **Feedback:** What does the user see, hear or otherwise perceive?
3. **Availability:** Which actions remain possible, and which are unavailable?
4. **Focus:** Where does keyboard focus stay or move? Is that movement necessary?
5. **Announcement:** Does an asynchronous or validation change need a programmatic status announcement?
6. **Recovery:** Can the user retry, edit, dismiss or return to a safe state?
7. **Truthfulness:** Does the interface wait for authoritative confirmation before claiming success?
8. **Verification:** What test proves the transition, including failure and recovery?

Do not create a state matrix for every component by default. A static label may need no state contract; a destructive or asynchronous action usually needs more. Document the smallest set that prevents ambiguity or unsafe interaction.

## State-example assessment

| Criterion | Retry action | Copy-code control | CSV preview |
|---|---|---|---|
| Trigger and transition conditions defined | Pass | Pass | Pass |
| Success and failure distinguished | Pass | Pass | Pass |
| Recovery path described | Pass | Pass | Pass |
| Keyboard and assistive feedback considered | Pass | Pass | Pass |
| No unsupported product behavior assumed | Pass; permission rules remain product-owned | Pass | Pass; parsing rules remain product-owned |
| Implementation and browser behavior verified here | No | No | No |

**Result:** These are concrete, transferable component contracts for the existing scenarios. They are guidance examples, not implemented components or evidence that a real product passed the listed tests. The next implementation must verify behavior in the target repository rather than treating these tables as completed test results.

