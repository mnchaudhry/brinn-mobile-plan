---
level: guide
added: unknown
---

# Brinn — Coding Standards

## TypeScript
- No `any`, no `as`. Narrow → model (Zod/`unknown`) → refactor.
- `interface` for objects, `type` for unions. Types in `[feature].types.ts`.
- Strict mode always on.
- `npm run typecheck` before every commit.

## Features
- `page.tsx` thin → renders `features/[feature]/index.tsx`. No logic.
- Feature root: `index.tsx` + optional `*.types.ts` / `use-*.ts` / `*.constants.ts` / `*.utils.ts`.
- Styles of the mobile app live in `*.styles.ts`, a suffix this project adds to the playbook's list.
- One folder per UI piece, own `index.tsx`. No `_components/` dump.
- Child used by one parent → nests under it.
- One hook per component: `use-[component].ts` holds all logic; `index.tsx` is render-only.
- kebab-case folders, PascalCase exports.

## UI & tokens
- Reuse existing components before building new ones.
- Semantic tokens only (`bg-surface`, `text-primary`) — no raw hex.
- Conditional classes: `cn('base', { 'opacity-50': isDisabled })`.
- Soft corners on marketing UI (`rounded-full`/`rounded-3xl`).
- One type/color role per element, don't mix. `text-brand` for single accents only, never opacity for hierarchy.
- Logo: `@/components/ui/logo` only, never raw `<img>`/SVG.

## Hooks
Order: variables → memos → states → functions → callbacks → effects → return. Split past ~80 lines. Colocate with feature.

## Principles
SOLID/DRY/KISS where they earn it, not preemptively. Extract duplication after 2nd repeat. Early returns, `const` arrows, delete dead code. No god components, no premature abstraction, no pass-through re-export files.

## Comments
Default: none. Only for non-obvious *why*.

## Commits
- One line, imperative: passes *"If merged, this commit will ..."*. No prefixes, no body, no `Co-Authored-By`.
- Capitalize first letter.
- Typecheck before committing.

## Misc
- Page metadata in `constants/metadata/index.ts`.
- Components lean — logic in hooks/services.
- Rexporting is not allowed (`export * from './'` etc)
