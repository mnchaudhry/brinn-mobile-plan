---
level: default
---

# Constants live in `*.constants.ts`

Module-level arrays, objects, `as const` maps and `UPPER_CASE` values live in `<name>.constants.ts`, never in a `.tsx` or a hook. A constants file exports values only, never functions: functions go in `<name>.utils.ts`. User-facing copy (headlines, CTAs, FAQ answers) is not a constant: it stays in the component.

## Bad

```ts
// pricing/index.tsx
const PLANS = [{ id: "free", price: 0 }];

// pricing.constants.ts
export const canUpgrade = (planId: string) => planId !== "studio";
export const HEADLINE = "Pick the plan that fits";
```

## Good

```ts
// pricing/pricing.constants.ts
export const PLANS = [{ id: "free", price: 0 }] as const;

// pricing/pricing.utils.ts
export const canUpgrade = (planId: string) => planId !== "studio";

// pricing/index.tsx
<h2>Pick the plan that fits</h2>
```

Why: Structure data is separate from prose, so copy can be edited in place and constants stay importable.
