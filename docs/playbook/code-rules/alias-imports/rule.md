---
level: default
---

# Alias imports across units, relative inside

Use the `@/` alias (or the package name) for anything outside the current unit. Relative paths stay within the unit's own folder and never climb more than two levels.

## Bad

```ts
import { formatDate } from "../../../lib/format-date";
```

## Good

```ts
import { formatDate } from "@/lib/format-date";
import { useSignIn } from "./use-sign-in";
```

Why: Moving a file never breaks a distant import.
