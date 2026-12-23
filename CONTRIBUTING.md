# Contributing to ForgeKit

Thanks for improving ForgeKit. Contributions should make the guide more useful without turning it into a language-, framework-, vendor- or agent-specific application scaffold.

## Before proposing a change

1. Read [AGENTS.md](AGENTS.md) and the [Make No Mistakes Standard](docs/MAKE-NO-MISTAKES.md).
2. Inspect the current documentation, reusable skills, templates, validator and CI workflow.
3. Identify the problem the change solves and avoid duplicating existing guidance.
4. Verify version-sensitive or factual claims against authoritative sources.
5. Preserve the distinction between mandatory guidance, recommendations and optional examples.

## Contribution principles

- Keep core guidance technology-neutral.
- Clearly label vendor-specific examples as optional.
- Prefer practical, testable instructions over generic slogans.
- Identify the primary publisher, source type, applicable version and retrieval date for consequential claims. Keep detailed research records with the consuming project; ForgeKit core guidance remains self-contained.
- Do not copy substantial third-party text or skills without permission and license review.
- Do not add tools, dependencies or integrations unless they solve a documented need.
- Do not include secrets, personal data or private project material.

## Local validation

Use Python 3.12 or a compatible Python 3 version and run:

~~~sh
python -m unittest discover -s tests -v
python scripts/validate_repository.py
~~~

The validator checks required files, skill frontmatter, local Markdown destinations and heading fragments, and rejects HTTP(S) hyperlinks in maintained guidance. Dated evidence is exempt so historical source records retain their original provenance. Research a source at the point of project-specific adoption; a local validation pass does not establish that a third-party source is safe or current.

## Documentation-site changes

The SvelteKit documentation site lives in `site/`; its source content remains the canonical Markdown in `docs/`, `skills/`, `templates/` and `examples/`.

Use Node.js 26 or later and run the checks from the site directory:

~~~sh
cd site
npm ci
npm test -- --run
npm run check
BASE_PATH=/ForgeKit npm run build
npx playwright install chromium
npm run test:e2e
~~~

The site CI runs these same unit, Svelte/TypeScript, production-build and Playwright checks for relevant pull requests. Browser tests cover keyboard interaction and accessibility as well as navigation and responsive behavior. If a browser test fails, reproduce the failure and fix its cause; do not weaken or skip the check to obtain a green run. A successful push to `main` triggers production Pages deployment after the site-validation job passes. Pull-request validation does not deploy. An owner-triggered manual fallback is also available; see the [GitHub Pages deployment guide](docs/GITHUB-PAGES-DEPLOYMENT.md).

## Pull requests

A pull request should explain the problem, summarize the change, identify relevant source names and versions/dates when needed, list checks actually run and disclose any limitations. Avoid introducing outbound hyperlinks into maintained ForgeKit guidance. Review the complete diff, including generated or renamed files. Do not mark a check as passed when it was skipped or not run.

## Review standard

Every contribution is subject to the [Make No Mistakes Standard](docs/MAKE-NO-MISTAKES.md). A change is accepted for its correctness and usefulness, not its size.
