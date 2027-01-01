---
level: strict
---

# Personal data never reaches logs, analytics or error trackers

Anything that identifies a person (names, phone numbers, government IDs, dates of birth, emails) is never logged, sent to analytics or sent to an error tracker. Analytics events carry ids and enums, never form values.

## Bad

```ts
console.log("registered", { email, phone });
track("signed_up", { email });
```

## Good

```ts
console.log("registered", { userId });
track("signed_up", { method: "google" });
```

Why: A leak is irreversible, and the rule is easy to check by lint.
