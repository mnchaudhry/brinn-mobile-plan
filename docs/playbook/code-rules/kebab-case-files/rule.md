---
level: default
---

# File and folder names are kebab-case

Every file and folder name is lowercase kebab-case and ASCII. Only the suffixes `.types`, `.constants`, `.utils`, `.test` and the `use-` hook prefix are allowed beside the name.

## Bad

```text
SignInForm.tsx
useSignIn.ts
org_role.types.ts
```

## Good

```text
sign-in-form/index.tsx
sign-in-form/use-sign-in.ts
sign-in-form/org-role.types.ts
```

Why: Case-insensitive file systems and CI behave the same.
