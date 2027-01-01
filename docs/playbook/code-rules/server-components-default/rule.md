---
level: default
---

# Server components by default

Add `"use client"` only on the leaf that needs state, effects or browser APIs, never on a whole module. Server-only code starts with `import "server-only";`, and client files never import it.

## Bad

```ts
"use client"; // on the whole page module, only the search box needs it
export const ProductsPage = () => { /* fetches data and renders the list */ };
```

## Good

```ts
// products/index.tsx (server): fetches and renders the list
// products/search-box/index.tsx
"use client";
export const SearchBox = () => { /* state lives here only */ };
```

Why: Less client JavaScript, and secrets stay on the server.
