# Status

Each step of `PLAN.md` section 12 is one PR into `dev`. Nothing is merged into `main`.

## Steps

| Step | State |
|---|---|
| 1. Clear and scaffold | Done |
| 2 to 14 | Not started |

## Next

Step 2: `@brinn/tokens` and the theme.

## Checks

| Check | Result |
|---|---|
| `pnpm typecheck:mobile` | Pass |
| `pnpm lint:mobile` (zero warnings) | Pass |
| `pnpm test:mobile` | Pass |

## Not checked

- iOS: no Xcode on the build machine, so nothing has run on iOS.
- Android release build: no Gradle or EAS build was run.

## Notes

- The Android manifest no longer asks for the camera, writing contacts or drawing over other apps. Photos come from the system picker.
- `google-services.json` was already absent from `app.json`.

## Questions for the owner

1. Is the old app (`com.brinn.mobile`) live on Play Store?
2. Should the old push setup be removed for good? Local notifications do not need it.
3. Should sample data stay in the first store build, or must it start empty?
