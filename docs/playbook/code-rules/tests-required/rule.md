---
level: default
---

# What must have a test

Business rules need unit tests (happy path and each refusal). Every bug fix needs a test that fails without the fix. Every new endpoint needs a guard test (signed out and wrong role are rejected). Every new table needs an access test where isolation matters. UI-only changes need none. Never claim a test passed that was not run: report it instead.

## Bad

```text
Fix: rounding bug in invoice totals. Commit contains the fix only.
```

## Good

```text
Fix: rounding bug in invoice totals.
Commit contains the fix and invoice-total.test.ts, which fails without it.
```

Why: Logic regressions are caught, and reports stay honest.
