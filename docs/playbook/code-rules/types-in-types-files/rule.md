---
level: default
---

# Types live in `*.types.ts`

Every `type` and `interface` lives in a colocated `<name>.types.ts`. The only exception is a component's own `*Props` type, which may stay in its `index.tsx`. Never use a bare `types.ts`.

## Bad

```ts
// get-org-role.ts
export type OrgRole = "owner" | "admin" | "member";
export const getOrgRole = (userId: string): OrgRole => { /* ... */ };
```

## Good

```ts
// get-org-role/get-org-role.types.ts
export type OrgRole = "owner" | "admin" | "member";

// get-org-role/index.ts
import type { OrgRole } from "./get-org-role.types";
export const getOrgRole = (userId: string): OrgRole => { /* ... */ };
```

Why: Logic files stay free of type clutter, and types are found by name.
