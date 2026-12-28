# Issue 181 baseline assessment

**Date:** 28 December 2026  
**Repository:** `leenusdarnal/ForgeKit`  
**Baseline branch:** `main`  
**Baseline commit:** [`beeefcb`](https://github.com/leenusdarnal/ForgeKit/commit/beeefcb3349506c6de33624fb88b0365042e92c38bf9c0edbfc7a95c51963e89) — `fix: avoid opacity animation reducing text contrast (#175)`

## Verification baseline

At the recorded baseline commit, the two push-triggered workflows were both completed successfully:

- **ForgeKit CI:** success.
- **ForgeKit site CI:** success.

This is a point-in-time baseline, not evidence that subsequent changes pass.

## Guidance reviewed

The audit covered the README, Product Charter, repository roadmap, First Project Workflow, Project Starter Guide, AI Agent Guide, AI Agent Compatibility, Skill Usage and Quality Contract, project brief and kickoff templates, Design System Guide, Interface Design and Data Visualization Guide, Quality Gates and evidence archive.

## Existing strengths

- The README provides a clear entry point and separates quick onboarding from the full lifecycle guide.
- The First Project Workflow already covers new-project context, agent setup, skill selection, kickoff, a bounded first slice and verification.
- The AI Agent Guide already defines a compact inspect → plan → implement → verify → report loop.
- Skill discovery, reading, loading, invocation and application are explicitly distinguished.
- The design guides already cover user tasks, hierarchy, spacing, typography, semantic colour, component states, responsive behavior, accessibility and visual review.
- The project brief captures problem evidence, users, outcomes, constraints, assumptions and non-goals.

## Gaps confirmed for this implementation

1. The short workflow does not provide a quick task-to-reading map for new projects, existing repositories, bug fixes and UI changes. This makes it harder to load the minimum useful context.
2. The operating guidance does not clearly distinguish repository/agent instructions from an optional project-owned visual design specification.
3. The project brief has no concise optional place to record product character, dominant interface intent, information density, visual references or interaction expectations.
4. The kickoff prompt does not yet explain when a persistent project design specification is useful versus unnecessary.
5. Existing design guidance is comprehensive, so adding another general design guide or copying a large external design catalogue would create duplication rather than solve the adoption gap.

## Design reference assessment

The supplied [VoltAgent awesome-design-md collection](https://github.com/voltagent/awesome-design-md) demonstrates a useful separation: agent instructions describe how to work, while a project-specific design file describes the visual language to preserve. Its reusable structure covers atmosphere, semantic colour, typography, component styling, layout, elevation, responsive behavior and design guardrails.

ForgeKit should adapt that concept selectively, not copy the collection or any brand-specific design file. A project-owned `DESIGN.md` should remain optional and justified by meaningful, repeated UI decisions; existing design tokens or equivalent documentation remain authoritative. ForgeKit's core must not prescribe one visual identity or require a new file for every project.

## Scope and evidence limitations

- This assessment is a read-only review of the ForgeKit repository and current CI metadata; it is not an independent developer adoption study.
- No claim is made that ForgeKit has yet improved an external project's results.
- Issue #21 (independent developer adoption pilot) and Issue #22 (controlled five-skill revalidation) remain deferred.
- No new dependency, integration, framework requirement or external resource catalogue is proposed.
