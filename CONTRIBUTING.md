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
- Link primary sources and identify secondary/community discovery resources as such.
- Do not copy substantial third-party text or skills without permission and license review.
- Do not add tools, dependencies or integrations unless they solve a documented need.
- Do not include secrets, personal data or private project material.

## Local validation

Use Python 3.12 or a compatible Python 3 version and run:

~~~sh
python -m unittest discover -s tests -v
python scripts/validate_repository.py
~~~

The validator checks required files, skill frontmatter, local Markdown destinations and Markdown heading fragments. Review external URLs manually; local validation does not prove that external websites are reachable or current.

## Pull requests

A pull request should explain the problem, summarize the change, link relevant sources or issues, list checks actually run and disclose any limitations. Review the complete diff, including generated or renamed files. Do not mark a check as passed when it was skipped or not run.

## Review standard

Every contribution is subject to the [Make No Mistakes Standard](docs/MAKE-NO-MISTAKES.md). A change is accepted for its correctness and usefulness, not its size.
