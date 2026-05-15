# Database

Supabase Postgres is the durable source of truth.

## Migration Location

Migrations live in:

```text
packages/database/supabase/migrations/
```

Current foundation migration:

```text
20260515170000_foundation_schema.sql
```

## Foundation Tables

- `users`
- `teams`
- `team_memberships`
- `team_invites`
- `seasons`
- `players`
- `player_profiles`
- `events`
- `match_details`
- `event_rsvps`
- `event_attendance`
- `lineups`
- `lineup_slots`
- `match_events`
- `player_stat_snapshots`
- `team_stat_snapshots`
- `sync_devices`
- `sync_batches`

## Modeling Rules

- `users` reference Supabase Auth identities.
- `players` are roster participants and may or may not have a linked user account.
- Every team should have at least one active season once team creation is fully implemented.
- Match data extends generic events through `match_details`.
- Match events are append-only. Corrections use `correction_of_event_id`; deletion uses `deleted_at`.
- Stats are derived snapshots, not manually edited product data.

## Offline Match Event Idempotency

Offline retries dedupe with:

```text
event_id + created_by_user_id + local_client_id
```

The migration enforces this with a unique constraint on `match_events`.

## RLS

RLS is enabled on all foundation tables as defense-in-depth.

Business authorization still belongs in the API. RLS policies should mirror the product access model once the API behavior is implemented.

## Schema Change Rules

When changing schema:

- Add a new migration; do not edit an applied migration after it has been shared.
- Update `packages/shared` schemas if API/mobile payloads change.
- Update generated DB types when Supabase type generation is introduced.
- Update tests that depend on schema behavior.
- Update this document.

## Local Supabase

Remote Supabase linking is intentionally deferred. When local Supabase CLI workflow is added, document:

- required CLI version;
- `supabase start`;
- migration apply/reset commands;
- seed workflow;
- type generation command.
