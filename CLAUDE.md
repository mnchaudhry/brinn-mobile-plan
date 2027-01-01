# Agent guide

Read this file, then all of `PLAN.md`, before writing code. Where they differ, this file wins: the plan was written for a local checkout of a monorepo, and this is a standalone, temporary, PUBLIC repo.

## Where things are

| PLAN.md says | Use here |
|---|---|
| `~/playbook/areas/4.engineering/*` | `docs/playbook/` |
| `brinn/.claude/rules/` | `docs/brinn-rules/` |
| `brinn/.project/guides/` | `docs/guides/` |
| autocaption `eslint.config.mjs` and `tooling/eslint/rules/web/` | `docs/lint-reference/web.eslint.config.mjs` and `docs/lint-reference/tooling-eslint/rules/web/` |
| existing `apps/mobile` identity, icons, splash, `eas.json` | `apps/mobile/` (copied in step 1, `old-mobile/` is gone) |
| `~/playbook/INDEX.md`, `brinn/CLAUDE.md`, `brinn/.project/README.md`, autocaption `src` | Not available. Do not go looking for them |

## Changes to the plan

- **Layout:** this repo's root stands in for `brinn-client/`. Create a pnpm workspace here with `apps/mobile`, `packages/domain` and `packages/tokens`, so those folders can later be copied into `brinn-client` unchanged.
- **Old app:** there is nothing to delete. What section 12 step 1 keeps is already in `apps/mobile/`.
- **Git (replaces section 2):** the base branch is `dev`, created from `main`. One branch and one PR per step of section 12, always into `dev`. Never merge `dev` into `main` and never push to `main`: the owner does that. Ignore the worktree, `dev` sync and mirror notes. You may merge your own step PR into `dev` once typecheck, lint and tests pass. If a step is blocked, record it in `STATUS.md` and go on to the next one that can be done.
- **Identity:** keep `com.brinn.mobile` and the EAS project id as they are. `google-services.json` is left out on purpose; local notifications do not need it. Never run an EAS build or submit.
- **Types:** a component's own `Props` may stay in its `index.tsx`, as the plan says, despite `docs/brinn-rules/no-local-types.md`.
- **Web-only rules** in `docs/` (Next.js, Tailwind, `cn`, server components, `features/` folders) do not apply. Use the plan's `modules/` layout.

## Public repo

Never commit secrets, env files, tokens, real personal data or machine paths. Sample data only.

## What cannot be checked in the cloud

There may be no iOS simulator or Android emulator. Write the Maestro flows, run everything that does run (typecheck, lint, unit and component tests, `expo-doctor`, `expo export`), and list every section 13 item you could not check in `STATUS.md`. Never tick a box without evidence.

## STATUS.md

Keep it current in every PR: steps done, what is next, checks run and their results, items not checked, design oddities (section 15), copy you had to write, and questions for the owner. A later session continues from it.
