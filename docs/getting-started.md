# Getting Started

Use this guide to set up GoalGetters v2 from a clean machine.

## Required Tools

- Windows 11 or current macOS/Linux.
- Git 2.49 or newer.
- Node.js 22.16 or newer.
- Corepack 0.32 or newer.
- pnpm 8.15.1. The repo pins this in `package.json`.
- VS Code or another TypeScript-capable editor.
- Expo account for development builds and later EAS builds.
- Supabase account for remote environments later. Phase 1 uses local migration files first.

Recommended mobile tooling:

- iPhone physical device for iOS testing.
- Expo development build, not Expo Go, for the production development path.
- Android Studio only when Android device/emulator testing starts.

## First Install

From the repo root:

```bash
pnpm install
pnpm check
pnpm test
```

Do not use `npm install` in this repo. The monorepo uses `pnpm` workspaces and `workspace:*` dependencies.

On Windows, `corepack enable` may fail with an `EPERM` error when it tries to write to `C:\Program Files\nodejs\pnpm`. If `pnpm --version` already works, ignore the Corepack error and continue with `pnpm install`.

The repo root is:

```text
C:\Users\deang\OneDrive\Documents\GitHub\Goal Getters - V2\goalgetters-v2
```

## Environment Files

Create local env files from the examples:

```bash
copy apps\api\.env.example apps\api\.env
copy apps\mobile\.env.example apps\mobile\.env
```

Never commit real `.env` files.

For the foundation stage, placeholder Supabase values are enough for type checks and unit tests. Running authenticated API behavior against real Supabase requires real project values.

## First Verification

Run:

```bash
pnpm check
pnpm test
pnpm --filter @goalgetters/api build
pnpm --filter @goalgetters/mobile exec expo export --platform web --clear
```

Expected result:

- TypeScript passes for all packages.
- Vitest passes for shared, API, and mobile tests.
- NestJS API compiles.
- Expo web export succeeds.

## View the App Locally

Start the mobile app from the repo root:

```bash
pnpm dev:mobile
```

When the Expo menu appears, press:

```text
w
```

This opens the web preview. The current verification screen should show:

```text
GoalGetters
Hello world. The v2 mobile app is running.
If you can read this, Expo web is rendering correctly.
```

If the browser still shows an old blank page, hard refresh with `Ctrl + F5`.

## View the API Docs

Start the API from the repo root:

```bash
pnpm --filter @goalgetters/shared build
pnpm dev:api
```

Then open:

```text
http://localhost:3000/api/docs
```

## Common Setup Problems

- `pnpm` is not recognized: run `corepack enable`, then retry.
- `corepack enable` fails with `EPERM`: use the already installed `pnpm` if `pnpm --version` works.
- `npm install` fails with `Unsupported URL Type "workspace:"`: use `pnpm install`; do not use npm in this repo.
- Workspace scripts fail with process spawn errors on Windows/OneDrive: rerun the command from a normal terminal with permissions to execute scripts.
- Expo web is blank: stop Expo with `Ctrl+C`, run `pnpm --filter @goalgetters/mobile exec expo export --platform web --clear`, then restart `pnpm dev:mobile` and press `w`.
- Expo dependency peer warnings: check [Mobile App](mobile.md). Do not blindly upgrade React Native outside the Expo SDK compatibility range.
