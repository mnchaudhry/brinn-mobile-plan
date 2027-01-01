# One root function in `.tsx`

A `.tsx` file may declare **one** module-level function: the component.

Helpers belong in a colocated `*.utils.ts`. Nested UI belongs in its own component file.

```tsx
// ✅
export const ReportEmptyState = ({ type }: Props) => {
    return <p>{type}</p>;
};

// ❌ extra root helpers
function formatPeriod(report: IReport) { ... }

export const ReportSidebarItem = ({ report }: Props) => { ... };
```

Nested functions inside the component are allowed. Next.js route files (`page.tsx`, `layout.tsx`, …), `src/components/ui/**`, and test/story files are exempt. Next.js special exports (`generateMetadata`, `generateStaticParams`, …) are ignored when they appear beside a page component.

## Enforcement

- Cursor: `.cursor/rules/one-root-function-in-tsx.mdc`
- ESLint: `brinn/one-root-function-in-tsx` in `brinn-client`
