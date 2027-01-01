# Types only from `*.types.ts` or `*.contract.ts`

All `type`, `interface`, and `enum` declarations belong in a `*.types.ts` or
`*.contract.ts` file — exported or not.

```ts
// ✅ foo.types.ts
export interface IFoo { ... }
export type FooId = string;

// ✅ foo.contract.ts
export type CreateFooBody = z.infer<typeof CREATE_FOO_BODY_SCHEMA>;
```

```ts
// ❌ foo.ts / foo.tsx / foo.interfaces.ts
interface IFoo { ... }
type FooId = string;
```

Do not use `*.interfaces.ts` for new work.

## Exception

`contracts/**`, `src/types/**`, `src/enums/**`, `src/components/ui/**`, `*.d.ts`, and `*.enums.ts` may hold types. CVA primitives keep prop types next to `cva()`.

## Enforcement

- Cursor: `.cursor/rules/types-in-types-file.mdc`
- ESLint: `brinn/types-in-types-file` (exports) and `brinn/no-local-types` (any local declaration)
