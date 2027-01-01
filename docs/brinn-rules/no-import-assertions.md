# No assertions in imports

Import the exported name. Do not rename with `as`, namespace-import, or assert the module.

```ts
import { List } from "lucide-react";
import { format } from "date-fns";
```

```ts
import { List as ListIcon } from "lucide-react";
import * as React from "react";
import data from "./data.json" assert { type: "json" };
const mod = (await import("./mod")) as Mod;
```

If two exports share a name, import one under its real name and alias in the local module after the import block — or rename the colliding local binding.

`src/components/ui/**` is exempt (Radix / CVA primitives).

## ESLint

Rule id: `brinn/no-import-assertions` (`warn`).
