# Deeper verification methods comparative source review — 20 December 2026

## Decision summary

**ForgeKit fit:** High (4/5) for property-based testing, consumer/provider contract testing and mutation testing as optional methods. **Disposition:** adapt their language-neutral principles into ForgeKit Quality Gates; keep Hypothesis, Pact libraries/Broker and Stryker as reference-only implementations. No package, broker, service or runtime was installed or executed.

These methods address different failure classes:

- **Property-based testing** explores an input space against explicit invariants, shrinks failures and can generate stateful action sequences.
- **Contract testing** checks concrete consumer/provider interactions and a verification loop across service boundaries.
- **Mutation testing** tests whether the test suite detects plausible behavior changes in the implementation.

None replaces example-based unit tests, provider functional tests, end-to-end workflows, performance tests or independent quality review. A coverage or mutation score is not proof of correctness.

## Sources and identity

| Source | Pinned source/release | Licence and review scope |
|---|---|---|
| [HypothesisWorks/hypothesis](https://github.com/HypothesisWorks/hypothesis) | main `446ed4f00e18c003aeb0883e8d507e3bf7bfaedc`; latest observed release v6.177.1 (17 Dec 2026) | MPL-2.0; README, LICENSE, pyproject, stateful/replay/flakiness docs |
| [Pact Docs](https://docs.pact.io/) | Introduction last updated 2 Dec 2026 | Official docs for contract concepts, consumer/provider tests, provider verification, broker and FAQ |
| [Pact specification repository](https://github.com/pact-foundation/pact-specification) | main `2746817263962c3c470e2f16157153eb78c299bd` | MIT; last commit 25 May 2023, unsigned; used as a historical matching/specification reference, not current implementation guidance |
| [StrykerJS](https://github.com/stryker-mutator/stryker-js) | main `1e0289ad6735bfdcc353e1ab4e89077b178eec0d`; latest observed release v10.2.0 (18 Dec 2026) | Apache-2.0; README, package.json, CI/mutation workflows and official mutant-state, metrics, equivalent-mutant, incremental and in-place docs |

GitHub reports the Hypothesis main commit signature verified; the StrykerJS and Pact specification commits are unsigned. Latest GitHub releases for Hypothesis and Stryker are marked immutable=false and have no release assets. Registry artifact provenance and source-to-package correspondence were not independently verified.

## 1. Property-based testing — Hypothesis

Hypothesis generates many inputs from strategies and checks properties/invariants rather than only fixed examples. Its shrinking process reduces a failing generated input to a simpler counterexample. Stateful testing extends this from generated values to generated sequences of actions, which is useful when bugs depend on operation order or state transitions.

Failure handling is part of the method: Hypothesis stores failures in an example database and replays them later, but its documentation says that database entries can be invalidated by changes to the test or library version. Important failures should become explicit examples in the test itself; the opaque reproduce-failure blob is intended as a temporary debugging aid and is not stable across versions. Hypothesis also detects flaky tests because replaying the same input must reproduce the same result.

### Implementation and supply-chain boundary

The reviewed package requires Python >=3.11, builds a Rust native extension through maturin, and has a sortedcontainers runtime dependency; optional extras add larger stacks for data, frameworks, fuzzing and other integrations. The root code licence is MPL-2.0. No root SECURITY.md was present in the reviewed tree. No package, optional extra or native extension was installed or executed.

### ForgeKit adaptation

Add a method-neutral prompt to state invariants, generate boundary/invalid/stateful cases, shrink failures and preserve important discoveries as explicit regression cases. Do not prescribe Hypothesis to non-Python projects or rely on a generated-example cache as the only regression evidence.

## 2. Consumer/provider contract testing — Pact

The current Pact documentation describes code-first consumer-driven contracts. Consumer tests generate a contract from the requests and minimal responses that the consumer actually uses. Provider verification replays those interactions against a locally running provider, sets up explicit provider states and publishes verification results. A Pact Broker shares contracts and results so deployment decisions can check compatibility of the versions being released.

The distinction from schema testing matters: a Pact is a collection of concrete interaction examples, not a static schema of every possible resource state. Pact's FAQ says it is not a performance/load-testing tool, not a substitute for provider functional testing, and is less suited to public APIs with many unknown consumers. It also emphasizes that contracts do not remove the need for collaboration between consumer and provider teams.

The current official introduction was updated 2 Dec 2026. The separate pact-specification GitHub repository's main branch has not been updated since 25 May 2023 and is unsigned; its README describes cross-language matching consistency and its implementation guidance refers to the Rust FFI core. We therefore use current Pact Docs as the primary workflow reference and treat the old specification repository as historical supporting material.

### ForgeKit adaptation

Add a decision rule: use contract tests when the consumer/provider relationship is known and both sides can collaborate; generate contracts from consumer tests; verify them against the provider locally in CI; publish results; and check the versions relevant to deployment. Keep functional, end-to-end and performance checks where those answer different questions. Do not mandate Pact or a broker for every API.

## 3. Mutation testing — StrykerJS

Mutation testing introduces plausible changes to production code and reruns tests. A killed mutant shows that a test detected the change; a surviving mutant may expose a missing assertion or boundary case. No-coverage, timeout, runtime/compile error, ignored and equivalent mutants need separate handling.

Important caveats from the official documentation:

- Equivalent mutants may behave identically to the original program and cannot always be automatically detected or killed. Stryker's docs describe manual review and explicitly caution against chasing 100%.
- The metric denominator depends on which mutant states are counted. Stryker's metrics page distinguishes valid, invalid, ignored, pending, killed, survived, no-coverage and timeout states; report the underlying counts rather than comparing headline percentages across tools or versions.
- The official FAQ and mutant-metrics page state different score denominators (total mutants versus valid mutants). This reinforces the need to report raw state counts and cite the exact versioned metric definition rather than comparing headline scores.
- Incremental mode reuses previous mutant results. Its own documentation lists blind spots: changes to dependencies, environment, configuration or files outside the mutated/test set may not invalidate results. A full run is still needed after relevant non-code changes.
- Stryker defaults to a temporary copy; its optional in-place mode overwrites project files and restores them from a temporary copy. Avoid in-place mode unless a specific toolchain requires it and a clean worktree/restore process is verified.

The reviewed StrykerJS monorepo requires Node.js >=22 and pnpm 11.5.1, includes many runner/plugin packages and has a large development dependency surface. Root licence is Apache-2.0; no root SECURITY.md was present in the reviewed tree. Main head is unsigned; latest observed release v10.2.0 was published 18 Dec 2026, marked immutable=false, with no release assets. No package or plugin was installed or executed.

### ForgeKit adaptation

Use mutation testing selectively on critical logic to test assertion sensitivity. Review surviving and equivalent mutants; do not establish a universal mutation-score gate. Keep the methodology independent of Stryker and language-specific.

## Method selection matrix

| Risk or problem | Suitable method | Important limit |
|---|---|---|
| Complex input space, parsers, serialization, numerical boundaries | Property-based testing | Requires a stated invariant and reproducible inputs; generated examples alone do not prove all inputs |
| State transitions and operation sequences | Stateful property-based tests | Use only when order/state is part of the behavior; isolate external state |
| Known consumer/provider integration | Contract testing | Concrete interactions only; not full schema, provider functionality, load or all user journeys |
| High-risk logic where test assertions may be weak | Targeted mutation testing | Equivalent mutants, invalid states and language/tool-specific operators distort scores |

## ForgeKit changes made

- Added optional property-based, consumer/provider contract and mutation-testing guidance to `docs/QUALITY-GATES.md`.
- Updated the existing Stryker source assessments and added current official Hypothesis and Pact documentation records.
- Updated the active catalogue to 600 unique records, 603 input rows and 153 active URLs.
- Kept all upstream frameworks, plugins, brokers and hosted services reference-only.

## Limitations

No property-based test, Pact consumer/provider test, Broker interaction, mutation run, framework installation, artifact-provenance verification or cross-language conformance test was performed. The report assesses methods and public documentation, not a project's actual test suite or the quality of any third-party release artifact.

## Primary sources

- [Hypothesis repository](https://github.com/HypothesisWorks/hypothesis), [replaying failures](https://hypothesis.readthedocs.io/en/latest/tutorial/replaying-failures.html), [stateful testing](https://hypothesis.readthedocs.io/en/latest/stateful.html), and [flaky tests](https://hypothesis.readthedocs.io/en/latest/tutorial/flaky.html).
- [Pact introduction](https://docs.pact.io/), [how Pact works](https://docs.pact.io/getting_started/how_pact_works), [provider verification](https://docs.pact.io/getting_started/verifying_pacts), [Broker overview](https://docs.pact.io/pact_broker/overview), and [FAQ](https://docs.pact.io/faq).
- [StrykerJS repository](https://github.com/stryker-mutator/stryker-js), [mutation testing](https://stryker-mutator.io/docs/), [FAQ metric formula](https://stryker-mutator.io/docs/General/faq/), [mutant states and metrics](https://stryker-mutator.io/docs/mutation-testing-elements/mutant-states-and-metrics/), [equivalent mutants](https://stryker-mutator.io/docs/mutation-testing-elements/equivalent-mutants/), and [incremental mode](https://stryker-mutator.io/docs/stryker-js/incremental/).
