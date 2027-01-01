---
level: default
---

# `app/` is a thin router

In the framework's routing folder, each route file is one line that re-exports a screen from `modules/`. A layout only wraps `children` in a module layout. No other files live there, apart from the root layout, providers, global CSS and the API route.

## Bad

```ts
// app/console/payments/page.tsx
export default async function Page() {
  const payments = await getPayments();
  return <table>{payments.map((p) => <tr key={p.id}>{p.amount}</tr>)}</table>;
}
```

## Good

```ts
// app/console/payments/page.tsx
export { default } from "@/modules/console/payments";
```

Why: Routing stays readable, and every screen lives in one predictable place.
