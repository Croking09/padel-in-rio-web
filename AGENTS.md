<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Pádel in Río Web

This application serves the Pádel in Río association in Riotorto. It manages members, leagues, seasons, standings, matches, results, tournaments, and registrations. These instructions apply throughout the repository.

## Language

- Write all user-facing app copy in Spanish (Spain), including accessibility labels, notifications, and error messages. Keep identifiers, comments, technical documentation, emails, and Telegram bot messages in English.
- Use English names for new routes. Preserve existing public URLs and other external contracts unless a migration is part of the task. Keep proper names such as Pádel in Río and Riotorto in their original form.

## Local work and repository ownership

- Work only in the local workspace. Edit files and run local development, build, and verification commands as needed.
- Leave all Git operations to the repository owner. Do not run Git commands or modify Git metadata. The owner handles staging, commits, branches, merges, and all interactions with remotes.
- The owner manages pull requests, GitHub Actions, and deployments. Do not create or update pull requests, trigger or rerun workflows, or deploy. Leave changes to workflow and deployment configuration to the owner.
- The instruction to commit this file in the Next.js-managed block is for the repository owner.

## Environment and commands

- Use Node.js 26 LTS (26.x) for local development. [Node.js release schedule](https://nodejs.org/en/about/previous-releases). GitHub Actions currently uses Node.js 26. Account for the version difference when investigating CI failures.
- Use `npm ci` to reproduce the dependency tree in `package-lock.json`. Use `npm install` to resolve dependency changes and review the lockfile alongside `package.json`.
- `npm run dev` starts the development server on port 3000. `npm run build` creates a production build and `npm run start` serves it.
- `npm run lint` runs ESLint 9 with a flat configuration, Next.js and TypeScript rules, and Prettier compatibility through `eslint-config-prettier`. `npm run typecheck` runs `tsc --noEmit`.
- Follow `README.md` to configure `.env.local` with development credentials. Keep credentials and local environment files out of Git.

## Repository skills

Repository skills are installed under `.agents/skills/`. Read the relevant `SKILL.md` before applying a skill.

- [shadcn](.agents/skills/shadcn/SKILL.md) for shadcn/ui components and conventions.
- [Supabase](.agents/skills/supabase/SKILL.md) for Supabase development and configuration.

## Next.js 16 and React 19

- Before editing code, read the relevant guide under `node_modules/next/dist/docs/app/`. Check `getting-started/project-structure.md`, `server-and-client-components.md`, `mutating-data.md`, `route-handlers.md`, `proxy.md`, `caching.md`, or `revalidating.md` as applicable. Check the lockfile and installed packages for exact versions.
- Use the App Router and follow its conventions for `page.tsx`, `layout.tsx`, `loading.tsx`, `not-found.tsx`, and `route.ts`. Await `params` and `searchParams` where the relevant page signature declares promises. Use `next/link` for internal navigation, `next/image` for optimized images, and the Next.js Metadata API for SEO.
- Keep pages and layouts as Server Components by default. Put `"use client"` at the smallest boundary that needs events, state, effects, or browser APIs. Pass serializable props across that boundary and protect server-exclusive modules with `server-only`.
- Use function components, call hooks at the top level, and derive stable keys from the data. Calculate derived values during rendering and use effects to synchronize with external systems. Handle loading, error, and empty states in data-driven views.
- `next.config.ts` enables `cacheComponents`. Use `"use cache"`, `cacheLife`, and `cacheTag` for shareable reads. Keep `cookies()`, `headers()`, and identity-dependent data outside shared caches. Use `Suspense` or `loading.tsx` when dynamic content needs a loading state.
- After a successful mutation, use `updateTag` in a Server Action when users need to see their changes immediately. Use `revalidateTag(tag, "max")` when background revalidation is sufficient, including from Route Handlers.
- Validate inputs, sessions, and permissions on the server for actions and handlers that require protected access. `src/proxy.ts` refreshes the session and applies the navigation rules from `src/lib/auth/route-rules.ts`. Protected operations require their own authorization check or an applicable RLS policy.

## Project structure and code style

| Path                   | Responsibility                                                                                   |
| ---------------------- | ------------------------------------------------------------------------------------------------ |
| `src/app/`                 | Public, authentication, and administration routes, plus HTTP handlers.                           |
| `src/app/actions/`         | Server Functions grouped by domain. They delegate to services and coordinate cache invalidation. |
| `src/features/<domain>/service/` | Server-only business rules, operation coordination, and direct Supabase queries, RPC calls, and Storage access. |
| `src/features/<domain>/types/` | Types owned by each feature, including types reused by other domains. |
| `src/features/<domain>/components/` | User interface components owned by each feature. |
| `src/shared/components/` | Reusable components, brand icons, and shadcn UI primitives under `ui/`. |
| `src/app/_components/` | Components used by the root layout. |
| `src/lib/`                 | Authentication, Supabase clients, integrations, domain functions, and types.                     |
| `public/`              | Static images, icons, documents, and other assets.                                               |
| `supabase/`            | Local configuration, migrations, seed data, email templates, and SQL snippets.                   |

- Use TypeScript 5.9 in strict mode and `.tsx` for JSX. Use `import type` for type-only imports and `@/` for imports across project areas. Reuse types from the owning feature or integration and the generated database types. Use `unknown` and narrow it when an input's shape is uncertain.
- Keep all application code fully typed. Define explicit types for component props, exported function parameters and return values, and data that crosses API or database boundaries. Let TypeScript infer local types when the inference is precise. Avoid `any`, unchecked type assertions, and type-check suppressions. Validate external data at runtime before using it as a domain type.
- Use `kebab-case` for new application files, `PascalCase` for components and types, and `camelCase` for functions and variables. Follow Next.js conventions for special filenames and preserve existing names unless the task calls for a rename.
- Give functions descriptive names that contain a verb and convey what they do, such as `calculateStandings`, `findMemberById`, or `isRegistrationOpen`. Keep names required by framework conventions or existing public contracts, and name React components after what they render.
- Follow the prevailing style in application code. Use two spaces, double quotes, semicolons, and trailing commas in multiline structures. Match the local formatting when editing generated shadcn primitives.
- Always format new and edited source files with `npx --yes prettier@3.6.2 --write <files>` before handing off changes. Run `npx --yes prettier@3.6.2 --check .` before committing to match CI. Fix formatting failures and repeat the check until it passes. Use `.prettierignore` to define the scope and keep the Prettier version in sync with CI.
- Reuse the existing `date-fns` utilities and verify time zone behavior when it affects seasons, matches, or registration deadlines.
- Use the existing transactional RPCs where applicable for multi-record operations involving results, assignments, or match generation. Preserve action return contracts and domain error handling.

## Anti-comments

- Write comments only when they convey useful information a reader cannot infer from the code. Explain a business constraint, an external requirement, or the reason for an otherwise surprising decision.
- Use clear names and straightforward code to make behavior readable. Remove comments that restate the code or describe behavior the implementation makes evident.

## UI and integrations

- **Empty states.** Use `EmptyState` from `src/shared/components/empty-state.tsx` in the content area below the heading and controls. Use the default layout for empty collections, `compact` inside cards and tables, and `filtered` when a filter hides all results. Keep filters and creation actions available. Let the feature own the condition, icon, message, and optional action. Use native component slots for controls such as comboboxes. Keep loading, errors, and success messages separate.

- **Tailwind CSS 4 and PostCSS.** Use the semantic tokens and CSS variables in `src/app/globals.css`, configured through `@theme inline`. Use the single Pádel in Río palette regardless of system appearance. Remove system-dependent theme variants when adding components. Inter (body and headings) and JetBrains Mono (code) load through `next/font` in `src/app/layout.tsx`.
- **Animations.** Use Tailwind's built-in utilities for pulse and spin and `tw-animate-css` as the only animation utility package. See the [utility catalog and examples](https://github.com/Wombosvideo/tw-animate-css#usage) or the installed version in `node_modules/tw-animate-css/README.md`. Use `data-open:animate-in` and `data-closed:animate-out` for Base UI transitions. Respect reduced motion preferences.
- **shadcn/ui.** Follow `components.json` (`base-vega`, TypeScript, and RSC). Reuse Base UI primitives from `src/shared/components/ui/`, Class Variance Authority variants, and `cn()` from `src/lib/utils.ts` (clsx and tailwind-merge). Use Lucide for general icons and the existing brand icons in `src/shared/components/icons/`.
- **Component selection.** Before building or changing UI, check installed primitives and search the shadcn registry. Consult the Base UI docs and choose the component that best fits the interaction and accessibility requirements. Prefer existing variants and composition. Reserve subtle glass for overlays such as open select panels, menus, dialogs, and floating navigation. Keep triggers and in-flow surfaces including cards, tables, headers, and footers solid. Preserve contrast and opaque fallbacks, and avoid stacked blur.
- **Controls and views.** Use Sonner for notifications, the existing input-otp and React DayPicker primitives for codes and dates, TanStack Table for the member table, Embla for carousels, and React DnD for the assignment board. Keep mouse and touch support on the board. Sonner uses a fixed dark appearance matching the application palette.
- **Accessibility and mobile.** Keep accessible labels, keyboard navigation, visible focus, and interaction states. Check navigation changes on mobile and desktop. Preserve installation assets and settings in `src/app/manifest.json`, `src/app/layout.tsx`, and `public/icons/`.
- **Maps and documents.** Google Maps uses `@vis.gl/react-google-maps` and `NEXT_PUBLIC_GOOGLE_MAPS_KEY`. Markdown documents use `react-markdown`, `remark-gfm`, and `src/app/css/typeset.css`. Match PDFs render on the server with `@react-pdf/renderer` from `src/lib/pdf/`.
- **Telegram.** The webhook in `src/app/telegram/route.ts` verifies the secret header and delegates to `src/lib/telegram/`. Preserve authorization checks for administrative commands. Keep `TELEGRAM_BOT_TOKEN`, `TELEGRAM_WEBHOOK_SECRET`, and `ADMIN_CHAT_IDS` on the server. `npm run tunnel` uses `cloudflared` and registers a webhook, replacing the bot's active webhook. Use a development bot for testing.

## Supabase and PostgreSQL

- Use the typed clients in `src/lib/supabase/` (Supabase SDK and `@supabase/ssr`). The browser client uses the publishable key, the server client with cookies uses the current session, and the Proxy client refreshes it. Use the anonymous client without cookies for public reads when policies allow it.
- Restrict `SUPABASE_SERVICE_KEY` and the admin client to operations that require elevated privileges. The admin client bypasses RLS. Use `isAdmin` from `src/lib/auth/permissions.ts` to check `app_metadata.admin`.
- Add a new migration under `supabase/migrations/` for changes to tables, constraints, RPC functions, grants, RLS, or Storage. Use `supabase/snippets/` as a reference for manual tasks and `supabase/seed.sql` for development data. Review affected role permissions and bucket access.
- `npm run supabase:start` starts local Supabase through the CLI. After applying schema changes locally, run `npm run update-types` to regenerate `src/lib/database.types.ts`. `npm run db:reset` clears local data, including authentication accounts, and regenerates types.
- Supabase Auth manages authentication and email templates. Google OAuth is declared in `supabase/config.toml`, and the confirmation template is in `supabase/templates/`. The README mentions Resend. Verify the active provider in the relevant environment before changing email delivery.

## Verification and deployment

- For code changes, run `npm run lint` and `npm run typecheck`. Also run `npm run build` for changes to routing, server/client boundaries, caching, or build configuration. Verify affected flows with development credentials and data.
- GitHub Actions runs lint and type checking for pull requests targeting `main` and `develop`. Pushes to `main` and manual dispatches trigger the deployment workflow, which runs the same checks and builds and deploys to production through Vercel CLI. A commit message containing `[no deploy]` skips the deployment job.

## Task triage

Start your first message for each task by explicitly stating whether it is small, medium, or large. Base the classification on the scope, complexity, and risk of the requested changes.

- **Small.** Make the simplest change that solves the task and verify it directly. Keep planning and design proportional to the work.
- **Medium.** Review the affected code, dependencies, and edge cases in more depth, then proceed independently.
- **Large.** Present a detailed plan that explains the proposed changes, what they affect, and how you will verify them. Wait for the user's approval or feedback before implementing the plan.
