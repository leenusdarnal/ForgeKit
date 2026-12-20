# Lighthouse repeat-run review

**Review date:** 16 December 2026  
**Scope:** two retained successful Lighthouse workflow runs auditing the deployed ForgeKit homepage in mobile and desktop modes.  
**Purpose:** determine whether the available observations justify explicit performance budgets.

## Sources

- [Workflow run #49297812047](https://github.com/leenusdarnal/ForgeKit/actions/runs/49297812047) — manual run, 14 December 2026.
- [Workflow run #49419594500](https://github.com/leenusdarnal/ForgeKit/actions/runs/49419594500) — scheduled run, 14 December 2026.
- Both runs' JSON and HTML artifacts were downloaded and inspected on 16 December 2026. Artifact names: `lighthouse-reports-16755859644` and `lighthouse-reports-16824630171`.

## Category scores

| Run | Device | Performance | Accessibility | Best practices | SEO |
|---|---|---:|---:|---:|---:|
| #49297812047 | Mobile | 92 | 100 | 96 | 100 |
| #49297812047 | Desktop | 100 | 100 | 96 | 100 |
| #49419594500 | Mobile | 100 | 100 | 100 | 100 |
| #49419594500 | Desktop | 100 | 100 | 100 | 100 |

## Key performance metrics

| Run | Device | FCP | LCP | TBT | CLS | Speed Index | Interactive |
|---|---|---:|---:|---:|---:|---:|---:|
| #49297812047 | Mobile | 1.0 s | 1.0 s | 340 ms | 0 | 1.4 s | 1.7 s |
| #49297812047 | Desktop | 0.2 s | 0.2 s | 0 ms | 0 | 0.3 s | 0.2 s |
| #49419594500 | Mobile | 1.0 s | 1.0 s | 0 ms | 0 | 1.0 s | 1.3 s |
| #49419594500 | Desktop | 0.3 s | 0.3 s | 0 ms | 0 | 0.3 s | 0.3 s |

## Interpretation

- Accessibility and SEO scored 100 in both observations and both device modes.
- Best-practices scores moved from 96 to 100 in both device modes.
- Mobile performance moved from 92 to 100; desktop performance was 100 in both observations.
- Mobile TBT moved from 340 ms to 0 ms. The other reported mobile metrics were comparatively stable in these two samples.
- These runs were performed on the same hosted workflow design but at different times. Two observations cannot characterize the distribution of normal runner, browser, network or third-party-resource variability.
- A perfect score in one run is not evidence that the system can reliably maintain that score under every run.

## Decision

Do not add score-based pull-request gates or claim stable Lighthouse budgets from this sample. Keep the weekly workflow informational. Collect a larger set of observations (at least several more weekly runs, with mobile and desktop kept separate), inspect outliers and actionable audits, and then choose conservative thresholds from the observed distribution. Prefer metric-level budgets tied to user experience over a single composite score when sufficient evidence exists.

This review is a two-run observational comparison, not a statistical performance study, independent accessibility certification, or guarantee of real-user Core Web Vitals.
