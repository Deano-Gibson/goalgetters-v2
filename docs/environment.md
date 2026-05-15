# Environment Variables

Environment variables are validated in `packages/config`.

## Rules

- Real secrets live only in local `.env` files or managed deployment secrets.
- `.env` files are ignored by git.
- `.env.example` files document required variables and safe placeholder values.
- Mobile variables must use the `EXPO_PUBLIC_` prefix only when they are safe for client exposure.
- Never expose Supabase service role credentials to the mobile app.

## API Variables

Defined in `apps/api/.env.example`.

```text
NODE_ENV=development
PORT=3000
SUPABASE_URL=https://example.supabase.co
SUPABASE_ANON_KEY=replace-me
SUPABASE_SERVICE_ROLE_KEY=replace-me
SUPABASE_JWT_SECRET=replace-me
```

Ownership:

- `SUPABASE_URL`: public Supabase project URL.
- `SUPABASE_ANON_KEY`: public anon key; safe for browser/mobile, but API also needs it for some client initialization paths.
- `SUPABASE_SERVICE_ROLE_KEY`: server-only privileged key. Never place this in mobile env.
- `SUPABASE_JWT_SECRET`: server-only JWT verification secret for Supabase Auth access tokens.

## Mobile Variables

Defined in `apps/mobile/.env.example`.

```text
EXPO_PUBLIC_API_BASE_URL=http://localhost:3000/api/v1
EXPO_PUBLIC_SUPABASE_URL=https://example.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=replace-me
```

Ownership:

- `EXPO_PUBLIC_API_BASE_URL`: backend API URL consumed by the mobile app.
- `EXPO_PUBLIC_SUPABASE_URL`: public Supabase project URL for auth.
- `EXPO_PUBLIC_SUPABASE_ANON_KEY`: public anon key for Supabase Auth client behavior.

## Validation

API validation:

```ts
parseApiEnv(process.env)
```

Mobile validation:

```ts
parseMobileEnv(process.env)
```

If a new env var is added, update:

- `packages/config/src/index.ts`
- the relevant `.env.example`
- this document
- deployment secret docs when deployment exists
