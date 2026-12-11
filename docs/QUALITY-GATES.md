# Quality gates

Use the narrowest useful check first, then the full verification ladder. A check is not complete until its command and result are recorded.

## Pull request baseline

1. Dependency installation from the committed lockfile.
2. Formatting check.
3. Lint.
4. Svelte/TypeScript diagnostics and type checking.
5. Unit and integration tests.
6. Production build.
7. Dependency/security review appropriate to runtime exposure.
8. Browser smoke tests for critical user journeys when configured.

## Suggested scripts

When initializing the SvelteKit application, expose stable scripts such as `format:check`, `lint`, `check`, `test`, `build` and optionally `test:e2e`. The workflow invokes scripts only after they exist in `package.json`; update the workflow and package scripts together.

## Security checks

- Keep production dependency audit separate from scheduled full dependency analysis.
- Do not fail every pull request solely because an unrelated development-only package has an advisory without evaluating exploitability and impact.
- Do not suppress a real production vulnerability to make CI pass.
- Keep GitHub Actions permissions minimal and use trusted action versions.

## Completion report

Report commit SHA, checks executed, outcomes, skipped checks with reasons, CI run URL when available, and unresolved risks.
