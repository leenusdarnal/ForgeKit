# Publishing the ForgeKit documentation site

The documentation site is a static SvelteKit site published to GitHub Pages. **The normal production path is automatic:** a push to `main` runs the site-validation workflow and deploys only after all validation steps pass. An owner-triggered manual workflow remains available as a recovery fallback.

The repository Markdown in `docs/`, `skills/`, `templates/` and `examples/` remains the source of truth. The site is a presentation layer for that content.

## One-time repository setup

1. Open the repository's **Settings**.
2. Open **Pages** under **Code and automation**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Save the setting.

The `actions/configure-pages` step reads the configured Pages metadata and supplies the correct base path to SvelteKit. The build therefore supports a project-site path such as `/ForgeKit/` and an empty base path if the repository later uses a custom domain.

## Automatic publishing

A push to `main` runs `.github/workflows/site-ci.yml`. Its `site-validation` job installs locked dependencies, runs unit tests, checks Svelte and TypeScript, builds the site, and runs browser, keyboard and accessibility tests. The `deploy` job runs only for a push to `main` and only after validation succeeds.

Pull-request checks validate the site but never deploy it. A GitHub Release or tag does not independently trigger deployment.

## Manual fallback

If the automatic deployment needs to be retried, an owner can dispatch `.github/workflows/pages.yml` against `main`: 

1. Confirm the intended documentation changes have been merged to `main`.
2. Open the repository's **Actions** tab.
3. Select **Deploy ForgeKit documentation to GitHub Pages**.
4. Choose **Run workflow** and select the `main` branch.
5. Review the workflow run. Unit tests, Svelte/TypeScript checks, the production build, and browser/keyboard/accessibility tests must all pass before the deploy job can run.
6. When deployment succeeds, open the published URL shown by the `github-pages` environment and deployment step.

The deployed address is shown by the repository's Pages settings and the successful deployment record. Do not copy a project-specific deployment URL into reusable guidance.

## Workflow and security behavior

- `.github/workflows/site-ci.yml` is the normal path: `push` to `main` triggers validation and then deployment. Its pull-request trigger runs validation only.
- `.github/workflows/pages.yml` is a manually dispatched fallback; both jobs are guarded to run only when the selected ref is `refs/heads/main`.
- A dispatch against another branch will not publish it.
- The Pages build installs locked dependencies, runs unit tests, checks Svelte and TypeScript, builds for the configured Pages path, installs Playwright Chromium, and runs the browser, keyboard and accessibility suite.
- The build uploads a Pages artifact only after all validation steps pass. The deploy job depends on the successful build and is the only job granted `pages: write` and `id-token: write`.
- Top-level token permissions are read-only. The build job reads repository content and Pages configuration.
- Build output and dependencies are not committed to Git.
- The site publishes public repository documentation. Review content for confidential or private information before dispatching a deployment.
- No personal access token, deploy key, database, analytics or external search service is required.

The automatic publishing behavior is the current owner-approved workflow. Any change to its trigger, validation prerequisites or deployment permissions must be reflected in the README, contributor guidance, release policy and this document.

## Local verification before requesting publication

Use Node.js 26 or later. From the repository root:

```sh
cd site
npm ci
npm test -- --run
npm run check
BASE_PATH=/ForgeKit npm run build
npx playwright install --with-deps chromium
npm run test:e2e
```

The pull-request site CI runs the unit tests, Svelte/TypeScript checks, project-path build, Playwright browser suite and axe accessibility checks. The Pages workflow repeats the complete validation suite on the selected `main` revision before it can deploy.
