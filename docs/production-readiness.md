# Production Readiness

This project is not production-ready yet. This document defines what must exist before real users.

## Required Before Private Beta

- Real Supabase project linked to environments.
- Auth flow implemented end to end.
- API persistence layer implemented with service-role credentials server-side only.
- Team membership authorization enforced by database lookup.
- RLS policies reviewed and tested.
- OpenAPI generated and consumed by mobile client tooling.
- Mobile development build running on physical iPhone.
- Crash/error logging selected and configured.
- Seed or fixture path for test teams.
- CI runs `pnpm check`, `pnpm test`, and API build.

## Required Before Production

- EAS build profiles for development, preview, and production.
- TestFlight release process documented.
- Database backup and migration rollback process documented.
- Environment secret ownership documented.
- API deployment target documented.
- Observability for API errors and mobile crashes.
- Rate limiting or abuse protection for invite and auth-adjacent endpoints.
- Security review of RLS, service role usage, and JWT validation.
- Offline sync conflict behavior tested on real devices.

## Release Gates

No production release without:

- passing CI;
- migration reviewed;
- API contract reviewed;
- mobile smoke test on physical iPhone;
- documented rollback plan;
- docs updated for changed behavior.
