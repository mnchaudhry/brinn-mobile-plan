# Line comments only (`TODO` / `FIXME` / `HACK` / `NOTE`)

Code should be self-explanatory. A comment is allowed only when the code cannot carry the intent, and only as a single-line `//` comment with a required prefix.

## Intent

- Prefer renaming, extracting, or typing over commenting.
- Comments explain **why**, never **what**.
- Commented-out code is deleted by default. Park it only inside a **block** disable of this rule (see below).

## Allowed form

Exactly one of these prefixes, uppercase, immediately after `//`, then `:`, then a space, then a non-empty body:

```ts
// TODO: <actionable leftover work>
// FIXME: <known broken behavior>
// HACK: <deliberate workaround and why it must stay>
// NOTE: <non-obvious constraint, invariant, tradeoff, or extra context>
```

Regex (after trimming the `//` and optional leading space):

```
^(TODO|FIXME|HACK|NOTE): .+
```

Examples:

```ts
// ✅
// TODO: persist draft to IndexedDB when the API is offline
// FIXME: timezone rolls over a day early for UTC+14
// HACK: Safari ignores this unless we flush layout first
// NOTE: BullMQ retries drop the original correlation id; we stamp it here

// ❌ narration
// increment the counter
// fetch the user

// ❌ missing prefix / colon / body
// TODO persist drafts
// NOTE:
// note: this is important
// WHY: not a prefix

// ❌ block / JSDoc / banners
/* keep this */
/** User card */
// ===== handlers =====
```

## Prefix meanings

| Prefix | Use for | Do not use for |
| --- | --- | --- |
| `TODO` | Work that is not done yet, with enough context to act | Design essays or “maybe later” without an action |
| `FIXME` | Something that is wrong in production-shaped code | Taste / refactors that are not bugs |
| `HACK` | Ugly but intentional workaround (browser, vendor, race) | Permanent architecture |
| `NOTE` | Extra context the code cannot express (protocol, race, legal, “do not simplify”) | Restating the next line |

`WHY` and `ELABORATION` are not prefixes. Use `NOTE`.

## Forbidden

- Block comments: `/* … */` and JSDoc `/** … */`
- JSX comments: `{/* … */}` (also `brinn/no-jsx-comments`)
- Multi-line comment *blocks* made of several `//` lines that are not each a full prefixed comment (unless this rule is block-disabled)
- Section dividers and file banners
- Commented-out code **outside** a block disable of this rule
- Trailing comments on a code line unless they are a valid prefixed `//` comment (prefer the comment on the previous line)

## Parked / commented-out code (block disable)

Do **not** use `eslint-disable-next-line` to keep dead code. Disable this rule for the **whole block**, then enable it again.

```ts
// eslint-disable brinn/prefixed-line-comments -- NOTE: keep the WhatsApp capture path until the worker ships
// const legacyCapture = await postWhatsAppDraft(entry);
// await enqueueLegacyEnrichment(legacyCapture);
// eslint-enable brinn/prefixed-line-comments
```

Rules for the disable:

- Name **this rule only**: `brinn/prefixed-line-comments`. Do not `eslint-disable` with no rule list.
- Require a same-line reason after `--`. Prefer `NOTE:` in that reason so the park is explained.
- Always pair `eslint-disable` with `eslint-enable`. File-wide or leftover disables are invalid.
- Keep the block as small as possible. Do not wrap a whole module.
- Inside the block, `//` lines may be uncommented-looking code. They still must be `//` (no `/* */`).
- This is an escape hatch, not the default. Delete parked code once the replacement has shipped.

`eslint-disable-next-line brinn/prefixed-line-comments` is only for a **single** exceptional comment that cannot take a prefix. It is not for multi-line parked code.

## Directives (no prefix required)

These are tooling, not documentation. They must sit on their own line. A short reason is still required on the **same** line after `--`:

```ts
// eslint-disable-next-line brinn/no-default-export -- Next.js page contract
// @ts-expect-error -- third-party types omit this field
```

Allowed directive patterns:

- `eslint-disable`, `eslint-disable-next-line`, `eslint-enable`, `eslint-env`
- `@ts-expect-error`, `@ts-ignore`, `@ts-nocheck`, `@ts-check`
- Triple-slash refs: `/// <reference … />`

`@ts-ignore` is still discouraged; prefer `@ts-expect-error`.

A directive with no reason (`// eslint-disable-next-line foo`) is invalid.

`eslint-enable` does not need a reason.

## Scope

Applies to `src/**/*.{ts,tsx}` in `brinn-client` (same glob as other `brinn/` rules).

Exempt:

- `src/components/ui/**` (generated / CVA primitives)
- `*.d.ts`
- files that are not TypeScript source (configs, scripts) unless those folders later opt in

## Relationship to other rules

- `brinn/no-jsx-comments` — JSX `{/* */}` stays banned even if the text would be a valid `NOTE`
- This rule does not cover `any` / `unknown` (`eslint.txt` 15) or import assertions (`no-import-assertions.md`)

## ESLint

Rule id: `brinn/prefixed-line-comments`

Reports:

1. Any `Block` comment (including inside a disable block — block comments stay illegal)
2. Any `Line` comment that is not a directive and does not match the prefix regex
3. JSX empty-expression comments (optional overlap with `no-jsx-comments`; keep both)
4. `eslint-disable brinn/prefixed-line-comments` without a matching `eslint-enable` in the same file (if implementable; otherwise rely on review)

Not fixable. Severity: `error`.

ESLint’s own disable comments already suppress this rule for the wrapped range. The spec above is how humans must write those disables.

## Review bar for `NOTE`

If a `NOTE` can be replaced by a better name, a type, or a test title, delete the comment and do that instead.
