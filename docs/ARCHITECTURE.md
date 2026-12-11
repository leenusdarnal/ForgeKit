# Architecture principles

ForgeKit is a template and set of engineering conventions, not a prescriptive application framework.

## Application boundaries

- `src/routes`: route composition, server load functions, actions and endpoints.
- `src/lib`: reusable domain logic and UI components.
- Server-only modules: secrets, privileged APIs and database access.
- `drizzle/`: schema and migration files when Drizzle is adopted.
- `tests/`: unit, integration and browser tests.

Follow current SvelteKit conventions for server-only modules, load functions, form actions and endpoints. Keep validation at trust boundaries and avoid coupling route components directly to infrastructure.

## Optional integrations

Authentication, database, file storage, queues, payments and AI are opt-in. Add them only when requirements justify their cost and operational surface. Record security, data retention, migration and recovery decisions.
