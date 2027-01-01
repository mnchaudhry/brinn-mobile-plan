# Stack defaults

Purpose: one default tool for each concern, so a new project needs no tool debate and every project can be read the same way.

Run when: a project's stack is chosen, or an agent has to pick a tool.

Inputs: `repos.yml`, `services.yml`, the project's `guides/`.

## Steps

1. If the repo already uses another tool for a concern, keep it (for example Neon instead of Supabase, or PostHog instead of Mixpanel). If the user names a different tool, use that.
2. Otherwise use the default from the table.
3. Record each choice in `services.yml` (or `repos.yml` for build tools), with the account that holds it.
4. For a concern not in the table, ask the user. Do not choose silently.

## Defaults

| Concern | Default |
|---|---|
| Language | TypeScript, in every project |
| Web framework | Next.js |
| Styling | Tailwind CSS |
| Icons | Phosphor |
| Animation | Framer Motion (the `motion` package) |
| UI components | shadcn/ui first; 21st.dev, Aceternity UI and Magic UI as second and third choices (not restricted) |
| Product analytics | Mixpanel |
| Error tracking | Sentry (every project has it) |
| Uptime check | UptimeRobot |
| Server data fetching | React Query (TanStack Query) |
| Forms, tables, navigation | the rest of the TanStack suite (Form, Table, and Router where the framework has no router of its own) |
| Schemas and validation | Zod |
| Client state | Zustand |
| Auth | Better Auth |
| Email | Resend |
| Payments | Polar |
| Background jobs | Inngest |
| Cache and rate limiting | Upstash Redis |
| CMS | Strapi |
| Tests | Vitest for unit and integration, Playwright for end-to-end |
| Files and CDN | Cloudflare R2 |
| SEO research | Ahrefs, through the connector, read-only |
| Blog writing | the claude-blog skills, kept in [`skills/claude-blog`](../../skills/claude-blog/SKILL.md) |
| Image generation | ImagineArt, on the team account, in the private folder from the user's global instructions |
| Lint and format | Biome |
| Frontend hosting | Vercel |
| Backend hosting | Render |
| CI and CD | GitHub Actions |
| Secrets | set directly in the host (Vercel, Render and so on); Doppler is an option |
| Database, document | MongoDB, with Mongoose |
| Database, relational | Postgres on Supabase, with Drizzle |

## Not defined yet

Nothing at the moment. For any concern not in the table, ask the user before choosing.

## Outputs

- Each chosen tool recorded in `services.yml` or `repos.yml`.

## Done when

- Every concern the project uses is either a default, a kept existing tool, or a user choice, and it is recorded.
