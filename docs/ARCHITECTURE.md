# Architecture and design guide

ForgeKit does not prescribe an architecture or technical stack. Architecture should emerge from the project's purpose, constraints, risks and expected evolution.

## Start with the problem

Before selecting components or patterns, document:

- Who uses the system and what outcomes they need.
- Core use cases and important user journeys.
- Data handled, sensitivity, ownership, retention and deletion requirements.
- Availability, latency, scale, resilience and recovery expectations.
- Security, privacy, regulatory and accessibility obligations.
- Budget, team experience, operational capacity and delivery constraints.
- External systems, integrations and portability requirements.

## Define boundaries

Describe the system in terms that match the problem. Depending on the project, boundaries may include user interfaces, APIs, domain services, background processing, data stores, external integrations and operational tooling. These are examples, not mandatory layers.

For each boundary, identify responsibility, inputs, outputs, trust level, failure modes, ownership and test strategy. Keep high-risk or privileged operations behind explicit authorization and validation boundaries.

## Choose the simplest sufficient design

- Prefer the simplest design that meets documented requirements.
- Introduce distributed systems, queues, caches, microservices or event-driven workflows only when there is a justified need.
- Separate domain rules from replaceable infrastructure where that separation has practical value.
- Design explicit contracts between components.
- Make failure handling, retries, idempotency and observability intentional.
- Record consequential trade-offs and rejected alternatives.

## Data and security

Document data models, sources of truth, consistency expectations, migrations, backup/restore, retention and deletion. Classify sensitive data. Minimize collection and access. Threat-model trust boundaries and external inputs.

## Architecture decisions

Use templates/decision-record.md for decisions that are costly to reverse or affect security, data, interfaces, reliability, platform choice or long-term operations. Keep decisions concise and revisit them when assumptions change.

## Validate the architecture

Check that the design can be implemented and operated by the actual team within the available budget and skill set. Validate risky assumptions with a small experiment or proof of concept before committing to a costly direction.
