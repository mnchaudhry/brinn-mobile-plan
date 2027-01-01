# Agent safety

Purpose: actions an agent never takes on its own, in any project.

Run when: an agent is about to commit, merge, or touch production data.

## Rules

- `level: strict` **Never write to production data** (database, CMS, storage) unless the user names the production host in that message and the command sets `ALLOW_PROD_WRITE=1`. One exception: publishing blog posts through the project's publishing script (`areas/5.content/publish-blog.md`), which may create and update blog posts, author profiles and their images in production CMS and storage without asking, including from a scheduled run. Nothing else in production is written that way. Read access is fine. Local development uses local data.
- `level: default` **Commit only when the user asks.** Do not commit or push a change the user has not asked to commit.
- `level: default` **Never merge your own PR unreviewed.** Merging goes through the user, or follows an explicit instruction in that message.
- `level: default` **Never bypass hooks** (`--no-verify`), force-push `main` or `dev`, or push directly to them.
- `level: strict` **Never read or print secret values.** Read variable names only. Pointers to secrets live in `accounts.yml` and `services.yml`.

## Fast mode

Fast mode is on by default (off only with `fast_mode: false` in `project.yml`). While on, it relaxes the two `level: default` rules on committing and merging: see `deployment-rules/fast-mode.md`. Strict rules never change.

## Done when

- None of these actions happened without the user's explicit instruction in the same message, or fast mode allowing it.
