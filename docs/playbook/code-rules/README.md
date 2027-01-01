# Code rules

One folder per rule, with the rule in `rule.md`. Each rule starts with `level: default` (follow unless a project override or good reason says otherwise) or `level: strict` (never broken). A project's own `guides/` can override a default rule.

Before writing code in a repo, read every rule here and the project's `guides/`. Each project defines the matching lint rules in its own codebase at the start (see `../lint-and-agent-rules.md`).

| Rule | Level |
|---|---|
| [`app/` is a thin router](thin-app-router/rule.md) | default |
| [Feature code lives in `modules/`, mirroring URLs](modules-mirror-urls/rule.md) | default |
| [One component per folder, always `index.tsx`](one-component-per-folder/rule.md) | default |
| [Types live in `*.types.ts`](types-in-types-files/rule.md) | default |
| [Constants live in `*.constants.ts`](constants-in-constants-files/rule.md) | default |
| [Logic lives in `use-*.ts` hooks](logic-in-hooks/rule.md) | default |
| [A plain `name.ts` never sits beside `name.*.ts`](module-folders/rule.md) | default |
| [No re-exports or barrel files](no-reexports/rule.md) | default |
| [Arrow functions only](arrow-functions/rule.md) | default |
| [No TypeScript `enum`](no-enums/rule.md) | default |
| [File and folder names are kebab-case](kebab-case-files/rule.md) | default |
| [Keep files near 300 lines](file-size/rule.md) | default |
| [No comments by default](comments/rule.md) | default |
| [Imports and parameters stay on one line](one-line-imports/rule.md) | default |
| [Check shared UI before building any](shared-ui-first/rule.md) | default |
| [Colours and radius come from tokens](design-tokens/rule.md) | default |
| [Server components by default](server-components-default/rule.md) | default |
| [Alias imports across units, relative inside](alias-imports/rule.md) | default |
| [Each vendor SDK has one home](vendor-sdk-isolation/rule.md) | default |
| [Environment variables are read through one typed helper](env-access/rule.md) | strict |
| [Personal data never reaches logs, analytics or error trackers](no-personal-data-in-logs/rule.md) | strict |
| [What must have a test](tests-required/rule.md) | default |
| [Strict types, no `any`, no assertions](type-safety/rule.md) | default |
| [Hook members follow a fixed order](hook-member-order/rule.md) | default |
| [Keep it simple](simplicity/rule.md) | default |
| [Conditional classes use `cn()` object notation](conditional-classes/rule.md) | default |
| [Use the native Tailwind scale](native-tailwind-sizes/rule.md) | default |
| [Server data goes through shared query options](data-fetching/rule.md) | default |
