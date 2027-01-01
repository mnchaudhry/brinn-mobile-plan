# Brinn mobile rebuild (temporary)

Working repo for the rebuild of the Brinn mobile app with sample data. Start with `CLAUDE.md`, then `PLAN.md`.

- `PLAN.md`: implementation plan
- `design/`: screenshots, boards, tokens, icons, mascot geometry, sample data
- `docs/`: coding rules and lint rules the plan refers to
- `apps/mobile`: the Expo app
- `packages/domain`: types, schemas, rules and actions
- `packages/tokens`: colours, type, space and mascot colour maths
- `STATUS.md`: what is done, what was checked and what is open

## Run it

```
pnpm install
pnpm dev:mobile
pnpm check:mobile
```
