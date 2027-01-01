# Brinn mobile: implementation plan (mini app, static data)

Written 2027-01-02. For the agent that implements it. Read all of it before writing code.

## 0. The job

Rebuild `brinn-client/apps/mobile` from an empty source tree so that it matches the "Mini app" design exactly, on Android and iOS, with sample data only.

**In scope:** every screen, state and tap listed here; light, dark and "same as phone"; four mascots and any mascot colour; eyes that move; unit tests; a manual test pass.

**Out of scope until the owner says so:** any API call, auth, sign-in, sync, `@brinn/api`, analytics, crash reporting, push notifications from a server, AI of any kind, payments, web, desktop, server changes, Play Store submission.

**Done means:** every box in section 13 is ticked with evidence.

### Rules of the job
1. **Do not redesign.** Copy sizes, spacing, colours, radii and wording from the design files. If something looks wrong, list it in the PR and keep building as drawn.
2. Do not add screens, features, copy, libraries or abstractions that this plan does not call for. If you need one, ask.
3. Plain, sentence-case copy. No em dashes, no emoji. Keep the exact strings, including curly apostrophes (`Mum’s`).
4. No shadows. No focus outline on text fields. No blank strip above headers beyond the safe area.
5. Report honestly: if something was not run or not checked, say so.

## 1. Read first

| What | Where |
|---|---|
| Design screenshots (start here) | `design/screens/*.png`, 2x, 390 pt wide |
| Design source (exact values and copy) | `design/html/Mini*.dc.html`, open in a browser with `support.js` beside them |
| Canvas export from the owner | same boards, page "7. Mini app (no AI)"; if it differs from `design/`, ask which is newer |
| Colours, type, radii, heights, gaps | `design/tokens.json` |
| Mascot geometry | `design/mascot-shapes.json` |
| Icons (56 stroke icons, 24x24) | `design/icons.json` |
| Colour, outfit and eye logic to port | `design/reference-logic.js` |
| Sample data | `design/reference-data.js`, plus the text inside the boards |
| Board sizes | `design/boards.json` |
| Project rules | `brinn/CLAUDE.md`, `brinn/.claude/rules/`, `brinn/.project/README.md` and `guides/` |
| Playbook | `~/playbook/INDEX.md`, `~/playbook/areas/4.engineering/code-rules/`, `directory-structure.md`, `stack-defaults.md` |
| Structure to imitate | `personal/autocaption/autocaption-app/apps/web/src` and its `eslint.config.mjs` |

Precedence when two disagree: playbook strict rules, then project guides and rules, then this plan, then playbook defaults. The design files win over this plan on anything visual.

The boards are HTML prototypes. Port what they **show and do**, never their code: `sessionStorage`, `BroadcastChannel`, DOM queries, "Phone" link names and back-stack bookkeeping are prototype tricks.

## 2. Git and safety

- The owner wants PRs into **`dev`**. This overrides the project's "PR into `main`, `dev` is paused" rule for this job only. No mirror sync, no release, never push or merge to `main`.
- The main checkout may have uncommitted changes that are not yours. Do not touch, stash or commit them. Work in a new worktree: `git fetch origin && git worktree add ../brinn-client-mobile -b feat/mobile-mini-rebuild origin/dev`.
- `dev` was 27 commits behind `main` on 2027-01-02 (and 2 ahead). Check again; if it is still behind, first open a PR that merges `main` into `dev`, and tell the owner.
- Leave local `user.email` as configured. One-line imperative commit titles, no trailers.
- The first PR deletes the old mobile app. That is a large refactor, so **ask the owner before merging it**. Later feature PRs may be merged once green.
- Never read out, copy or commit the contents of `google-services.json` or any env file.
- Confirm with the owner before changing the Android package id (`com.brinn.mobile`) or EAS project. Ask whether the old app is already on Play Store: if so, the version code must keep rising and existing users get this build as an update.

## 3. Stack

| Concern | Choice |
|---|---|
| Runtime | Expo SDK 54, React Native 0.81, React 19.1 (keep the current versions) |
| Routing | expo-router 6, typed routes on |
| Language | TypeScript 5.9, `strict`, `noUncheckedIndexedAccess` |
| State | Zustand, one small store per concern |
| Validation | Zod 4 (domain schemas and anything read from disk) |
| Styling | React Native `StyleSheet` with a typed theme. No NativeWind (it needs Tailwind 3, the monorepo web app uses Tailwind 4) |
| Vector art | react-native-svg |
| Animation | react-native-reanimated 4, react-native-gesture-handler |
| Dates | date-fns |
| Fonts | `@expo-google-fonts/figtree` 600, 700; `instrument-serif` 400; `nunito` 400, 500, 600, 700 |
| Preferences on disk | `@react-native-async-storage/async-storage` |
| Device features | expo-image-picker, expo-document-picker, expo-audio, expo-local-authentication, expo-notifications (local only), expo-contacts, expo-sharing, expo-file-system, expo-haptics |
| Tests | Vitest for `packages/domain` and `packages/tokens`; `jest-expo` + Testing Library for the app; Maestro flows for end to end |

Remove everything else from `apps/mobile/package.json`: redux and redux-persist, axios, socket.io-client, posthog, Google sign-in, auth-session, secure-store, Font Awesome, lucide, vector-icons, zod usage tied to the old API, `@brinn/api`, `@brinn/icons`. Install with `npx expo install` so versions match the SDK.

## 4. Repository layout

```
brinn-client/
  packages/
    domain/          @brinn/domain    types, schemas, rules, actions, repository contracts. No React.
    tokens/          @brinn/tokens    colours, type, space, radius, mascot colour maths. No React.
  apps/mobile/
    app/             routes only, one line each
    src/
      modules/       one folder per route, mirrors the URL
      components/    anything used by two or more modules
      layouts/       tab layout, stack screen shell, onboarding shell
      data/          in-memory repositories and fixtures
      stores/        Zustand stores
      providers/     theme, fonts, repositories
      hooks/         cross-module hooks
      lib/           device adapters (media, audio, biometrics, reminders, contacts, export)
      theme/         useStyles and theme types
    e2e/             Maestro flows
```

Imports go one way: `app` → `modules` → `components` → `hooks`, `stores`, `providers` → `data`, `lib`, `theme` → `packages`. `components` never import from `modules`. Nothing imports from `app`. Packages never import from apps.

### Module shape
```
modules/today/
  index.tsx               renders only
  use-today.ts            all logic
  today.types.ts
  today.constants.ts
  today.styles.ts
  today.utils.ts          pure helpers
  today.utils.test.ts
  week-strip/             child used only by Today
    index.tsx
    use-week-strip.ts
    week-strip.styles.ts
```

### Code rules (enforced by lint, not by memory)
- One component per folder, always `index.tsx`. One hook call per component, and it is the component's own `use-<name>.ts` (a purely presentational component calls `useStyles`).
- No logic in component bodies or JSX. Handlers, derived values and device calls live in the hook or a util.
- Hooks take one object parameter, name values before returning, and order: variables, memos, state, functions, callbacks, effects, return. Split past about 80 lines.
- Arrow functions only; named exports only, except the default export expo-router requires in `app/`.
- Types in `*.types.ts` (a component's own `Props` may stay in `index.tsx`). Constants in `*.constants.ts`. Functions never in constants files. User-facing copy stays in the component or, when it is data, in fixtures.
- No `enum`, no `any`, no `as`, no `!`. `interface` for objects, `type` for unions.
- No barrels, no re-exports. `@/` for anything outside the unit; relative inside, at most two levels.
- Imports and parameters on one line, line width 200. Imports contiguous.
- kebab-case files and folders. Files near 300 lines, hard limit 400.
- No comments unless they explain a non-obvious why, as `// NOTE:`. No TODOs.
- Colours, radii and fonts only from tokens. No hex or rgb outside `packages/tokens`. Conditional styles as an array: `[styles.chip, isOn && styles.chipOn]`.
- Reuse a shared primitive before writing markup. Extract on the second repetition. List keys are stable ids.
- Environment: none is needed in this phase. If one appears, read it through one Zod-validated helper.
- `*.styles.ts` is a suffix this project adds to the playbook's list. Record that in `.project/guides/codebase-standards.md`.

Port the custom ESLint rules from autocaption `tooling/eslint/rules/web/` that apply to React Native (skip Tailwind, server-only and DOM ones), merge with the existing `apps/mobile/eslint-local-rules`, and run with `--max-warnings=0`. Delete the old `AGENTS.md` and `CODEBASE_STANDARDS.md` and write one short `AGENTS.md` that points at section 4 of this plan.

## 5. Domain package (`@brinn/domain`)

This is what lets the API, SQLite and an AI agent arrive later without rewriting screens.

### Entities
All have `id: string` (UUID), `createdAt`, `updatedAt` (ISO), `deletedAt: string | null`. Soft delete only, except "Delete everything".

| Entity | Fields |
|---|---|
| `Task` | `title`, `due: string \| null`, `dueTime \| null`, `steps: Step[]` (`id`, `title`, `note`, `done`), `reminder: Reminder \| null`, `personIds`, `status: 'active' \| 'waiting' \| 'done' \| 'dropped' \| 'someday'`, `waitingNote` |
| `Reminder` | `kind: 'time' \| 'place' \| 'after'`, `at`, `repeat: 'once' \| 'weekly' \| 'monthly'`, `label` |
| `Goal` | `title`, `horizon: 'week' \| 'month' \| 'year'`, `checkIns: string[]` (dates) |
| `Plan` | `title`, `date`, `time \| null`, `note`, `personIds`, `confirmed` |
| `Entry` | `date`, `title`, `body` (the user's words, never rewritten), `moods: string[]`, `personIds`, `attachments: Attachment[]`, `locked` |
| `Attachment` | `kind: 'photo' \| 'file' \| 'voice'`, `uri`, `name`, `meta` (pages or seconds) |
| `Person` | `name`, `group: 'family' \| 'work' \| 'friend' \| 'other'`, `relation`, `about`, `birthday \| null`, `giftIdeas: {id, title, note}[]`, `phone \| null` |
| `Achievement` | `key`, `name`, `how`, `reward`, `slot: 'hat' \| 'ear' \| 'eye' \| 'neck'`, `earnedAt \| null`, `progress: {now, of} \| null` |
| `Settings` | `themeMode: 'light' \| 'dark' \| 'auto'`, `mascot: 'rocky' \| 'tide' \| 'ember' \| 'bloom'`, `mascotColor: string \| null`, `mascotName`, `userName`, `email`, `morningAt`, `eveningAt` (minutes, or null), `faceLock`, `onboardedAt \| null`, `wearing: string \| null` |

AI output gets its own fields later (`suggestedTitle`, `aiSummary`, with `source: 'user' | 'ai'`). Do not add them now; never overwrite a user field.

### Named actions
Every change to data is one exported function `(input, deps) => Promise<Result>`, input validated by a Zod schema, `deps = { repositories, clock, ids }`. These later become agent tools.

`createTask`, `updateTask`, `completeTask`, `reopenTask`, `dropTask`, `toggleStep`, `setReminder`, `clearReminder`, `createGoal`, `createPlan`, `writeEntry`, `updateEntry`, `deleteEntry`, `lockEntry`, `unlockEntry`, `addPerson`, `updatePerson`, `updateSettings`, `completeOnboarding`, `exportData`, `deleteEverything`.

### Rules (pure, unit tested)
Streak of writing days (a note, a photo or a mood counts); achievement progress; "next thing today"; days until a birthday; "quiet for N weeks"; week-strip days; month grid; search (case-insensitive over people, plans, days, saved items, skipping locked entries, with the matched span returned for highlighting); 12-hour time formatting.

### Repository contracts
`TaskRepository`, `GoalRepository`, `PlanRepository`, `EntryRepository`, `PersonRepository`, `SettingsRepository`, `AchievementRepository`, each `list`, `get`, `save`, `remove`, `subscribe`, `clear`. All async from day one.

## 6. Data layer

- `src/data/memory/` implements the contracts over in-memory arrays seeded from `src/data/fixtures/`.
- `Settings` alone is persisted to AsyncStorage, parsed with Zod, falling back to defaults. Everything else resets on restart in this phase.
- A provider injects the repositories. Screens read through query hooks (`use-tasks.ts`, …) that subscribe; they write only through actions. No screen imports a repository or fixture. SQLite or an API replaces the provider later with no screen changes.
- `clock` is injected. Demo mode is fixed at **Tuesday 26 January 2027, 08:00**. No `new Date()` outside the clock.
- A dev-only menu (long press the Settings title) offers: reset data, empty data, skip or replay onboarding.

### Fixtures
Take every record and string from the boards. User: Zara (`zara@example.com`), with the mascot since 14 January. People: Mum (birthday 30 January, gift ideas jasmine and something for a garden), Bilal, Aisha, Hina. Tasks: Client notes for Bilal (3 steps, first done, reminder 10:00), Send Bilal the client notes, Thank Aisha for lunch, The signed contract (waiting), Visit Hina (someday), Mum's birthday, Start the new client. Goals: Running again (four), Reading before bed (three). Plans: Coffee with Bilal today 11:00, Maybe a run Thu 5:30, Dinner at Mum's Sat 7:00 (not confirmed), rent on 1 February. Entries: 14, 15, 16, 19, 22, 24, 25 January (24 January has a photo, a 0:42 voice note, moods Happy and Full, Mum and Aisha). The flower, table and avatar pictures are inline SVG in the boards; port them as components in `components/illustrations/`.

## 7. Theme and mascot

### Tokens
`@brinn/tokens` holds the light and dark colour sets from `tokens.json` with readable names (`page`, `surface`, `ink`, `onInk`, `muted`, `line`, `lineStrong`, `soft1..3`, `peach`, `pink`, `yellow`, `teal`, `violet`, `blue`, `danger`, `overlay`, `accent`, `accentSoft`, `onAccent`, `accentStroke`, `accentDeep`, `wash0..2`). Keep the CSS name beside each for traceability.

### Accent from mascot colour
Port `rgb`, `mixc`, `lum`, `con`, `until`, `paint` from `reference-logic.js` exactly, as `deriveAccent({ color, isDark })`. Default Rocky `#49A45A` in light uses the literal token values. Preset colours: `#49A45A #34A49C #4C86E0 #8B6FD6 #E980A5 #E87630 #F2BC28`, plus a custom colour from Colour, Strength and Light-to-dark sliders (`l = 90 - value * 0.78`). Test contrast: text on accent is at least 4.5:1 for all presets.

### Type
`Title` styles use Instrument Serif 400 (26/30, 24/28 are the common ones). Section headings Figtree 600 (17/22, 15/20). Body Nunito (15/21.75, 14/19, 13/18, 12/16). Take each element's exact value from the board. Allow font scaling up to 1.3 without clipping.

### Spacing and shape
Page padding 20. Radii: 9, 12, 14, 18, 24, pill. Header buttons 42, tab mascot 54, touch targets at least 44.

### Mascot (`components/mascot/`)
- SVG viewBox `0 0 900 760`. Body path, two eyes (outer and pupil ellipses), happy and sleeping eye paths, mouth ellipse, outfit groups `hat`, `ear`, `eye`, `neck` with per-shape transforms. All from `mascot-shapes.json` and the boards.
- Props: `shape`, `color`, `mood: 'idle' | 'happy' | 'think' | 'listen' | 'sleep' | 'sleepy'`, `wearing`, `size`.
- Behaviour (from the `tick` function in any board), on the UI thread with Reanimated:
  - look at the last touch or focused field for 2.6 s, else at the screen's focus target, else drift to a new random point every 1.6 to 4.2 s (±30, ±18);
  - pupil offset at most 29 units, eased by 0.16 per frame;
  - blink: 170 ms, every 2.6 to 5.8 s (sleepy 1.7 s base);
  - happy eyes for 420 ms after a button tap, and once on appear when mood is `happy`;
  - breathing: scaleY ±0.8% (period factor 900 ms), ±1.8% (1300 ms) asleep;
  - `think`: pupils circle; `listen`: eyes 7% wider.
- Reduced motion: eyes still, no blink, no breathing. Pause when off screen.
- The mascot appears only where a board shows it. Do not add it elsewhere.

## 8. Shared components

`Screen`, `ScreenHeader` (title, date, actions), `BackHeader`, `IconButton`, `Icon` (the 56 icons as typed data, no icon library), `Button` (primary, secondary, ghost, danger), `TextLink`, `Chip`, `ChipRow`, `TextField`, `TextArea`, `SectionHeading`, `ListRow` (leading, title, note, chevron), `CheckRow`, `Avatar` (photo or initial), `PersonBadge` (colour by person), `Card`, `ProgressRing`, `ProgressDots`, `StepBars`, `BottomSheet`, `VoiceNotePlayer`, `Waveform`, `FileChip`, `PhotoThumb`, `Switch`, `TabBar`, `Mascot`, `Illustration/*`, `EmptyState`, `ConfirmSheet`.

Every pressable scales to 0.92 while pressed (off under reduced motion), has a role and a label. Take the label text from the board's `aria-label`.

## 9. Routes

| Route | File in `app/` | Module | Board | Tab bar (active) |
|---|---|---|---|---|
| `/start` | `(onboarding)/start.tsx` | `start` | MiniStart | no |
| `/meet` | `(onboarding)/meet.tsx` | `meet` | MiniMeet | no |
| `/remind` | `(onboarding)/remind.tsx` | `remind` | MiniRemind | no |
| `/today` | `(tabs)/today.tsx` | `today` | MiniToday | Today |
| `/plans` | `(tabs)/plans.tsx` | `plans` | MiniPlans | Plans |
| `/journal` | `(tabs)/journal.tsx` | `journal` | MiniJournal | Journal |
| `/people` | `(tabs)/people.tsx` | `people` | MiniPeople | People |
| `/task/[id]` | `(tabs)/task/[id].tsx` | `task` | MiniTask | Plans |
| `/day/[date]` | `(tabs)/day/[date].tsx` | `day` | MiniDay, MiniDayEmpty | Journal |
| `/person/[id]` | `(tabs)/person/[id].tsx` | `person` | MiniPerson | People |
| `/person/new` | `person-new.tsx` | `person-new` | MiniPersonNew | no |
| `/goal/new` | `goal-new.tsx` | `goal-new` | MiniGoal | no |
| `/search` | `search.tsx` | `search` | MiniSearch | no |
| `/achievements` | `achievements.tsx` | `achievements` | MiniProgress | no |
| `/settings` | `settings/index.tsx` | `settings` | MiniSettings | no |
| `/settings/appearance` | `settings/appearance.tsx` | `settings/appearance` | MiniLook | no |
| `/settings/reminders` | `settings/reminders.tsx` | `remind` (settings mode) | MiniRemind without progress bars | no |
| `/settings/mascot` | `settings/mascot.tsx` | `meet` (settings mode) | MiniMeet without progress bars | no |
| `/settings/privacy` | `settings/privacy.tsx` | `settings/privacy` | MiniBackup | no |
| lock overlay | root layout | `lock` | MiniLock | no |

Detail screens live inside the tab navigator as hidden tabs so the bar stays. Back returns to wherever the user came from, including Android's hardware back.

**Launch:** not onboarded → `/start`; onboarded → lock (if Face ID lock is on) → `/today`.

## 10. Screens

For each: build what the screenshot shows, with copy from the board. Below is the behaviour.

### Start
Animated opening ending on "Brinn" and "The assistant that remembers your life" (tagline at 2.15 s). Port the `rise`, `letter` and `drop` keyframes, with their delays and curves, from the CSS in `MiniStart.dc.html`. Tapping anywhere goes to `/meet`. No animation under reduced motion.

### Meet
Progress bars on top. Big mascot preview. "Who do you want by your side?" four shape tiles; "Its colour" seven swatches plus a custom swatch that shrinks the preview and opens three sliders; "Its name" field prefilled with the shape's name, hint "My suggestion. Change it if you like" until edited. The whole app recolours as choices change. "Nice to meet you" saves and goes on. Empty name falls back to the shape name.

### Remind
"When should I remind you?" Morning ("A reminder to look at your day": 7:00, 8:00, 9:00, Other) and evening ("A reminder to write": 8:00, 9:00, 10:00, Other). Defaults 8:00 and 9:00. "Other" opens a sheet with a half-circle dial (morning 4 am to 4 pm, evening 4 pm to 4 am), 5-minute steps, minus and plus buttons, "Set h:mm am" button; dragging and the buttons both work. "Sounds good" asks for notification permission, schedules two daily local notifications, sets `onboardedAt`, goes to Today. A refusal still continues.

### Today
Header: "Today" and date; ring "7/10" (Get started progress, opens achievements), search, avatar (opens settings). Week strip: horizontally scrolling days with journal marks, selected day centred on open; past days open `/day/[date]`; tapping a future day changes the title (Tomorrow, Thursday, …) and shows that day's content, with "Today" to return. Then "Written today" card (only after saving), "Next, at 11:00" card, "To do today" checklist, "Your people" horizontal cards with their action buttons (Message opens the SMS composer, Gift ideas and Say thanks open the person). Future days show their own lists as drawn in the board. Checking a task strikes it and calls `completeTask`; tapping again reopens.

### Plans
Active now (big card with step bars, then rows), Waiting on someone, Small things (checklist, and "Add something you need to do": type, press Add or keyboard done; new rows read "Just added"; the mic button opens the add sheet already listening), This week, Goals (cards with dots, "All goals"), Next month, Someday. "All goals" and the goal cards: open `/goal/new` for now, as the board does.

### Task
Back, Edit. Card with person badge, title, due. Steps with checks and notes. Good to know: "Reminder at 10:00 / Tap to change it", "Added / On Friday". "It's done" and "Let it go" update status and return to Plans.
Edit opens the "Change this" sheet: When (Today, Tomorrow, No date); Remind me by (At a time, At a place, After…) with the detail row below; How often (Once, Weekly, Monthly); Save; No reminder. Place and After are stored as labels only in this phase.

### Goal new
"What do you want to do?" multi-line field, "By when?" This week, This month, This year (default This year), Next creates the goal and goes to Plans. Next is disabled while the field is empty.

### Journal
Header as Today. Month calendar, Sunday first, adjacent month days shown muted, written days with their mark, photo day with the photo, today with "+". Every day opens `/day/[date]`. "Your memories": newest first, with photo and playable voice note where present; locked entries show "Locked page" and nothing else. Ends "This is where it starts / 14 January, your first day with {name}". Scroll position is kept when coming back.

### Day
Written day: back, "Add to this day" (opens the add sheet for that date), more menu: Edit this page (title and body become fields with Cancel, Save), Lock page or Unlock, Delete this day (confirm, then back). Date, title, photo, "You said, 9:40 pm" and the words, voice player, "About this day" (How you felt chips, Who was in it rows), previous and next day cards. A locked page shows "Locked page / Only you can open it." with unlock by Face ID or passcode.
Empty past day: "Nothing written that day" with Talk, write and photo buttons; typed text saves as that day's entry. Empty future day: "Nothing planned yet" with "Add a plan". Neighbour day cards as drawn.

### People
Header. Two highlight cards (next birthday, longest quiet). "Everyone" with All, Family, Work, Friends filter. Rows open the person. "Add someone": type and Add creates them at once with "Added. Tell me who they are", which opens `/person/new` prefilled; tapping the row with an empty field opens the empty form.

### Person
Back, Edit (the same form, filled). Card with badge, name, birthday, Message (SMS composer) and Call (dialler; label shows "Calling…"). Gift ideas, Good to remember, Lately (rows open that day). Sections with no data are hidden. Data must be per person; the board only draws Mum.

### Person new
"Who's this?" / "A name is enough." Name, "Who are they to you?" (Friend, Family, Work, Other with its own field), "Anything I should know?", "Pick from your contacts" (system picker, "Only the ones you choose"; ask permission only on tap), "Add them" (disabled without a name) → People.

### Search
Field "Search" autofocused, Cancel. Empty: Recent chips with Clear, People circles, "Look through" four tiles with counts. Typing: filter chips All, People, Plans, Journal, Saved with counts; grouped rows with the matched text highlighted; locked entries never appear. No results: "Nothing about “q” yet" with suggestions and "Add it" (opens the add sheet with the text).

### Achievements
"Each one gives {name} something to wear." Streak card with this week's days. Earned grid, "Still to earn" list with progress. Tapping one opens a sheet: name, how, reward, progress, and for earned ones a button to wear or remove it; the mascot shows it everywhere. The eleven achievements are in `reference-data.js`.

### Settings
Avatar (camera button picks a photo), name, email, "With {name} since 14 January", Edit (name and email). Rows: Appearance (current mode), Daily reminder (times), Notifications (opens reminders; shows All on or Off from the OS permission), Privacy and data.

### Appearance
Light, Dark, Same as phone preview tiles; "Mascot and colour" → `/settings/mascot`.

### Privacy and data
"Lock with Face ID" switch (authenticate before turning on; hide if the device has none and no passcode). "Download everything": write a JSON file of all data and open the share sheet; note becomes "Getting it ready. I'll tell you when it's done" while working. "Delete everything": confirm sheet stating it cannot be undone, then clear repositories, settings, notifications and files, and go to `/start`.

### Lock
"Brinn is locked / Your life stays between us." sleeping mascot, "Unlock with Face ID", "Use my passcode". Shown on cold start and after 60 s in the background when the switch is on (the 60 s is this plan's choice, not drawn).

### Add sheet (the centre tab button)
Opens **over the current screen**; closing leaves the user where they were. Screens: `state-add-*.png`.
- "What's on your mind?" and close. Text area "Write something" (120 high; 48 when something is attached).
- Tiles: Talk, Photo, File, Task. Task closes the sheet and opens a new task.
- Talk starts recording at once: "{name} is listening", timer, "Take your time. Pausing won't cut you off.", listening mascot and live bars, Done, "Type instead". Done puts a voice note pill in the box (play, waveform, length, delete). Pausing never stops it.
- Photo: system picker, 60x60 thumbnail with remove. File: document picker, chip with name and size or pages, with remove.
- With text or an attachment: row "Goes on today's page" and Save. Save calls `writeEntry`, shows the saved state, closes, and Today shows "Written today".
- Closing with unsaved content keeps the draft until the app restarts.
- Mic refused: say so in the sheet with a button to the system settings, and keep typing available.

### Tab bar
Today, Plans, mascot button with + badge, Journal, People. Label "Talk to {name}, or add something". Filled icon on the active tab.

## 11. States every screen must handle
Filled (fixtures), empty (dev menu "empty data": use `EmptyState` with one plain line and one action, and list the strings you wrote in the PR for approval), long text, large font, keyboard open (the focused field and Save stay visible), dark, each mascot, small phone (360 wide) and large.

## 12. Order of work
Each step is one PR into `dev`, green on `typecheck`, `lint`, `test`.

1. **Clear and scaffold.** Delete old `apps/mobile` source, keep icons, splash, `app.json` identity and `eas.json` (drop API env values). New layout, fonts, lint rules, test setup, CI scripts (`typecheck:mobile`, `lint:mobile`, `test:mobile`). Remove `google-services` from `app.json` only after asking. An empty app runs on both platforms.
2. **`@brinn/tokens` and theme.** Colours, type, accent maths with tests, theme provider.
3. **`@brinn/domain`.** Entities, schemas, rules, actions, contracts, with tests.
4. **Data layer.** Memory repositories, fixtures, clock, query hooks.
5. **Mascot and shared components.** Plus a dev-only gallery route showing each in both themes.
6. **Onboarding** (Start, Meet, Remind) and **tab shell**.
7. **Add sheet** with text, voice, photo, file.
8. **Today** and **Task**.
9. **Plans** and **Goal**.
10. **Journal** and **Day**.
11. **People**, **Person**, **Person new**.
12. **Search**.
13. **Achievements**, **Settings**, **Appearance**, **Privacy**, **Lock**.
14. **Polish and test pass.** Section 13, Maestro flows, screenshot comparison against `design/screens`.

## 13. Acceptance

- [ ] Every route in section 9 matches its screenshot side by side at 390 wide, light, Rocky. Differences listed.
- [ ] Dark mode and "Same as phone" correct on every screen, including sheets, pickers and status bar.
- [ ] Each of the four shapes and seven colours, plus a very light and a very dark custom colour, recolour everything and stay readable.
- [ ] Eyes blink, drift, follow touch and typing; still under reduced motion.
- [ ] Every tap in section 14 works; no dead buttons; Android back behaves.
- [ ] Add sheet opens over each tab and detail screen and returns to it.
- [ ] Locked entries never show their words in Journal, Search, People or export preview.
- [ ] Delete everything really empties the app and cancels notifications.
- [ ] Works in airplane mode; no network request at all.
- [ ] No permission asked before the user taps the feature that needs it.
- [ ] VoiceOver and TalkBack can complete onboarding, add a task and write an entry.
- [ ] `pnpm typecheck:mobile`, `lint:mobile` (zero warnings), tests pass; `expo-doctor` clean; Android and iOS release builds start.
- [ ] A grep shows no hex colours outside `packages/tokens` and illustrations, no `as `, no `any`.

## 14. Flows (write as Maestro tests)

1. Start → Meet (pick Ember, purple, rename) → Remind (Other, 6:45) → Today shows Ember in purple with the name.
2. Today: check a task, open Next card, back.
3. Week strip: past day, back; tomorrow, back to Today.
4. Add sheet: type, Save, "Written today" appears, opens the day.
5. Talk → Done → Save; Photo and File attach and remove.
6. Plans: add a small thing; open task; toggle step; edit reminder; It's done.
7. Goal: create, appears in Plans.
8. Journal: open a day, edit, lock, unlock, delete.
9. People: filter, add someone, open, edit, message.
10. Search: "jasmine", each filter, no-result word.
11. Achievements: open an earned one, wear it.
12. Settings: dark, auto, change mascot, Face ID lock, download, delete everything → Start.

## 15. Gaps in the design (handle as stated, and list in the PR)

| Gap | Do this |
|---|---|
| Every person row in the prototype opens Mum | Render the real person by id |
| Days share a few drawn pages | One screen, driven by date |
| Task sheet is drawn open, its close link goes nowhere | Task detail is the screen; Edit opens the sheet; close dismisses. See `MiniTask-closed.png` |
| "All goals" has no list screen | Open goal new; ask whether a list is wanted |
| "7/10" Get started has no list of its own | Ring opens achievements; progress comes from fixtures |
| Sheet attachment chip falls back to a serif font in the prototype | Use Nunito |
| "Notifications" row points at the reminder screen | Keep that; no extra screen |
| No new-task form is drawn | The sheet's Task tile opens the task screen in create mode: title field plus the "Change this" controls. Show it to the owner before merging |
| No person edit, name edit, confirm or empty states are drawn | Reuse existing components, and show them in the PR |

## 16. Open questions for the owner
1. Is the old app (`com.brinn.mobile`) live on Play Store?
2. Should the old `google-services.json` and push setup be removed for now?
3. Should sample data stay in the first store build, or must it start empty? (Before release it should start empty and save to the phone with SQLite; that is the next plan.)

## 17. Later, not now
SQLite repositories, then `@brinn/api` repositories with a new server; account and sync; the agent using section 5's actions as tools; analytics; store listing and Play's closed test.
