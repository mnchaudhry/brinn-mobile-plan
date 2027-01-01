---
level: default
---

# No re-exports or barrel files

Never re-export values. Import from the file that defines the symbol. The only exceptions are route files in `app/` and type-only re-exports.

## Bad

```ts
// utils/index.ts
export { formatDate } from "./format-date";
export { slugify } from "./slugify";

import { formatDate } from "@/utils";
```

## Good

```ts
import { formatDate } from "@/utils/format-date";
import { slugify } from "@/utils/slugify";
```

Why: Barrels hide where code lives and cause import cycles.
