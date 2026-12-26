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

## Token efficiency

- The primary agent and every subagent must read and apply the `caveman` skill from `~/.agents/skills/caveman/SKILL.md` at the start of each session. Keep it active unless the user explicitly disables it. Follow the skill's exceptions, including normal prose for code and documentation.
- Explicitly require `caveman` in every delegation. Give each subagent only the context it needs. Request concise findings, changed paths, blockers and check results. Avoid repeating analyses, dumping full files or relaying routine tool output.

## Language

- Write all user-facing app copy in Spanish (Spain), including accessibility labels, notifications, and error messages. Keep identifiers, comments, technical documentation, emails, and Telegram bot messages in English.
- Use English names for new routes. Preserve existing public URLs and other external contracts unless a migration is part of the task. Keep proper names such as Pádel in Río and Riotorto in their original form.

## Local work and repository ownership

- Report potential bugs outside the requested scope with their location and likely impact. Leave fixes for a separate request.

- Work only in the local workspace. Limit verification to the commands listed under Verification and deployment.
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
| `src/features/<domain>/service/` | Server-only business operations, request context, cached reads, Supabase queries, RPCs and Storage. Mark server modules with `import "server-only";`. |
| `src/features/<domain>/utils/` | Domain calculations and transformations usable in both browser and server code. Examples include season selection and match generation. |
| `src/features/<domain>/service/` (browser adapters) | Keep browser authentication and session storage in separate client modules. Never import server-only services from them. |
| `src/features/<domain>/pdf/` | Domain-specific PDF documents and server-side rendering. |
| `src/features/<domain>/types/` | Types owned by each feature, including types reused by other domains. |
| `src/features/<domain>/components/` | User interface components owned by each feature. |
| `src/shared/components/` | Reusable components, brand icons, and shadcn UI primitives under `ui/`. |
| `src/app/_components/` | Components used by the root layout. |
| `src/lib/`                 | Cross-domain infrastructure including Supabase clients, generated database types, Telegram, permissions, route rules, shared errors and generic helpers. |
| `public/`              | Static images, icons, documents, and other assets.                                               |
| `supabase/`            | Local configuration, migrations, seed data, email templates, and SQL snippets.                   |

- Choose the owner by the business rule. A league calculation stays in `features/league/utils/` even when Telegram and PDF rendering use it. Import it directly from the owning domain. Create folders only as needed.
- Keep authentication form validation and error mapping in `features/auth/utils/`. Shared permission checks, redirect validation and route protection belong in `lib/auth/`. Keep database error helpers used across domains in `lib/errors.ts`.
- Server Actions delegate to services. Services must not import actions. Put shared cached reads in the service when several entry points need them. Keep cookies, request parameters and time-dependent selection outside shared caches. Utilities must not import server services, actions, browser storage or Next.js request APIs.
- Use TypeScript 5.9 in strict mode and `.tsx` for JSX. Use `import type` for type-only imports and `@/` for imports across project areas. Reuse types from the owning feature or integration and the generated database types. Use `unknown` and narrow it when an input's shape is uncertain.
- Keep all application code fully typed. Explicitly type variables, component props, function and method parameters, return values (including `void`), and data that crosses API or database boundaries. Preserve precise inferred types where an annotation would widen a literal or discard contextual typing. Avoid `any`, unchecked type assertions, and type-check suppressions. Validate external data at runtime before using it as a domain type.
- Use `kebab-case` for new application files, `PascalCase` for components and types, and `camelCase` for functions and variables. Follow Next.js conventions for special filenames and preserve existing names unless the task calls for a rename.
- Start function and method names with a descriptive verb, as in `calculateStandings`, `findMemberById`, or `isRegistrationOpen`. Keep names required by framework conventions or existing public contracts, and name React components after what they render.
- Use `PascalCase` for enums and `SCREAMING_SNAKE_CASE` for class constants. Ordinary `const` bindings follow variable naming rules. In classes, declare fields before the constructor, group them by responsibility, order each group by visibility, and declare access modifiers explicitly.
- Follow the prevailing style in application code. Use two spaces, double quotes, semicolons, and trailing commas in multiline structures. Match the local formatting when editing generated shadcn primitives.
- Put a module-level `"use client";`, `"use server";`, `"use cache";` or `import "server-only";` on line one, followed by a blank line. Keep function-level directives inside their functions. Preserve import order and leave a blank line after the import block.
- Separate functions, classes, types and interfaces with blank lines. Keep related statements together. Use a single blank line between logical steps such as input validation, persistence and navigation.
- For edited application files, run `npx eslint --fix --fix-type layout <JS/TS files>` followed by `npx --yes prettier@3.6.2 --write <files>`. Use `npm run format` for an application-wide formatting pass. Keep Prettier in sync with CI.
- Apply formatting only to JavaScript, TypeScript, JSX, TSX and CSS under `src/`. Keep `src/lib/database.types.ts` and `src/shared/components/ui/` excluded from the application formatting rules. Keep the scopes in `.prettierignore` and `eslint.config.mjs` aligned. Run `npm run lint` separately for repository-wide checks.
- Reuse the existing `date-fns` utilities and account for time zone behavior when it affects seasons, matches, or registration deadlines.
- Use the existing transactional RPCs where applicable for multi-record operations involving results, assignments, or match generation. Preserve action return contracts and domain error handling.

## Clean code and comments

- **KISS.** Choose the simplest design that meets the current requirements and makes the code easy to follow.
- **YAGNI.** Add abstractions, configuration options, and dependencies only when a current requirement needs them.
- **DRY.** Give each business rule a single source of truth. Keep similar code separate when it changes for different reasons.
- **SOLID.** Keep functions and modules focused on one responsibility. Separate calculations from persistence, keep interfaces small, and make dependencies explicit.
- Treat inputs as immutable. Return an updated copy and let the caller decide how to use it.
- Return expressions directly when a temporary variable adds no meaning. Use guard clauses to limit nesting and return a value or throw on every path of a non-void function.
- Prefer `for...of` when iterating over values. Use indexed loops when the algorithm needs index control.
- Replace unexplained literals with named constants that include units where relevant. Explain unusual values only when the name cannot convey the reason.
- Remove commented-out code. Follow the repository's ESLint and Prettier configuration. In VS Code, use `dbaeumer.vscode-eslint` and `esbenp.prettier-vscode`.

- Write comments only when they convey useful information a reader cannot infer from the code. Explain a business constraint, an external requirement, or the reason for an otherwise surprising decision.
- Use clear names and straightforward code to make behavior readable. Remove comments that restate the code or describe behavior the implementation makes evident.

## Design system

- Always use `rem` for UI dimensions, typography, spacing and breakpoints, including in documentation and change summaries. Prefer rem-based Tailwind utilities. Preserve fluid sizing. Reserve pixels for fine visual details such as borders and corner radii or APIs that require pixels. See [DESIGN.md](DESIGN.md) for existing exceptions.

- Read [DESIGN.md](DESIGN.md) before creating or changing UI. Follow its design decisions for the work in scope. Leave unrelated migrations for their planned phase.
- Distinguish implemented patterns from pending targets. Check `src/app/globals.css` and the relevant shared components before using a token, utility, prop or variant. A target in the guide does not guarantee an implementation exists.
- Keep reusable surface treatments and interaction feedback in shared utilities and primitives. Preserve local customizations when updating shadcn components.
- Update `DESIGN.md` when design decisions change or targets are implemented. Record any remaining exceptions and keep the guide's implementation status accurate.

## UI and integrations

- **Empty states.** Use `EmptyState` from `src/shared/components/empty-state.tsx` in the content area below the heading and controls. Use the default layout for empty collections, `compact` inside cards and tables, and `filtered` when a filter hides all results. Keep filters and creation actions available. Let the feature own the condition, icon, message, and optional action. Use native component slots for controls such as comboboxes. Keep loading, errors, and success messages separate.

- **Tailwind CSS 4 and PostCSS.** Use the semantic tokens and CSS variables in `src/app/globals.css`, configured through `@theme inline`. Use the single Pádel in Río palette regardless of system appearance. Remove system-dependent theme variants when adding components. Inter (body and headings) and JetBrains Mono (code) load through `next/font` in `src/app/layout.tsx`.
- **Animations.** Use Tailwind's built-in utilities for pulse and spin and `tw-animate-css` as the only animation utility package. See the [utility catalog and examples](https://github.com/Wombosvideo/tw-animate-css#usage) or the installed version in `node_modules/tw-animate-css/README.md`. Use `data-open:animate-in` and `data-closed:animate-out` for Base UI transitions. Respect reduced motion preferences.
- **shadcn/ui.** Follow `components.json` (`base-vega`, TypeScript, and RSC). Reuse Base UI primitives from `src/shared/components/ui/`, Class Variance Authority variants, and `cn()` from `src/lib/utils.ts` (clsx and tailwind-merge). Use Lucide for general icons and the existing brand icons in `src/shared/components/icons/`.
- **Component selection.** Before building or changing UI, check installed primitives and search the shadcn registry. Consult the Base UI docs and choose the component that best fits the interaction and accessibility requirements. Prefer existing variants and composition.
- **Surfaces and feedback.** Follow the surface and interaction rules in `DESIGN.md`. Reserve glass for designated overlays, keep triggers free of blur and keep in-flow surfaces solid. Respect reduced transparency, preserve opaque fallbacks and avoid stacked blur. Keep focus, selection and pending states clear even with motion disabled.
- **Controls and views.** Use Sonner for notifications, the existing input-otp and React DayPicker primitives for codes and dates, TanStack Table for the member table, Embla for carousels, and React DnD for the assignment board. Keep mouse and touch support on the board. Sonner uses a fixed dark appearance matching the application palette.
- **Accessibility and mobile.** Keep accessible labels, keyboard navigation, visible focus, and interaction states. Design navigation for both mobile and desktop. Preserve installation assets and settings in `src/app/manifest.json`, `src/app/layout.tsx`, and `public/icons/`.
- **Maps and documents.** Google Maps uses `@vis.gl/react-google-maps` and `NEXT_PUBLIC_GOOGLE_MAPS_KEY`. Markdown documents use `react-markdown`, `remark-gfm`, and `src/app/css/typeset.css`. Match PDFs render on the server with `@react-pdf/renderer` in `src/features/league/pdf/`. Both the HTTP handler and Telegram use the same generator, which reads matches through the league service.
- **Telegram.** The webhook in `src/app/telegram/route.ts` verifies the secret header and delegates to `src/lib/telegram/`. Preserve authorization checks for administrative commands. Keep `TELEGRAM_BOT_TOKEN`, `TELEGRAM_WEBHOOK_SECRET`, and `ADMIN_CHAT_IDS` on the server. Use a development bot for local work.

## Supabase and PostgreSQL

- Use the typed clients in `src/lib/supabase/` (Supabase SDK and `@supabase/ssr`). The browser client uses the publishable key, the server client with cookies uses the current session, and the Proxy client refreshes it. Use the anonymous client without cookies for public reads when policies allow it.
- Restrict `SUPABASE_SERVICE_KEY` and the admin client to operations that require elevated privileges. The admin client bypasses RLS. Use `isAdmin` from `src/lib/auth/permissions.ts` to check `app_metadata.admin`.
- Add a new migration under `supabase/migrations/` for changes to tables, constraints, RPC functions, grants, RLS, or Storage. Use `supabase/snippets/` as a reference for manual tasks and `supabase/seed.sql` for development data. Review affected role permissions and bucket access.
- `npm run supabase:start` starts local Supabase through the CLI. After applying schema changes locally, run `npm run update-types` to regenerate `src/lib/database.types.ts`. `npm run db:reset` clears local data, including authentication accounts, and regenerates types.
- Supabase Auth manages authentication and email templates. Google OAuth is declared in `supabase/config.toml`, and the confirmation template is in `supabase/templates/`. The README mentions Resend. Verify the active provider in the relevant environment before changing email delivery.

## Verification and deployment

- For application code changes, run only `npm run lint`, `npm run typecheck` and `npx --yes prettier@3.6.2 --check .`. For documentation and agent instructions, read the edited text directly.
- This policy applies to the primary agent and every subagent, regardless of task size. Never create, propose or run tests, fixtures, test infrastructure or ad hoc verification scripts. Do not run builds, browser automation, manual flow checks, database probes or live integrations for verification. The production build remains part of deployment.
- Treat profile or skill references to behavioral checks as static code review only. Missing test coverage is not a finding. Pass these limits to every delegate. Report failed or skipped checks accurately.

### GitHub Actions

- **Add or remove shared checks only in `.github/workflows/ci.yml`.** Both pull requests and deployments use its `jobs` list. Keep `deploy.yml` dependent on the single `ci` job so it automatically picks up changes to that list.
- `ci.yml` runs on pull requests targeting `main` or `develop` and supports reuse through `workflow_call`. It currently runs ESLint, TypeScript and Prettier in parallel via `lint.yml`, `typecheck.yml` and `prettier.yml`.
- `.github/workflows/deploy.yml` runs on pushes to `main` and manual dispatches. Its `ci` job calls `ci.yml`. The `deploy` job requires successful CI (`needs: ci`) before building and deploying to production with the Vercel CLI.
- On pushes to `main`, `[no deploy]` in the head commit message skips only the `deploy` job. All CI checks still run.

## Resuming long tasks

When the remaining context or token budget may run out before the task is complete, save a checkpoint in the conversation while there is still room. Include the goal, approved scope and current phase, decisions and constraints, files changed, checks completed and their results, outstanding work or blockers, and the next concrete step. Keep credentials and personal data out of the checkpoint.

When resuming, read the latest checkpoint and subsequent user instructions, then inspect the relevant local files for intervening changes. Continue from the recorded step, preserve existing edits and respect any outstanding phase approval.

## Task triage

Start your first message with the task size (small, medium, or large) and a one-line reason based on scope, complexity, and risk. When two sizes fit equally well, choose the smaller one and mention the uncertainty. If the scope grows beyond the original classification, pause, state the revised size and reason, and follow the new workflow.

- **Small.** For typos, copy, styling tweaks, simple renames, or mechanical edits in one or two files without behavior changes, make the simplest change and verify it directly.
- **Medium.** For a localized behavior change or bug fix within one feature or service, review dependencies and edge cases, share a short plan, then proceed independently.
- **Large.** For new features, cross-feature changes, shared model or API contract changes, or significant design decisions, present the analysis and a phased plan covering impact and verification. Wait for explicit approval before implementing. Stop after each phase for review before continuing.

## Subagent delegation

These are standing instructions for the primary agent to spawn subagents automatically when the criteria below apply. No separate user request for delegation is needed. Respect explicit user preferences, including requests to work alone. Subagents report to the primary agent and must not delegate further.

### When to delegate

- **Small:** Work alone. Skip delegation for mechanical edits, routine explanations and simple checks.
- **Medium:** Spawn a relevant specialist when an independent investigation can proceed alongside the main work. For changes to authorization, data integrity, concurrency or cache correctness, request an independent review from `reviewer`. Delegate the three permitted checks to `qa` when useful. Work alone for a straightforward, tightly coupled fix.
- **Large:** During analysis, delegate independent investigations to the relevant specialists in parallel, with read-only assignments. Consolidate their findings into one plan. Wait for implementation approval. Within each approved phase, delegate independent work with separate file ownership. After integration, use `reviewer` for independent review and `qa` for the three permitted checks on code changes. Stop for user review at phase boundaries as required by task triage.

### Project profiles

Use the named profiles in `.codex/agents/`. Select only the roles needed for the current phase.

| Profile | Responsibility | Write scope |
|---|---|---|
| `frontend` | React, Next.js views, shadcn, accessibility, mobile and PWA behavior | Assigned views and components |
| `backend` | Services, domain rules, Server Actions, route handlers, permissions and caching | Assigned application modules |
| `database` | Supabase, PostgreSQL, RLS, RPCs, migrations and query performance | Assigned local database files and generated database types |
| `reviewer` | Independent review for bugs, regressions, security and maintainability | Read only |
| `qa` | ESLint, TypeScript and Prettier diagnostics only | No file edits |

### Coordination

1. The primary agent owns architecture, shared contracts, user communication and final verification. Give each subagent a concrete goal, phase, permitted files, dependencies, acceptance criteria and expected evidence. Pass along relevant user constraints and skill requirements.
2. Keep assignments within the available concurrency limit. Run independent tasks in parallel and sequence dependent work. Assign each file to one writer at a time. Coordinate shared types before implementation. Only one agent may manage the local database lifecycle. Reserve formatting edits for the primary agent. Assign each verification command to one agent to avoid duplicate runs.
3. Agents share a workspace and inherit session permissions. Treat write scopes as mandatory working instructions. Preserve other edits and report conflicts to the primary agent. All repository restrictions on Git, workflows, deployments, credentials and production access apply to every agent.
4. Wait for delegated results, verify findings against the actual code, resolve conflicts and rerun only the affected permitted checks after fixes. Report confirmed issues, checks performed and limitations. If named profiles are unavailable, give a general subagent the corresponding profile instructions and scope. If delegation is unavailable, perform the checks directly and disclose the limitation.
