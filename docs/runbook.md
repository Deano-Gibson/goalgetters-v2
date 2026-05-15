# Runbook

Daily commands for local development.

## Install Dependencies

```bash
pnpm install
```

Use pnpm from the repo root. Do not run `npm install` or `yarn install`.

This repo uses `.npmrc` with:

```text
node-linker=hoisted
```

That is intentional. Expo Metro on Windows needs hoisted dependency resolution in this pnpm monorepo.

## Run the API

```bash
pnpm --filter @goalgetters/shared build
pnpm dev:api
```

Default API base URL:

```text
http://localhost:3000/api/v1
```

OpenAPI docs are mounted at:

```text
http://localhost:3000/api/docs
```

The API requires `apps/api/.env` for real Supabase-backed auth behavior.

## Run the Mobile App

```bash
pnpm dev:mobile
```

When the Expo menu appears, press:

```text
w
```

This opens the web preview. The current verification page should show `GoalGetters` and `Hello world. The v2 mobile app is running.`

If the browser is stale or blank, hard refresh with `Ctrl + F5`.

This starts Expo in development-build mode. The production path is Expo development builds and EAS/TestFlight, not Expo Go.

## Type Check

```bash
pnpm check
```

This runs package-level type checks across the workspace.

## Run Tests

```bash
pnpm test
```

Current test coverage includes:

- Shared schema validation.
- API Supabase JWT guard behavior.
- API team role ranking.
- Mobile environment validation.

## Build

Build all packages:

```bash
pnpm build
```

Build the API only:

```bash
pnpm --filter @goalgetters/api build
```

Build shared packages:

```bash
pnpm --filter @goalgetters/shared build
pnpm --filter @goalgetters/config build
pnpm --filter @goalgetters/database build
```

Avoid treating `expo export` as the main mobile production check until the mobile app has final assets and EAS configuration.

Verify web bundling:

```bash
pnpm --filter @goalgetters/mobile exec expo export --platform web --clear
```

## Troubleshooting Local Viewing

If `pnpm dev:mobile` works but web is blank:

```bash
pnpm --filter @goalgetters/mobile exec expo export --platform web --clear
pnpm dev:mobile
```

Then press `w` in the Expo terminal and hard refresh the browser with `Ctrl + F5`.

If `npm install` was run by mistake and the workspace is broken:

```bash
pnpm install
pnpm check
```

Do not keep an npm-generated lockfile if one appears.

## Clean Local Outputs

Generated outputs such as `dist/`, coverage, Expo caches, and TypeScript build info are ignored. Prefer deleting only generated directories for the package you are debugging.

Do not delete source files, migrations, or the legacy reference bundle during cleanup.
