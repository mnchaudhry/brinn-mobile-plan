---
level: default
---

# No TypeScript `enum`

Use a union type, or an `as const` map in a `.constants.ts` with its type in `.types.ts`.

## Bad

```ts
enum Role { Owner, Admin, Member }
```

## Good

```ts
// role.constants.ts
export const ROLES = ["owner", "admin", "member"] as const;

// role.types.ts
export type Role = (typeof ROLES)[number];
```

Why: Enums add runtime code and awkward typing.
