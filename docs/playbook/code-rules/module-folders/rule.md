---
level: default
---

# A plain `name.ts` never sits beside `name.*.ts`

A plain module file may not share a folder with files that extend its name (`name.test.ts`, `name.types.ts`, `name.constants.ts`). As soon as it has one, the module becomes a folder: `name/index.ts` plus `name/name.types.ts` and so on. A module with no siblings stays a single file.

## Bad

```text
cookies.ts
cookies.test.ts
cookies.types.ts
```

## Good

```text
cookies/index.ts
cookies/cookies.test.ts
cookies/cookies.types.ts
```

Why: One predictable shape for every module, and imports point at a folder.
