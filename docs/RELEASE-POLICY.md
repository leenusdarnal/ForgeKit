# ForgeKit release policy

## Purpose and scope

ForgeKit is a guide-first documentation and reusable-skill repository. Releases package reviewed guidance, skill contracts, templates and supporting documentation; they do not represent a compiled application or promise that every agent host behaves identically.

The repository remains the canonical source. The documentation website is a presentation of that source, not a separately versioned product.

## Versioning

Use semantic version tags in the form `vMAJOR.MINOR.PATCH`.

Before 1.0:

- **Patch (`0.y.Z`)**: typo fixes, link corrections, clarifications and non-breaking editorial or metadata corrections.
- **Minor (`0.Y.0`)**: substantive additions or revisions to guides, skills, templates, validation contracts or documented workflows. Because the project is pre-1.0, a minor release may include changes that require consumers to review and adapt copied guidance.
- Do not publish a 1.0 release until the core project lifecycle, five-skill contracts, portability guidance and release process have been reviewed as a coherent stable baseline and remaining limitations are clearly documented.

After 1.0:

- **Patch** releases correct errors or make backward-compatible documentation and skill improvements.
- **Minor** releases add backward-compatible guidance, optional workflows or capabilities.
- **Major** releases make incompatible changes to stable skill contracts, required template structures, validation expectations or other documented interfaces.

A change to copied skill instructions can be behaviorally significant even when no software API changes. Describe such changes in plain language in the changelog.

## Changelog

- Keep `CHANGELOG.md` at the repository root.
- Maintain an `Unreleased` section during development.
- Group notable entries under Added, Changed, Fixed, Removed, Security and Notes as appropriate.
- Write entries for users adopting or updating ForgeKit, not a commit-by-commit transcript.
- Before a release, move the relevant entries into a dated version heading and start a fresh Unreleased section.
- Mention migration or adaptation steps when a skill contract, template or instruction path changes incompatibly.
- Do not record internal-only changes unless they materially affect contributors or consumers.

## Release readiness

A release may be created only when:

1. The proposed release commit is on `main` and the pull request has been reviewed.
2. Required repository validation and documentation-site CI pass on the exact release commit.
3. Changed guides, skills, templates, links, catalogue entries and discovery outputs have been checked for consistency.
4. Security-sensitive changes and third-party content have documented provenance, licensing and review.
5. The changelog accurately describes the user-visible changes and known limitations.
6. The release checklist is completed and the release notes identify any deferred or unverified work.
7. The documentation site is published automatically after successful site validation on `main`; the owner-triggered manual fallback is documented in the [GitHub Pages deployment process](GITHUB-PAGES-DEPLOYMENT.md).

Do not create a release merely because CI is green. CI is necessary, not sufficient.

## Tags and GitHub releases

- Create an annotated tag named `vX.Y.Z` pointing to the exact reviewed release commit on `main`.
- Do not move or reuse a published version tag. Correct a release with a new version and a clear note.
- Create a GitHub Release from that tag and use the corresponding dated changelog section as its notes.
- Do not create tags from pull-request branches or unmerged commits.
- A GitHub Release does not trigger Pages publication. The site deploys after successful validation on `main`; a manual fallback is available.
- Record the tag, release URL, commit SHA and CI run links in the release record.

## Published releases

- [ForgeKit v0.1.0](https://github.com/leenusdarnal/ForgeKit/releases/tag/v0.1.0) was approved and published on 20 December 2026.
- The published `v0.1.0` tag points to the PR #159 documentation merge commit, as recorded in the [completed release checklist](evidence/2026-12-20/RELEASE-CHECKLIST-v0.1.0.md). The tag was not moved.
- Future releases must follow the readiness, changelog, tag and publication controls above. The current `Unreleased` section records changes made after v0.1.0.

## Deferred and conditional items

- `CITATION.cff` is not required unless citation metadata becomes a real project need.
- Automated tagging or release workflows are not required. Manual annotated tagging remains the deliberate approval point unless the owner approves a change to that process.
- A GitHub Release does not trigger production deployment; the documentation site deploys after successful validation on `main`.
