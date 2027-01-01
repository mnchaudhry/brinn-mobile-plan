# Lint and agent rules

Purpose: turn every code rule into a lint check in the project's own codebase at the start, so breaking a rule fails a check and does not rely on memory.

Run when: a repo is created or first surveyed, and whenever a rule in `code-rules/` is added or changed.

Inputs: every rule in `code-rules/` and `backend-rules/`, the project's `guides/`, `repos.yml`.

## Steps

1. Pick the linter. Use Biome by default. Use ESLint or another linter only if the repo already uses it or the user says so.
2. Read every rule in `code-rules/` and `backend-rules/`. Skip a rule the project's `guides/` overrides.
3. For each remaining rule, define a matching lint rule in the repo, using the linter's built-in rule or a custom plugin. Do this at the start, before feature code is written.
4. A rule that cannot be checked by a linter (such as `shared-ui-first` or `tests-required`) is enforced by review. Say so in the repo's rule folder.
5. Put a short rule file per rule in the repo's agent rules folder (`.agents/rules/`). `CLAUDE.md` imports that folder, so every session loads the rules.
6. Add pre-commit hooks (lefthook or husky): format and lint, typecheck, and any structure checks. Add a pre-push hook that blocks direct pushes to `main` and `dev`. Never bypass hooks with `--no-verify`.
7. Add the standard GitHub Actions workflows: `ci.yml` (lint, typecheck, tests, migrations check), `pr-rules.yml` (branch name and PR title check), and, once there is a database, `backup.yml` and a restore drill. CI runs the same checks as the hooks.
8. Record the linter and the active rules in `repos.yml`.

## Outputs

- Lint config and plugins, hooks, CI checks, and the repo's rule folder.
- `repos.yml` records the linter and any rule that is not checked mechanically.

## Done when

- Breaking a rule that can be linted fails the pre-commit hook and CI.
