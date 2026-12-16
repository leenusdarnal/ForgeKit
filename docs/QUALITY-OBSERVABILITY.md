# Quality observability

ForgeKit keeps network-dependent quality signals outside required pull-request CI. This avoids blocking ordinary contributions because a third-party site rate-limits a request or an external network is temporarily unavailable.

## External links

The **External link monitoring** workflow runs weekly and can be started manually from Actions. It scans unique HTTP(S) destinations in repository Markdown, uses bounded concurrency and timeouts, retries transient failures, and writes a JSON report plus a job summary.

- A definitive client error (except 403, 408, 425 and 429) is reported as broken.
- 403/408/425/429, server errors, timeouts and connection failures are inconclusive, not silently treated as healthy.
- HEAD requests fall back to GET when a server does not support HEAD.
- The scan has a default 250-URL safety cap and a concurrency ceiling of 16.
- Each generated JSON report is retained as a downloadable Actions artifact for 30 days, including when the check exits unsuccessfully after writing its report.
- This is a monitoring signal, not proof that every destination is permanently available.

## Lighthouse

The **Lighthouse baseline** workflow runs weekly and can be started manually. It audits the deployed GitHub Pages homepage in mobile and desktop modes and publishes category scores to the Actions job summary. The full JSON and HTML reports are uploaded as a downloadable Actions artifact for 30 days, including any report generated before a later step fails.

The first completed run is a measurement baseline only. Do not introduce score gates until multiple runs establish stable measurements and the team has reviewed the largest actionable opportunities. Lighthouse scores vary with the runner, network, browser and third-party resources.

Neither workflow deploys the site or changes GitHub Pages.
