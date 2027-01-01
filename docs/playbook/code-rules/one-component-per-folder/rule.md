---
level: default
---

# One component per folder, always `index.tsx`

Every component is `<name>/index.tsx`, never `<name>.tsx`. It holds one component and its own `*Props` type, and renders only. Its hook, types and constants sit beside it. Never define two components in one file, including local `*Section` or `*Body` helpers.

## Bad

```text
components/sign-in-form.tsx     (also defines SignInHeader)
```

## Good

```text
components/sign-in-form/index.tsx
components/sign-in-form/use-sign-in.ts
components/sign-in-form/sign-in-form.types.ts
components/sign-in-header/index.tsx
```

Why: `index.tsx` is the only `.tsx` name, so nobody guesses where a component is, and every helper has its own file.
