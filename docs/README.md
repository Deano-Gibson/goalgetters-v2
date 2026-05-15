# GoalGetters v2 Documentation

This directory is the source of truth for how GoalGetters v2 is built, run, tested, and operated.

## Start Here

- [Getting Started](getting-started.md): required tools, first install, and first verification.
- [Runbook](runbook.md): daily commands for API, mobile, checks, tests, and troubleshooting.
- [Environment Variables](environment.md): required local configuration and ownership rules.
- [Architecture](architecture.md): system boundaries, repo layout, and core rules.
- [API Contract](api-contract.md): REST route surface and contract expectations.
- [Database](database.md): Supabase migrations, schema rules, RLS, and sync constraints.
- [Mobile App](mobile.md): Expo development, local state, offline queue, and device notes.
- [Testing](testing.md): test strategy, command map, and minimum coverage expectations.
- [Production Readiness](production-readiness.md): release gates before real users.
- [Documentation Standard](documentation-standard.md): rules for keeping docs accurate.
- [Legacy v1 Reference](legacy-goalgetters-v1/README.md): copied Android reference material.

## Documentation Ownership

Docs must be updated in the same change as code when behavior changes. If implementation and docs disagree, treat it as a defect and fix one of them before merging.

## Current Project State

Foundation scaffold exists. The API and mobile apps are intentionally skeletal, but the repo already includes:

- pnpm workspace setup.
- Expo React Native mobile app shell.
- NestJS API shell with OpenAPI setup.
- Shared Zod schemas and TypeScript types.
- Supabase foundation migration.
- Initial tests for shared schemas, API auth guard behavior, API role ranking, and mobile env validation.
- Legacy Android reference bundle.
