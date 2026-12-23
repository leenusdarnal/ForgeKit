# Quality observability

ForgeKit keeps network-dependent and measurement-sensitive quality signals outside required pull-request CI. These workflows provide evidence for maintenance decisions; they do not block ordinary contributions or prove that a system is healthy. See [Quality Gates](QUALITY-GATES.md) for the distinction between baseline, conditional, optional and informational checks.

## External links

The **External link monitoring** workflow runs weekly and can be started manually from Actions. It checks unique HTTP(S) destinations in maintained Markdown guidance and the active reference catalogue. It deliberately excludes `docs/evidence/**`: dated evidence preserves historical source observations and provenance, so old URLs in those records are not current recommendations or live availability commitments. Internal links in the evidence archive remain covered by repository validation.

- A definitive not-found or other confirmed client-error response is reported as broken.
- 401/403/405/408/425/429 responses, server errors, timeouts and connection failures are inconclusive. Authentication and method restrictions do not establish that a destination is dead.
- HEAD requests fall back to GET when a server does not support HEAD.
- The checker defaults to a 250-URL safety cap for direct/manual CLI use. The scheduled workflow explicitly raises the cap to 1,000 URLs, uses the maximum supported concurrency of 16, and has a 30-minute job limit. If maintained documentation exceeds 1,000 unique destinations, the scan fails closed and must be deliberately reviewed before raising the limit.
- Each generated JSON report is retained as a downloadable Actions artifact for 30 days, including when the check exits unsuccessfully after writing its report.
- This is a monitoring signal, not proof that every destination is permanently available.

## Lighthouse

The **Lighthouse baseline** workflow runs weekly and can be started manually. It audits the deployed GitHub Pages homepage in mobile and desktop modes and publishes category scores to the Actions job summary. The full JSON and HTML reports are uploaded as a downloadable Actions artifact for 30 days, including any report generated before a later step fails.

The first completed run is a measurement baseline only. Do not introduce score gates until repeated runs establish stable measurements and the team has reviewed the largest actionable opportunities. Lighthouse scores vary with the runner, network, browser and third-party resources.

A two-run comparison was reviewed on 16 December 2026; see [the repeat-run evidence note](evidence/2026-12-16/LIGHTHOUSE-REPEAT-RUN-REVIEW.md). The observed mobile performance score ranged from 92 to 100, and mobile Total Blocking Time ranged from 340 ms to 0 ms. This sample is too small to define reliable budgets. Keep Lighthouse informational and collect additional weekly observations before considering score thresholds or regression gates.

Neither workflow deploys the site or changes GitHub Pages.
