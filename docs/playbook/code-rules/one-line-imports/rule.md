---
level: default
---

# Imports and parameters stay on one line

Do not open named import or export braces across lines, and keep function parameters on one line when they fit. Set the formatter's line width to 200 so that nothing wraps early.

## Bad

```ts
import {
  Dialog,
  DialogContent,
} from "@/components/dialog";
```

## Good

```ts
import { Dialog, DialogContent } from "@/components/dialog";
```

Why: Imports scan quickly, and diffs stay small.
