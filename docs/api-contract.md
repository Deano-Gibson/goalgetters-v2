# API Contract

The NestJS API exposes versioned REST routes under:

```text
/api/v1
```

OpenAPI docs are served locally at:

```text
/api/docs
```

## Contract Rules

- OpenAPI generated from NestJS is the mobile contract.
- Request and response schemas should be backed by `packages/shared` where practical.
- Team-scoped endpoints require Supabase Auth plus team membership authorization.
- Writes should validate payload shape before business logic runs.
- Server-only credentials stay in the API.

## Route Surface

Auth and identity:

```http
POST /api/v1/auth/session
GET  /api/v1/me
```

Teams and invites:

```http
POST /api/v1/teams
GET  /api/v1/teams
GET  /api/v1/teams/:teamId

POST /api/v1/teams/:teamId/invites
POST /api/v1/invites/:code/join
```

Roster:

```http
GET  /api/v1/teams/:teamId/roster
POST /api/v1/teams/:teamId/players
```

Events, RSVP, attendance, lineup:

```http
GET  /api/v1/teams/:teamId/events
POST /api/v1/teams/:teamId/events
GET  /api/v1/events/:eventId

PUT  /api/v1/events/:eventId/rsvp
GET  /api/v1/events/:eventId/attendance

GET  /api/v1/events/:eventId/lineup
PUT  /api/v1/events/:eventId/lineup
```

Match events, sync, stats:

```http
GET  /api/v1/events/:eventId/match-events
POST /api/v1/events/:eventId/match-events
POST /api/v1/events/:eventId/match-events/batch

GET  /api/v1/teams/:teamId/stats

GET  /api/v1/sync/matchday/bootstrap?teamId=:teamId
POST /api/v1/sync/matchday/push
```

## Current Implementation Status

The route skeleton exists and validates some request bodies with shared Zod schemas. Persistence and full authorization lookups are future phase work.

## Adding or Changing Endpoints

When an endpoint changes, update:

- Controller and service code.
- Shared DTO/schema if the payload is part of the mobile contract.
- OpenAPI decorators as needed.
- Tests for validation, authorization, and expected response shape.
- This document.
