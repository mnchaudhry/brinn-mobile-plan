---
level: default
---

# Each vendor SDK has one home

Each SDK (database driver, email, storage, analytics, payments, auth) is imported in exactly one package. The rest of the code uses that package's own small interface, not the vendor's types. An adapter stays dormant when its key is missing, so local development needs no accounts.

## Bad

```ts
// in a feature file
import { Resend } from "resend";
await new Resend(key).emails.send({ /* ... */ });
```

## Good

```ts
// in a feature file
import { sendEmail } from "@/integrations/email";
await sendEmail({ to, subject, body });
```

Why: Swapping a vendor touches one place.
