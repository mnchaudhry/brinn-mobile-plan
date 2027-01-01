---
level: default
---

# Conditional classes use `cn()` object notation

When a class depends on a condition, use the object form of `cn()`. Static, unconditional classes stay as plain string arguments.

## Bad

```ts
<div className={cn("base", isDisabled ? "opacity-50 pointer-events-none" : "", open && "rotate-180")} />
```

## Good

```ts
<div className={cn("base", { "opacity-50 pointer-events-none": isDisabled, "rotate-180": open })} />
```

Why: The condition sits next to the class it toggles.
