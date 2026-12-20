# Technology and stack selection

ForgeKit is language-agnostic. Select technologies from project requirements and evidence, not from a fixed stack or personal habit.

## 1. Define constraints first

Record:
- required features and interfaces;
- expected users, workload, scale and growth;
- target environments and devices;
- data types, sensitivity, volume and consistency needs;
- availability, latency, security and compliance expectations;
- team expertise and hiring/maintenance realities;
- budget, delivery timeline and operational capacity;
- licensing, portability and vendor-lock-in constraints.

## 2. Compare realistic options

Use a short decision matrix. Score only criteria that matter to the project. Explain weights and evidence; do not create false precision.

Consider:
- ecosystem maturity and maintenance activity;
- documentation quality and version stability;
- security track record and update cadence;
- performance under the expected workload;
- testability, debuggability and observability;
- deployment complexity and operational burden;
- total cost at realistic usage levels;
- migration and exit cost;
- accessibility and internationalization support where relevant.

## 3. Choose by layer only when needed

Potential choices include programming language, runtime, framework, user interface, API style, data store, messaging, identity, hosting, storage, observability and CI/CD. Not every project needs a separate technology for each layer.

Avoid selecting tools before the requirement exists. Prefer fewer well-understood components over a collection of fashionable services.

## 4. Verify before committing

Check official documentation for supported versions, compatibility, licensing, release cadence, deprecations, security advisories, operational limits and migration paths. Build a small proof of concept for high-risk unknowns.

Record important decisions with templates/decision-record.md.

## 5. Revisit when assumptions change

Re-evaluate a choice when scale, data sensitivity, compliance, team capability, cost or platform constraints change materially. Do not migrate merely because a newer technology is popular.
