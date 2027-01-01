# Software Principles & Patterns

Apply SOLID, common patterns, and clean-code practices **where they fit** — not for their own sake.

## Principles

| Principle | In practice |
| --- | --- |
| **SRP** | One reason to change per module. Split fat components/hooks/services. |
| **OCP** | Extend via variants, registries, and composition — not by editing core logic for every new case. |
| **LSP** | Subtypes must honor parent contracts. Don't narrow inputs or widen outputs in overrides. |
| **ISP** | Small, focused interfaces. Split prop types so consumers don't depend on unused fields. |
| **DIP** | Depend on abstractions (interfaces, injected services) — not concrete implementations. Exported agent-core classes must `implements` an interface — see `class-implements-interface.md`. |
| **DRY** | Extract duplication after the second real repetition — not preemptively. |
| **KISS** | Simplest correct solution wins. No abstraction until the need is proven. |

## Patterns (use when they earn their keep)

- **Registry** — plugin lists, LLM providers, feature flags, route handlers
- **Factory** — object creation with variant/config branching
- **Mediator** — coordinating multiple subsystems without tight coupling (event bus, orchestrators)
- **Strategy** — swappable algorithms (parsers, formatters, adapters)
- **Adapter** — wrapping external APIs behind a stable internal interface

## Clean code

- Names reveal intent; avoid abbreviations except well-known ones (`id`, `url`, `api`)
- Functions do one thing; prefer early returns over deep nesting
- Keep files cohesive — related code stays together, unrelated code moves out
- Comments explain *why*, not *what* — code should be self-explanatory. Allowed comments: `// TODO:` `// FIXME:` `// HACK:` `// NOTE:` only (`prefixed-line-comments.md`)
- Skip JSX section labels, JSDoc on obvious exports, and comments that restate names or structure
- Delete dead code; don't comment it out
- Prefer `const` arrow functions in TS/React — components must be arrows (`component-arrow-function.md`)

## Anti-patterns to avoid

- God components / god hooks / god services
- Premature abstraction layers with a single implementation
- Pass-through re-export files — see `no-pass-through-reexports.md`
- Type assertions to silence the compiler — see `typescript-type-safety.md`
