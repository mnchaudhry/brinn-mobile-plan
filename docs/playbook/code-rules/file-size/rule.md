---
level: default
---

# Keep files near 300 lines

Split by responsibility (a helper, a colocated hook, a `.utils.ts`) once a file passes about 300 lines. One cohesive unit, such as a single service or adapter, may stay longer when splitting would scatter it.

## Bad

```text
orders.ts   1,400 lines: parsing, pricing, emails and persistence together
```

## Good

```text
orders/index.ts              the public function
orders/orders.utils.ts       parsing and pricing helpers
orders/send-confirmation.ts  the email step
```

Why: Small files review and load faster, and agents read less to find the right code.
