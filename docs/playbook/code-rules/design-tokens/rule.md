---
level: default
---

# Colours and radius come from tokens

Use semantic theme tokens. Never write hex or raw `rgb()`, and never use a primitive colour shade when a semantic token exists. Easing comes from tokens too.

## Bad

```ts
<p className="text-[#6b7280]" style={{ color: "rgb(107 114 128)" }}>Hint</p>
<p className="text-gray-500">Hint</p>
```

## Good

```ts
<p className="text-muted-foreground">Hint</p>
```

Why: Restyling or theming changes one file.
