# Testing

Testing should scale with risk. Foundation tests are intentionally small but executable.

## Commands

Run all checks:

```bash
pnpm check
```

Run all tests:

```bash
pnpm test
```

Run API tests:

```bash
pnpm --filter @goalgetters/api test
```

Run mobile tests:

```bash
pnpm --filter @goalgetters/mobile test
```

Run shared package tests:

```bash
pnpm --filter @goalgetters/shared test
```

## Current Coverage

Shared:

- team creation schema validation;
- lineup formation contract;
- match event local-client-id requirement;
- matchday sync batch validation.

API:

- missing JWT rejection;
- valid JWT user attachment;
- team role ranking.

Mobile:

- required Expo public env validation.

## Required Backend Test Areas

As features are implemented, add tests for:

- auth/session verification;
- team membership permission checks;
- invite creation and redemption;
- player vs user separation;
- event creation;
- RSVP rules;
- lineup validation;
- match event idempotency;
- offline sync batch processing;
- stat derivation from match events.

## Required Mobile Test Areas

As features are implemented, add tests for:

- auth flow;
- team creation/join flow;
- event list and detail;
- RSVP state updates;
- lineup save state;
- offline queue persistence;
- retry-safe sync after reconnect;
- match event recorder flow.

## Acceptance Scenarios

Before v1 release, verify:

- coach creates a team and invite;
- player joins and RSVPs;
- coach creates a match;
- coach builds an 11-player lineup;
- coach records match events while offline;
- app reconnects and syncs without duplicates;
- backend recalculates stats;
- player can view events and RSVP but cannot edit roster, lineup, or match timeline.
