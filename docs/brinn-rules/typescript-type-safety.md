# TypeScript Type Safety

Type safety is non-negotiable. Prefer compile-time correctness over convenience.

## Avoid type assertions

Do **not** use `as` casts (`as string`, `as any`, `as undefined`, `as const` escapes, non-null `!`, etc.) unless there is no practical alternative.

Before asserting:

1. **Narrow** — `typeof`, `in`, discriminated unions, type guards, `satisfies`
2. **Model** — widen types, generics, `unknown` + validation (Zod, etc.)
3. **Refactor** — fix the source type instead of forcing the consumer

```ts
// Avoid
const id = params.id as string;
const data = response.data as User[];

// Prefer
if (typeof params.id !== "string") return notFound();
const parsed = userSchema.safeParse(response.data);
if (!parsed.success) throw new ValidationError(parsed.error);
```

Assertions are allowed only when:

- Interop with untyped third-party APIs and narrowing is impossible
- DOM APIs with no typed alternative (document the reason in a one-line comment)
- Exhaustiveness checks after a `never` branch (rare)

Never use `any`. Use `unknown` and narrow.

Do not alias or assert **imports** (`{ Foo as Bar }`, `import * as`, `import() as`) — see `no-import-assertions.md`.

## Best practices

- Prefer `interface` for object shapes; `type` for unions, intersections, and mapped types
- Export types from `[feature].types.ts` — never declare `interface` / `type` / `enum` in implementation files (`no-local-types.md`)
- Use `satisfies` to validate literals without widening
- Use discriminated unions for state machines and variant props
- Prefer `readonly` for immutable data
- Enable strict mode; do not disable `strict` checks locally
- Generic constraints should be as narrow as possible
