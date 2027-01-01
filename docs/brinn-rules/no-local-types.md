# No local types

Do not declare `interface`, `type`, or `enum` outside a types file.

Every type belongs in a colocated `*.types.ts`, `*.contract.ts` (or `src/types/`, `src/enums/`).

```ts
// ✅ foo.types.ts
export interface FooProps { ... }

// ✅ foo.contract.ts
export type CreateFooBody = z.infer<typeof CREATE_FOO_BODY_SCHEMA>;

// ❌ foo.tsx / foo.ts
interface FooProps { ... }
```

`*.types.ts`, `*.contract.ts`, `*.d.ts`, `*.enums.ts`, `src/types/**`, `src/enums/**`, `src/components/ui/**`, and `contracts/**` are exempt.

## Enforcement

- Cursor: `.cursor/rules/no-local-types.mdc`
- ESLint: `brinn/no-local-types`
