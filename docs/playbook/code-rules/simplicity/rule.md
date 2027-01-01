---
level: default
---

# Keep it simple

Pick the simplest correct solution. Extract duplication on the second real repetition, not before. Use early returns instead of deep nesting. Delete dead code instead of commenting it out. No god components, no premature abstraction, and no abstraction before the need is proven. Names reveal intent.

## Bad

```ts
const getLabel = (user: User | null) => {
  if (user) {
    if (user.name) {
      return user.name;
    } else {
      return "Guest";
    }
  } else {
    return "Guest";
  }
};
```

## Good

```ts
const getLabel = (user: User | null) => {
  if (!user?.name) return "Guest";
  return user.name;
};
```

Why: Less code to read, review and keep correct.
