---
level: default
---

# Arrow functions only

Declare every function as an arrow: `export const name = () => {}`. Generators, overload signatures and framework-required default exports are the only exceptions. Prefer named exports over default exports.

## Bad

```ts
export default function SignInForm() { /* ... */ }
function slugify(text: string) { /* ... */ }
```

## Good

```ts
export const SignInForm = () => { /* ... */ };
export const slugify = (text: string) => { /* ... */ };
```

Why: One style across the codebase, and named exports are greppable.
