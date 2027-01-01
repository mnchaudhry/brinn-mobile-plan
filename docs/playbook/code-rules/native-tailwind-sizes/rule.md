---
level: default
---

# Use the native Tailwind scale

Use Tailwind's built-in spacing, sizing, radius and type scale. Do not use arbitrary pixel brackets: take the nearest scale step instead of a one-off value from a design file. Brackets stay for non-length values: colours, CSS variables, `calc()`, grid tracks and durations.

## Bad

```ts
<div className="w-[16px] p-[8px] gap-[12px] text-[14px] rounded-[12px]" />
```

## Good

```ts
<div className="w-4 p-2 gap-3 text-sm rounded-xl" />
```

Why: One consistent scale, and fewer one-off values to maintain.
