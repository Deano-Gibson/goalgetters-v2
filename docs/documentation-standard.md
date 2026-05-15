# Documentation Standard

Docs are product infrastructure. They are not optional notes.

## Source of Truth

The `docs/` directory is the source of truth for:

- setup;
- commands;
- dependencies;
- architecture;
- environment variables;
- database schema and migration workflow;
- API contract;
- mobile development workflow;
- testing;
- production readiness.

## Change Rule

Any code change that affects behavior must update docs in the same change.

Examples:

- New env var: update `.env.example`, `packages/config`, and [Environment Variables](environment.md).
- New endpoint: update controller/service, shared schema, OpenAPI metadata, tests, and [API Contract](api-contract.md).
- New table or column: add migration and update [Database](database.md).
- New command: update [Runbook](runbook.md).
- New mobile workflow: update [Mobile App](mobile.md).
- New release/deploy step: update [Production Readiness](production-readiness.md).

## Documentation Quality Bar

Good docs must answer:

- What is this?
- Why does it exist?
- How do I run it?
- How do I test it?
- What can break?
- Where is the source of truth?

## Avoid

- undocumented scripts;
- hidden local setup;
- stale screenshots;
- undocumented env vars;
- copying implementation details from legacy v1 without explaining how they apply to v2;
- docs that describe future behavior as if it already exists.

## Review Checklist

Before merging meaningful work, verify:

- relevant docs are updated;
- commands in docs match `package.json`;
- env docs match `.env.example`;
- API docs match route behavior;
- database docs match migrations;
- test docs match available tests.
