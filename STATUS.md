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
| 8. Today and Task | Done |
| 9. Plans and Goal | Done |
| 10. Journal and Day | Done |
| 11. People, Person, Person new | Done |
| 12. Search | Done |
| 13. Achievements, Settings, Appearance, Privacy, Lock | Done |
| 14. Polish and test pass | Not started |

## Next

Step 14: Polish and test pass.

## Checks

| Check | Result |
|---|---|
| `pnpm typecheck:mobile` | Pass |
| `pnpm lint:mobile` (zero warnings) | Pass |
| `pnpm test:mobile` | Pass |
| Android emulator, Expo Go 54 | Settings, Achievements, Appearance, Privacy and data, Lock|Looks match the boards. Lock turned on with a PIN, cold start locked, Back and links do not get past it, 30 seconds away stays open, a minute away locks. Download opens the share sheet. Delete everything lands on the first screen with default settings. Developer menu reset and empty Search: empty, results, filters, no result, and Back from a result. People, Mum's page and Person new against the boards. Journal: calendar and memories. Day: written, menu, editor, empty, ahead; locking and opening a page with the emulator's PIN. Plans: scrolled through every section. Goal: form with keyboard. Today: days ahead, week strip, people cards, adding a plan. Task: detail, change sheet, new task. Add sheet: typing with the keyboard, recording, refused microphone, photo and file pickers opening (the pickers had nothing to choose). Gallery checked by eye: moods, shapes, colours, outfits, icons, controls. Onboarding: every control, sliders, dial, permission prompt, arrival on Today |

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
- Add a plan is drawn on days ahead but its form is not. It opens the add sheet for that date and saves a plan without a time.
- The task sheet draws a reminder time but no way to change it. Two small arrows move it by fifteen minutes. Place and After are text you can edit.
- Task reminders are saved and shown, but no phone notification is scheduled for them.
- The birthday row says "Wish Mum happy birthday"; the board says "Wish her", which would need to know a pronoun.
- Small things also lists tasks for later days that have no steps, so a task made for tomorrow can be found. Tasks for today without steps are on Today, as drawn.
- "Maybe a run" has one note in the data ("Your fifth since the 14th", from Today). Plans draws "After work", and "Reminder on" for the rent where Today says "A reminder".
- A plan opens its task, else its person, else its day. The board sends "Maybe a run" to the goal form.
- A locked page opens only while you stay on it. Leaving the page or sending the app to the background locks it again.
- "Use my passcode" opens the same system prompt as Face ID. The system offers the passcode there; neither platform lets an app skip straight to it.
- People on a day show a short fact ("Birthday on Saturday", "Friend"). The board's "Her birthday is on Saturday" and "Friend. She cooked" need a pronoun and notes about one day.
- The Journal calendar shows the current month only, as drawn. Older pages are in "Your memories".
- The delete sheet says "What I learned from it stays, unless you remove it from What I know about you", as drawn. That screen does not exist in this phase.
- "Lately" on a person is made from the journal: the day's own title, and the sentence that names them. The board's hand-written lines for Mum ("Her old garden", "Dinner at hers") differ from the titles the Journal board gives the same days.
- Add someone: the plus (or Return with nothing typed) opens the empty form; typing a name and Add adds them at once.
- Message and Call are hidden for a person with no phone number.
- A gift idea opens the newest day that mentions it. If no day does, the row has no arrow.
- Search has no questions, chats, reports or locked items to look through in this phase, so those parts of the prototype are left out.
- A recent search is kept when a result is opened or Search is pressed, up to six, for as long as the app runs. They go when the data is cleared.
- Search: the Gift ideas tile opens the first person with gift ideas, Photos the newest day with a photo, and a goal opens Plans, because none of those has its own screen.
- Search circles show people in the order they were added; the board puts Mum before Bilal.
- "Thought of you" and "All set" show the progress stored with the sample data. This phase has nothing that works them out again.
- The download is one JSON file. Photos, files and voice notes are named in it but are not inside it.
- The lock row is hidden, and the lock opens by itself, on a phone with no passcode, because nothing could open it again. Turning the lock off does not ask first. The app switcher preview is not hidden while Brinn is locked.
- The lock screen and a locked page show "Use my passcode" only when the phone also has a face or a fingerprint.
- Achievement pictures use square crops, because react-native-svg on Android moves a picture whose view box is not square and does not start at zero.

## Questions for the owner

1. Is the old app (`com.brinn.mobile`) live on Play Store?
2. Should the old push setup be removed for good? Local notifications do not need it.
3. Should sample data stay in the first store build, or must it start empty?
4. The new task form is not drawn (section 15). It was built as the title field plus the "Change this" controls. Is it right?
5. Should a task reminder at a time send a phone notification? The plan only describes the daily ones.
6. "All goals" and the goal cards open the new goal form, as drawn. Do you want a list of goals, and a way to check in on one?
7. The Journal calendar has no way to an earlier month. Should it?
8. A phone number and a birthday can only come from a contact: the form has no field for them, and what you type in "Anything I should know?" is kept as written. Is that enough?
9. Locked pages in the download: it asks for the phone lock and includes them. If the check fails it leaves their words out and says so. Is that right?

## Copy written here, not taken from a board

| Where | Text |
|---|---|
| Morning notification | Take a look at your day |
| Evening notification | Want to write about today? |
| Daily reminder in Settings, under the button | Tap a chosen time again to stop it |
| Meet and Remind when opened from Settings, button | Save |
| Add sheet, microphone refused | I can’t hear you yet. The microphone is off for Brinn. Turn it on in your phone’s settings, or type instead. (buttons: Open settings, Type instead) |
| Add sheet, adding to another day | Goes on the page for 24 January |
| New task form | New task / What do you need to do? |
| Add sheet for a day ahead | Add a plan / For Wednesday 27 January |
| Task with no reminder | No reminder / Tap to add one |
| Task already done | Not done yet |
| Task that no longer exists | This task isn’t here any more. / See your plans |
| Empty Today | Nothing for today yet. / Add something |
| No goals | No goals yet. / Add a goal |
| Goal with no check-ins | Not started yet |
| All steps of a task ticked | All steps done |
| Plans in this month but after this week | Later this month |
| No memories | Nothing written yet. / Write something |
| Locking a page on a phone with no passcode | Set a passcode on your phone first. It is what opens a locked page. |
| Unlock refused | That didn’t work. Try again. |
| Unlock on a phone without a passcode | Set a passcode on your phone to open this. |
| Words that were typed, not said | You wrote, 9:40 pm |
| Unlock button without Face ID | Unlock with Touch ID / your fingerprint / your face / your passcode |
| People, a birthday today or later | Mum’s birthday is today / tomorrow / 3 May. No gift ideas yet |
| Person not found | I don’t know this person yet. / See your people |
| Editing a person | The Person new form, with "Save" |
| Contacts refused | I can’t see your contacts. A name still works |
| Achievements, streak card with the scarf earned | {name} has the scarf. A note, a photo or a mood keeps it going. |
| Achievements, no streak | No days in a row yet |
| Achievements, no progress to show | Not yet |
| Settings, edit sheet | About you, Name, Email, Save |
| Settings, no name yet | Your name |
| Settings, developer menu (not in release builds) | For development, Reset to sample data, Empty data, Replay onboarding, Skip onboarding |
| Privacy, lock row | Lock with Touch ID / your fingerprint / your face / your passcode, after what the phone has |
| Privacy, download | Getting it ready. I’ll tell you when it’s done / Your copy is ready / Your copy is ready, without the words on your locked pages / That didn’t work. Try again |
| Privacy, delete confirm | Delete everything? Your pages, plans, people, photos and settings go for good. This can’t be undone. Delete everything / Keep it all |
