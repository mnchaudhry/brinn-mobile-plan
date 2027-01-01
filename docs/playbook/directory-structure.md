# Directory structure

Purpose: give every project the same repo layout, so an agent knows where things live.

Run when: a project gets a new repo, or is surveyed for the first time.

Inputs: `.project/repos.yml`, the project's `guides/`.

## Steps

1. Look at the repo. If it already uses another layout or package manager, keep it and record that in `repos.yml`.
2. If the user asks for a simpler or different layout (for example a separate client and server repo), do not guess: ask them for the details first, or guide them through the options. Those layouts are not defined yet.
3. Otherwise use the default below: a pnpm monorepo with Turborepo. This is the default for every project unless the user asks for something else.
4. Create only what the project needs now. Add a package when a second thing needs it, not before.
5. Record the layout and package manager in `repos.yml`.

## Default layout

```text
<repo>/
  apps/
    web/                    the Next.js app (product, marketing, blog)
      src/
        app/                thin router: one-line route files only
          {route}/page.tsx              export { default } from "@/modules/{route}";
        modules/            screens, folders mirror the URLs
          {route}/
            index.tsx                   the screen: one component, renders only
            use-{name}.ts             state, effects, queries, handlers
            {name}.types.ts           types and interfaces (except the component's own Props)
            {name}.constants.ts       lists, maps, UPPER_CASE values
            {name}.utils.ts           pure helpers
            {name}.test.ts            tests for the helpers
            {child}/                    a child component gets its own folder
              index.tsx
              use-{child}.ts
              {child}.types.ts
        components/         shared by two or more modules
          {component}/
            index.tsx
            use-{component}.ts
            {component}.types.ts
        providers/          React providers, same shape as components
          {provider}/
            index.tsx
            use-{provider}.ts
            {provider}.types.ts
        lib/                app-specific helpers, no React
          {helper}.ts                   a single file while it has no siblings
          {helper}/                     a folder once it has types or tests
            index.ts
            {helper}.types.ts
            {helper}.test.ts
      public/               small static files only
    {app2}/                 another deployable (api, cms, docs...); its shape follows its framework, not web's
  packages/
    ui/                     shared components, theme tokens
    domain/                 business rules and input schemas
    db/                     schema, migrations, query helpers
    integrations/           one adapter per vendor (email, storage, analytics, payments)
    config/                 tsconfig presets, typed env schemas
  scripts/
    git/                    hooks, release and hotfix commands
    structure/              repo-wide structure checks
    backup/                 backup and restore drill
  docs/                     human-facing docs
  .agents/rules/            one rule file per code rule, imported by CLAUDE.md
  .project/                 project memory (see the playbook template)
  .github/workflows/        ci.yml, pr-rules.yml, backup.yml
  .env.example              the only env file in git
  .nvmrc  package.json  pnpm-workspace.yaml  turbo.json
  biome.json  lefthook.yml  CLAUDE.md  AGENTS.md  README.md
```

Other apps (`{app2}`) are laid out the way their framework expects: a Node API is `src/` with `features/`, `routes/` and an entry file, a headless CMS keeps its own structure. The code rules still apply inside them wherever they fit.

Notes on the module shape (for the web app):

- `{name}` is the last segment of the route folder.
- `index.tsx` is the only `.tsx` name. Every other component is a folder with its own `index.tsx`.
- A child component used by two or more modules moves to `src/components/<name>/` and keeps the same shape.
- A file only exists when it has content. A component with no types has no `.types.ts`.
- The rules behind this are in `code-rules/` (`one-component-per-folder`, `logic-in-hooks`, `types-in-types-files`, `constants-in-constants-files`, `module-folders`).

## Start small

| Project | Create |
|---|---|
| Static or marketing site | `apps/web`, `packages/config` |
| Product with accounts | the above, plus `packages/ui`, `packages/db`, `packages/integrations` |
| Product with real business rules | plus `packages/domain` (and `apps/api` or `packages/api` if there is a separate backend) |
| Content-driven pages | plus `apps/cms` |

## Package ownership

Imports flow one way: `apps` to `api` to `domain` to `db`. `ui`, `integrations` and `config` are leaves any layer may use.

| Package | Owns | May import |
|---|---|---|
| `apps/web` | routes, screens, providers | api, ui, config, the browser-safe part of domain |
| `api` | endpoints, access checks | domain, integrations, config |
| `domain` | business rules, input schemas, jobs | db, integrations, config |
| `db` | schema, migrations, query helpers | config |
| `integrations` | vendor adapters | config |
| `ui` | data-free components, theme | nothing internal |
| `config` | tsconfig presets, env schemas | nothing internal |

Where new code goes:

- A business rule: `domain`, never a router or a component.
- An input shape shared by a form and an endpoint: a schema in `domain`.
- A screen: `apps/web/src/modules/<url path>/`.
- A reusable primitive: `packages/ui`.
- A third-party service: an adapter in `integrations`.
- A table: `packages/db`.

Package names use the scope `@<project>/<name>`. The code rules in `code-rules/` apply inside these folders.

## Outputs

- The repo layout, and `repos.yml` updated.

## Done when

- `repos.yml` states the layout and package manager, and the root scripts `dev`, `build`, `lint`, `typecheck` and `test` run.
