---
level: strict
---

# Environment variables are read through one typed helper

Never read `process.env` directly. Read through a typed helper validated by a schema. Add every new variable to `.env.example` and the schema in the same change. `.env.example` is the only env file in git.

## Bad

```ts
const key = process.env.STRIPE_KEY;
```

## Good

```ts
import { serverEnv } from "@/config/env";
const { STRIPE_KEY } = serverEnv();
```

Why: Missing or misspelled variables fail at startup, and secrets never get committed.
