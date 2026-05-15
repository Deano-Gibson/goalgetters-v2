# Mobile App

The mobile app is an Expo React Native app under:

```text
apps/mobile
```

## Development Path

- Use Expo development builds for real development.
- Do not treat Expo Go as the production path.
- Windows development is supported.
- iOS builds run through EAS and physical iPhone/TestFlight.
- Android is supported later through Expo/React Native compatibility.

## Run

```bash
pnpm dev:mobile
```

When the Expo menu appears, press:

```text
w
```

This opens the browser web preview. The current verification screen should render:

```text
GoalGetters
Hello world. The v2 mobile app is running.
```

## Current App Shell

The foundation shell includes:

- plain Expo `App.tsx` entry through `index.js`.
- Expo web verification screen.
- mobile env validation.
- SQLite dependency for native matchday queue work.

Expo Router was removed from the initial startup path because Metro had Windows/pnpm virtual-store resolution issues in the first scaffold. Reintroduce routing when real screens are added, and verify with web export before relying on it.

## Web Preview Dependencies

The mobile workspace includes direct web/runtime dependencies required by Expo web under pnpm:

- `react-dom`
- `react-native-web`
- `@expo/metro-runtime`
- `@babel/runtime`
- `expo-modules-core`
- `styleq`

The repo also uses `.npmrc` with `node-linker=hoisted`. Do not remove it without re-verifying Expo web and native bundling.

## State Rules

- React Query owns API/server state.
- SQLite owns matchday cache and offline action queue.
- Zustand or Redux Toolkit may own local UI/session state.
- Mobile must not become the source of truth for team, event, lineup, or stats data.

## Offline Queue

Current foundation file:

```text
apps/mobile/src/offline/useOfflineQueue.ts
```

Long-term queue requirements:

- Persist queued actions in SQLite.
- Include `local_client_id` on retry-safe actions.
- Preserve `client_created_at`.
- Push actions through `/api/v1/sync/matchday/push`.
- Rehydrate current matchday state through `/api/v1/sync/matchday/bootstrap`.
- Avoid duplicate match events after reconnect.

## Expo Compatibility

Use package versions compatible with the selected Expo SDK. Do not upgrade React Native or navigation dependencies independently unless Expo compatibility is checked first.

Current known warning:

- `react-native-screens` may report a peer warning through dependency resolution. Treat this as an Expo compatibility item before mobile feature work deepens.

## Web Troubleshooting

If the browser is blank:

1. Stop Expo with `Ctrl+C`.
2. Run:

   ```bash
   pnpm --filter @goalgetters/mobile exec expo export --platform web --clear
   ```

3. Fix any bundling error shown there.
4. Restart:

   ```bash
   pnpm dev:mobile
   ```

5. Press `w` in the Expo terminal.
6. Hard refresh the browser with `Ctrl + F5`.
