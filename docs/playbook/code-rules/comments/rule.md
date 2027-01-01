---
level: default
---

# No comments by default

Code explains itself through names and types. Write a comment only for a non-obvious why: a security reason, a vendor constraint or a workaround. Keep it to one line. Never restate the code, never leave commented-out code, never write TODOs (open an issue instead). A lint suppression carries its reason on the same line. Never silence a rule to get past it: change the rule instead and say why.

## Bad

```ts
// get the user
const user = getUser(id);

// TODO: handle the error case
// const old = fetchOld(id);
```

## Good

```ts
const user = getUser(id);

// Transaction-local, so the tenant never leaks to a pooled connection.
await setTenant(db, tenantId);
```

Why: Stale comments mislead, and paragraphs belong in docs or the pull request.
