# Publishing the ForgeKit documentation site

The documentation site is built as a static SvelteKit site for GitHub Pages. Publishing is automatic when relevant documentation or site files are pushed to `main`, including through a merged pull request. A manual workflow dispatch remains available for an intentional republish. Pull requests never deploy to the production Pages environment.

## One-time repository setup

1. Open the repository's **Settings**.
2. Open **Pages** under **Code and automation**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Save the setting.

The `actions/configure-pages` step reads the configured Pages metadata and supplies the correct base path to SvelteKit. The build therefore supports a project-site path such as `/ForgeKit/` and an empty base path if the repository later uses a custom domain.

## Automatic publishing

A push to `main` triggers deployment when it changes one or more of these paths:

- `site/**`
- `docs/**`
- `skills/**`
- `templates/**`
- `examples/**`
- `README.md`
- `.github/workflows/pages.yml`

The Pages workflow installs the locked dependencies, runs unit tests, checks Svelte and TypeScript, builds for the configured Pages path, runs the browser/keyboard/accessibility suite, and uploads the artifact. The deployment job runs only after every build and validation step succeeds.

## Manual publishing

1. Open the repository's **Actions** tab.
2. Select **Deploy ForgeKit documentation to GitHub Pages**.
3. Choose **Run workflow** and select the `main` branch.
4. Review the workflow run. The build and all site checks must pass before the deploy job can run.
5. When deployment succeeds, open the published URL shown by the `github-pages` environment and deployment step.

The public project-site address is https://leenusdarnal.github.io/ForgeKit/.

## Security and deployment behavior

- Automatic publishing is limited to qualifying pushes on `main`; `workflow_dispatch` is the only manual trigger. Pull requests, schedules and releases do not publish.
- Both build and deploy jobs are guarded to run only when the selected ref is `main`. Selecting a feature branch will not publish it.
- The top-level token permissions are read-only. The build job reads repository content and Pages configuration.
- Only `jobs.deploy.permissions` receives `pages: write` and `id-token: write`, which the Pages deployment action requires for its short-lived OIDC deployment token.
- Build output is uploaded as a Pages artifact only after tests and checks pass; generated files and dependencies are not committed to Git.
- The site publishes the repository's public documentation. Review content for confidential or private information before enabling Pages; a Pages site is publicly accessible.
- No personal access token, deploy key, account, database, analytics or external search service is required.

## Local verification before publishing

From the repository root:

```sh
cd site
npm ci
npm test -- --run
npm run check
BASE_PATH=/ForgeKit npm run build
npx playwright install --with-deps chromium
npm run test:e2e
```

The pull-request site CI runs the same unit tests, Svelte/TypeScript checks, project-path build, Playwright browser suite and axe accessibility checks. The Pages workflow runs that complete validation suite again on the main-branch commit before deployment.
