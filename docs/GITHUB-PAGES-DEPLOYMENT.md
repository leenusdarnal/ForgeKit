# Publishing the ForgeKit documentation site

The documentation site is built as a static SvelteKit site for GitHub Pages. Publishing is deliberately **manual**: normal pushes, pull requests and merges do not deploy the site.

## One-time repository setup

After the site implementation has been merged to `main`:

1. Open the repository's **Settings**.
2. Open **Pages** under **Code and automation**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Save the setting.

The `actions/configure-pages` step reads the configured Pages metadata and supplies the correct base path to SvelteKit. The build therefore supports a project-site path such as `/ForgeKit/` and an empty base path if the repository later uses a custom domain.

## Manually publish

1. Open the repository's **Actions** tab.
2. Select **Deploy ForgeKit documentation to GitHub Pages**.
3. Choose **Run workflow** and select the `main` branch.
4. Review the workflow run. The build and site checks must pass before the deploy job can run.
5. When deployment succeeds, open the published URL shown by the `github-pages` environment and deployment step.

The expected default project-site address is `https://leenusdarnal.github.io/ForgeKit/`. This is an expected address, not a statement that the site has already been published.

## Security and deployment behavior

- The workflow is triggered only by `workflow_dispatch`; it has no push, pull-request, schedule or release trigger.
- Both build and deploy jobs are guarded to run only when the selected ref is `main`. Selecting a feature branch will not publish it.
- The top-level token permissions are read-only. The build job reads repository content and Pages configuration.
- Only `jobs.deploy.permissions` receives `pages: write` and `id-token: write`, which the Pages deployment action requires for its short-lived OIDC deployment token.
- Build output is uploaded as a Pages artifact; generated files and dependencies are not committed to Git.
- The site publishes the repository's public documentation. Review content for confidential or private information before enabling Pages; a Pages site is publicly accessible.
- No personal access token, deploy key, account, database, analytics or external search service is required.

## Local verification before publishing

From the repository root:

```sh
cd site
npm ci
npm test -- --run
npm run check
npx playwright install --with-deps chromium
npm run test:e2e
```

To verify the default project-site path locally:

```sh
BASE_PATH=/ForgeKit npm run build
```

The PR CI workflow runs the same site unit tests, Svelte/TypeScript checks, base-path build, Playwright browser suite and axe accessibility checks. The Pages publishing workflow repeats the unit tests, type checks and production build before it uploads the artifact.
