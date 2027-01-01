---
level: default
---

# Strict types, no `any`, no assertions

Strict mode is always on. Never use `any`: use `unknown` and narrow it. Do not use `as` casts or the non-null `!` unless there is no practical alternative (untyped third-party interop, or a DOM API with no typed form), and then add a one-line reason. Before asserting: narrow with a type guard, model the value with a schema, or fix the source type. Use `interface` for object shapes and `type` for unions. The typecheck passes before every commit.

## Bad

```ts
const id = params.id as string;
const data: any = await response.json();
```

## Good

```ts
if (typeof params.id !== "string") return notFound();
const parsed = userSchema.safeParse(await response.json());
if (!parsed.success) throw new ValidationError(parsed.error);
```

Why: Casts and `any` turn compile-time errors into production errors.
