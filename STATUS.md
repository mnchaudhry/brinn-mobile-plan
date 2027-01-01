# Status

Each step of `PLAN.md` section 12 is one PR into `dev`. Nothing is merged into `main`.

## Steps

| Step | State |
|---|---|
| 1. Clear and scaffold | Done |
| 2. Tokens and theme | Done |
| 3. Domain package | Done |
| 4. Data layer | Done |
| 5. Mascot and shared components | Done |
| 6. Onboarding and tab shell | Done |
| 7. Add sheet | Done |
| 8. Today and Task | Not started |
| 9. Plans and Goal | Not started |
| 10. Journal and Day | Not started |
| 11. People, Person, Person new | Not started |
| 12. Search | Not started |
| 13. Achievements, Settings, Appearance, Privacy, Lock | Not started |
| 14. Polish and test pass | Not started |

## Next

Step 8: Today and Task.

## Checks

| Check | Result |
|---|---|
| `pnpm typecheck:mobile` | Pass |
| `pnpm lint:mobile` (zero warnings) | Pass |
| `pnpm test:mobile` | Pass |
| Android emulator, Expo Go 54 | Add sheet: typing with the keyboard, recording, refused microphone, photo and file pickers opening (the pickers had nothing to choose). Gallery checked by eye: moods, shapes, colours, outfits, icons, controls. Onboarding: every control, sliders, dial, permission prompt, arrival on Today |

The gallery is at `/gallery` and exists in development builds only.

## Not checked

- iOS: no Xcode on the build machine, so nothing has run on iOS.
- Android release build: no Gradle or EAS build was run.

## Notes

- PR 5 was merged with a failing typecheck: typed routes are generated only after the dev server runs, and the header linked to screens that did not exist yet. PR 6 adds those routes and the check passes again.
- Expo Go shows a notice that remote push is not supported there. The app uses local notifications only.
- The Android manifest no longer asks for the camera, writing contacts or drawing over other apps. Photos come from the system picker.
- `google-services.json` was already absent from `app.json`.

## Additions to the plan's entities

The boards draw a few things the field list in section 5 has no place for. These fields were added so they come from data and not from screen code:

- `Goal.unit`: "run" or "night", for "Four runs" and "Three nights".
- `Person.highlight` and `Person.lately`: the short line on a person's card ("Likes cake after good news") and on their row ("Had you over on Sunday"). Screens fall back to facts when they are empty.
- `Settings.avatarUri`: the picture chosen in Settings.
- `restoreEntry` action: the delete sheet on a day draws an Undo button.

`exportData` leaves out the words of locked pages unless it is called with `includeLocked`.

## Choices made while building

- The sample voice note has no sound file, so its play button runs for six seconds without audio. Notes recorded in the app play for real.
- Icons, outfits and pictures are generated from the boards as plain path data and drawn by one component.
- The board has no saved state inside the add sheet: saving closes it, the mascot smiles, and Today shows the "Written today" card.
- A file chip shows the file size. The board shows "2 pages", which the system picker does not report.

## Questions for the owner

1. Is the old app (`com.brinn.mobile`) live on Play Store?
2. Should the old push setup be removed for good? Local notifications do not need it.
3. Should sample data stay in the first store build, or must it start empty?

## Copy written here, not taken from a board

| Where | Text |
|---|---|
| Morning notification | Take a look at your day |
| Evening notification | Want to write about today? |
| Daily reminder in Settings, under the button | Tap a chosen time again to stop it |
| Meet and Remind when opened from Settings, button | Save |
| Add sheet, microphone refused | I can’t hear you yet. The microphone is off for Brinn. Turn it on in your phone’s settings, or type instead. (buttons: Open settings, Type instead) |
| Add sheet, adding to another day | Goes on the page for 24 January |
