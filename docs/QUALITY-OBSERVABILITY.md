# Quality observability

ForgeKit keeps measurement-sensitive quality signals outside required pull-request CI. Informational measurements can support maintenance decisions, but they do not block ordinary contributions or prove that a system is healthy. See [Quality Gates](QUALITY-GATES.md) for the distinction between baseline, conditional, optional and informational checks. The former external URL monitors have been retired with the public source directory; historical assessments remain in the evidence archive.

## Lighthouse

The **Lighthouse baseline** workflow runs weekly and can be started manually. It audits the deployed GitHub Pages homepage in mobile and desktop modes and publishes category scores to the Actions job summary. The full JSON and HTML reports are uploaded as a downloadable Actions artifact for 30 days, including any report generated before a later step fails.

The first completed run is a measurement baseline only. Do not introduce score gates until repeated runs establish stable measurements and the team has reviewed the largest actionable opportunities. Lighthouse scores vary with the runner, network, browser and third-party resources.

A two-run comparison was reviewed on 16 December 2026; see [the repeat-run evidence note](evidence/2026-12-16/LIGHTHOUSE-REPEAT-RUN-REVIEW.md). The observed mobile performance score ranged from 92 to 100, and mobile Total Blocking Time ranged from 340 ms to 0 ms. This sample is too small to define reliable budgets. Keep Lighthouse informational and collect additional weekly observations before considering score thresholds or regression gates.

The Lighthouse workflow does not deploy the site or change GitHub Pages.
