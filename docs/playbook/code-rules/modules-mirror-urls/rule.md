---
level: default
---

# Feature code lives in `modules/`, mirroring URLs

Feature code lives in `src/modules/`, with folders that mirror the URL (route groups and dynamic segments dropped). Code used by two or more modules moves to `src/components/<thing>/`. Data-free primitives shared across apps go in the shared UI package. Modules never import from `app/`, and `components/` never imports from `modules/`.

## Bad

```text
URL /console/2027/payments
src/features/money/PaymentsScreen.tsx
src/modules/payments-page.tsx
```

## Good

```text
URL /console/2027/payments
src/modules/console/payments/index.tsx
```

Why: Finding a screen's code from its URL needs no search, and imports cannot form cycles.
