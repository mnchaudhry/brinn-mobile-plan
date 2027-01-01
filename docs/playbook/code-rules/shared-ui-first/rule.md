---
level: default
---

# Check shared UI before building any

Look in the shared UI package and `src/components/` first. If the component registry has the primitive, install it there. If shadcn/ui does not have it, look at 21st.dev, Aceternity UI and Magic UI, in that order of preference, and fold what you take into the shared UI package. These are preferences, not limits. Never hand-roll a button, input or card where a shared one exists. Customize a shared component only when props and composition cannot do the job.

## Bad

```ts
<button className="rounded bg-blue-600 px-4 py-2 text-white">Save</button>
```

## Good

```ts
import { Button } from "@/components/button";
<Button>Save</Button>
```

Why: One look and one behavior everywhere, and less code to maintain.
