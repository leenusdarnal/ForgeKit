# Lighthouse deployment snapshot

**Audit date:** 23 December 2026  
**Target:** deployed ForgeKit documentation homepage  
**Lighthouse version:** 13.8.0  
**Scope:** one Browserless navigation audit in each device profile; mobile and desktop results are separate single-run observations.

## Category scores

| Device | Performance | Accessibility | Best practices | SEO |
|---|---:|---:|---:|---:|
| Mobile | 100 | 100 | 100 | 100 |
| Desktop | 100 | 100 | 100 | 100 |

## Lab metrics

| Metric | Mobile | Desktop |
|---|---:|---:|
| First Contentful Paint | 0.9 s | 0.3 s |
| Largest Contentful Paint | 0.9 s | 0.3 s |
| Total Blocking Time | 0 ms | 0 ms |
| Cumulative Layout Shift | 0 | 0 |
| Speed Index | 0.9 s | 0.4 s |
| Initial server response | Not reported | 140 ms |
| Total transfer size | Not reported | 73 KiB |

INP is not measured by this navigation audit; TBT is only a responsiveness proxy.

## Remaining desktop opportunities

The desktop report retained three diagnostic opportunities despite a Performance score of 100:

- Cache lifetimes: estimated savings of approximately 62 KiB.
- Review the network dependency tree for avoidable critical request chains.
- Review render-blocking requests.

These are Lighthouse diagnostic observations, not proof that the site has a user-visible performance defect. The report's mobile summary also listed a maximum potential FID estimate of 130 ms; this is not a measured INP value.

## Interpretation and decision

- Both device profiles scored 100 in Performance, Accessibility, Best Practices and SEO in this run.
- Both profiles reported zero TBT and zero CLS.
- The measured FCP, LCP and Speed Index were lower in the desktop profile than the mobile profile, as expected from their different emulation conditions.
- These are single navigation audits, not a repeatability study, production load test, field Core Web Vitals report or accessibility certification.
- Do not create score-based CI gates or performance budgets from this snapshot. Keep the earlier decision to collect more comparable observations before setting thresholds.
- Do not make further optimization changes solely to eliminate low-impact diagnostic opportunities while category scores and lab metrics remain strong. Reassess if repeated audits or field data show a consistent issue.

This snapshot supplements, but does not replace, the two-run historical review in `2026-12-16/LIGHTHOUSE-REPEAT-RUN-REVIEW.md`.
