# Maintenance, Dependency Updates and Project Retirement

ForgeKit projects should remain maintainable after the initial release. This process is tool-neutral: choose automation and operational tools only after understanding the project's environment and risk.

## 1. Establish ownership and cadence

Every maintained project should record accountable project and technical owners, supported versions and environments, critical dependencies and services, security and operational contacts, review cadence and escalation route.

Set the cadence according to exposure and change rate. A small static site may need a lighter process than a public service handling personal or financial data. Do not schedule reviews that nobody owns.

## 2. Routine maintenance cycle

At each planned review:

1. Inspect open defects, incidents, support feedback and deferred work.
2. Review dependency, runtime, framework, build-action and platform updates.
3. Check security advisories, end-of-life notices, licensing changes and provider policy changes.
4. Review access, secrets, service accounts and privileged automation.
5. Inspect backup status, restore evidence, monitoring, costs and capacity where applicable.
6. Check external data sources, APIs and integrations for changed contracts or terms.
7. Prioritise updates by exposure, exploitability, impact, compatibility and operational risk.
8. Create a small update plan with tests, rollback and ownership.
9. Apply updates in focused changes; avoid bundling unrelated upgrades.
10. Run the project's quality gates and inspect the complete diff.
11. Record exact versions, evidence, accepted risks and next review date.

Use automated update proposals as inputs to review, not as automatic approval. Read release notes and migration guidance for major or security-sensitive updates.

## 3. Dependency and platform policy

For each important dependency or external service, record its purpose and owning team, current supported version or service tier, update mechanism and cadence, license and data-handling considerations, security advisory source, replacement or exit strategy, and last reviewed date.

Prioritise urgent remediation when an actively exploited or reachable vulnerability affects the deployed project. Distinguish production dependencies from development/test-only dependencies, but do not ignore development tools that can compromise source, CI or release artifacts.

Do not suppress an advisory simply to restore a green check. If a finding is not applicable, document why with evidence, scope, owner and expiry/review date.

## 4. Change and migration safety

Before a material update, inspect the current state and complete dependency diff; verify supported runtime and peer-version compatibility; read official migration notes; identify schema, data, API, cache and deployment impact; test on a representative non-production environment; preserve a recoverable backup where data may change; define rollback or forward-fix steps; and confirm observability and post-change checks.

After the update, verify actual behavior—not just package installation or compilation.

## 5. Operational review

For production projects, periodically check availability and user-impacting failures, performance and resource consumption, security alerts and suspicious access, backup completion and restore-test freshness, storage/compute/bandwidth and third-party costs, certificate/domain/token/key expiry, access permissions and dormant accounts, and incident actions and unresolved root causes.

Define thresholds and owners for alerts. Avoid collecting sensitive telemetry without a clear purpose and privacy review.

## 6. Project health and continuation decision

At a planned strategic review, choose one:

- **Continue:** the project remains useful and maintainable.
- **Invest:** new requirements or risk justify additional capacity.
- **Stabilise:** stop feature growth and focus on reliability, security and defects.
- **Archive:** stop active development but retain a clearly labelled, safe reference.
- **Retire:** decommission the project and its dependencies/data.

Record the decision, rationale, owner, date and conditions for revisiting it.

## 7. Retirement and decommissioning

### Plan

1. Identify users, stakeholders, owners, contractual obligations and dependent systems.
2. Define the end-of-service date and communication plan.
3. Inventory domains, DNS, certificates, hosting, databases, buckets, queues, scheduled jobs, CI/CD, integrations, billing and credentials.
4. Determine what data must be retained, exported, transferred or securely deleted.
5. Check legal, licensing, privacy, regulatory and records-retention requirements.
6. Prepare a rollback or service-restoration window where feasible.

### Execute

1. Announce the retirement and provide migration/export guidance.
2. Stop new writes or submissions where necessary.
3. Export required records and verify integrity and readability.
4. Transfer ownership of retained data, domains, documentation and intellectual property.
5. Disable public entry points and revoke or rotate credentials in a controlled order.
6. Remove scheduled jobs, webhooks, integrations and paid services that are no longer needed.
7. Delete or retain data according to the approved schedule; record evidence without retaining secrets or unnecessary personal data.
8. Archive the repository with a clear status, final version, support policy and successor location.
9. Verify that DNS, endpoints, background jobs and billing no longer create unintended exposure or cost.

### Close out

Record final commit/release and service end date; data disposition, approvals and evidence; confirmation that credentials, tokens, service accounts and access have been revoked; required records and backups retained securely; residual risks and historical contact; and updates to the project catalogue and handover/retirement record.

## 8. Required evidence

Use the maintenance-review and project-retirement templates. Link actual reports, change requests, tests, restore evidence and approvals. Do not state that data was deleted, access revoked or a service retired unless the action was completed and verified.
