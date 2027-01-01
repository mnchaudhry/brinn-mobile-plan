# Component arrow functions

Define React components as **const arrow functions**, not `function` declarations or `function` expressions.

```tsx
// ✅
export const MediaCard = ({ item }: MediaCardProps) => {
    return <article>{item.name}</article>;
};

// ❌
export function MediaCard({ item }: MediaCardProps) {
    return <article>{item.name}</article>;
}
```

`memo` / `forwardRef` wrappers are fine when the inner component is an arrow.

`src/components/ui/**`, Next.js route files (`page.tsx`, `layout.tsx`, …), and test/story files are exempt.

## Enforcement

- Cursor: `.cursor/rules/component-arrow-function.mdc`
- ESLint: `brinn/component-arrow-function` in `brinn-client`
