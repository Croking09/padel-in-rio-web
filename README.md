<div align="center">
  <img src="./public/opengraph/default-opengraph.png" alt="Pádel in Río"
       width="100%" />
</div>

# 🎾 Pádel in Río Web

Web application for the **Pádel in Río** association, built with Next.js and Supabase. Manages users, bookings, and administrative notifications via Telegram.

## 🛠️ Tech Stack

<p>
  <img src="https://img.shields.io/badge/Next.js-App%20Router-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/Supabase-Database%20%26%20Auth-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-Styling-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Resend-Emails-000000?style=for-the-badge&logo=resend&logoColor=white" alt="Resend" />
  <img src="https://img.shields.io/badge/Vercel-Deployment-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
  <img src="https://img.shields.io/badge/Telegram-Bot-26A5E4?style=for-the-badge&logo=telegram&logoColor=white" alt="Telegram" />
</p>

## ✅ Prerequisites

- 🟢 **Node.js** 26 LTS (26.x)
- 🐳 **Docker** — required for local Supabase development. The Supabase CLI is installed with `npm ci`.
- 🗄️ A Supabase account with a project already created
- 🤖 A Telegram bot created via [@BotFather](https://t.me/BotFather)

## 📥 Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Croking09/padel-in-rio-web.git
   cd padel-in-rio-web
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

## 🔐 Environment Variables

> [!WARNING]
> The `.env.local` file must contain **development keys, never production keys**. Never commit it to git (make sure it's in `.gitignore`).

### 🗃️ Supabase

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Public URL of the Supabase project. |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Anonymous/public key, used on the client and protected by Row Level Security. |
| `SUPABASE_SERVICE_KEY` | Service role key, with full access and no RLS restrictions. Should only be used on the server (API routes / server actions). |
| `SUPABASE_AUTH_GOOGLE_CLIENT_ID` | Client ID of the Google OAuth app configured for social login. |
| `SUPABASE_AUTH_GOOGLE_SECRET` | Client secret associated with the Client ID above. |
| `AUTH_RECOVERY_SECRET` | Server-only signing key for password recovery. Generate a separate key per environment and share it across instances of that environment. |

### Email verification and password recovery

1. Generate a fresh secret with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`. Set `AUTH_RECOVERY_SECRET` in the server environment before deploying. Never use a public prefix. Rotating this key invalidates pending password forms.
2. In Supabase Auth, enable email confirmations and use six-digit email OTPs. The local project sets a one-hour expiry. The UI waits 60 seconds before offering a resend. Supabase enforces its own rate limits.
3. Coordinate the deployment with the email template update. Use [confirmation.html](supabase/templates/confirmation.html) for **Confirm signup** and [recovery.html](supabase/templates/recovery.html) for **Reset password**. Both must include `{{ .Token }}`. If an email hook renders messages, update that renderer too. Local configuration does not update hosted templates. Ask users with an old recovery link to request a fresh code.
4. Verify the production site URL and Google callback allowlist. Keep the existing OAuth callback at `/auth/callback`. OTP recovery needs no new redirect URL or database migration.

Read the email on any device and enter the code in the app where you requested it.

The recovery form requires a signed, HTTP-only cookie bound to the verified user and Supabase session for ten minutes. The server checks it again on submission and clears it after success. This gate applies to the app's recovery form. Supabase still enforces its own authenticated password update policy.

After changing local email templates, restart the Supabase CLI stack with `npx supabase stop` followed by `npx supabase start`. Open [Mailpit](http://localhost:54324) to read local emails.

### 🗺️ Google Maps

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_GOOGLE_MAPS_KEY` | API key for the Google Maps JavaScript API, used to display court locations. Restrict the key by domain before using it in production. |

### 🤖 Telegram

| Variable | Description |
|---|---|
| `TELEGRAM_BOT_TOKEN` | Bot token, generated via [@BotFather](https://t.me/BotFather) when creating the bot with `/newbot`. |
| `TELEGRAM_WEBHOOK_SECRET` | Arbitrary secret sent in the Telegram webhook to verify requests are legitimate and not from third parties. |
| `ADMIN_CHAT_IDS` | Comma-separated list of chat IDs that will receive administrative notifications. |

### ▲ Vercel

| Variable | Description |
|---|---|
| `VERCEL_OIDC_TOKEN` | OIDC token automatically generated by Vercel to authenticate calls between services (e.g. towards Supabase). Injected only in Vercel deployments; no manual setup needed locally. |

## 🚀 Local Development

> [!IMPORTANT]
> Running `npm run db:reset` deletes local database data, including user accounts. After each reset, create at least one admin account using the SQL snippets in `/supabase/snippets`.

1. **(Optional) Start Supabase locally**, if you'd rather not use a remote project:

   ```bash
   npm run supabase:start
   ```

   This usually exposes Supabase Studio at `http://localhost:54323`.

2. **Start the development server**:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser. 🌐

## 📁 Project Structure

```
padel-in-rio-web/
├── public/            # Static assets
├── src/
│   ├── app/           # Routes, pages, and root layout components
│   ├── features/      # Feature components, services, and types
│   ├── lib/           # Shared utilities and integrations
│   ├── shared/        # Reusable components, icons, and UI primitives
│   └── proxy.ts       # Session refresh and route access
└── supabase/          # Migrations, seeds, and local configuration
```

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | 🔥 Starts the development server with hot-reload. |
| `npm run build` | 📦 Generates the production build. |
| `npm run start` | ▶️ Serves the production build generated with `build`. |
| `npm run lint` | 🧹 Runs the linter over the codebase. |
| `npm run lint:fix` | Applies ESLint layout fixes under `src/`. |
| `npm run format` | Applies ESLint layout fixes, then runs Prettier on application source. |
| `npm run format:check` | Checks ESLint and Prettier under `src/` without writing files. |
| `npm run typecheck` | ✅ Runs type checking. |
| `npm run supabase:start` | 🐳 Starts the local Supabase stack. |
| `npm run update-types` | 🔄 Updates `src/lib/database.types.ts` based on the DB schema. |
| `npm run db:reset` | ♻️ Resets the DB to the migrations and updates types. |

## Application formatting

CI checks linting with ESLint, types with TypeScript and formatting with Prettier.

Run `npm run format` to format the application and `npm run format:check` to verify it. Formatting covers JavaScript, TypeScript, JSX, TSX and CSS under `src/`. Generated database types and shadcn primitives in `src/shared/components/ui/` are excluded. Documentation, skills and tooling outside `src/` are also outside this scope. Run `npm run lint` for repository-wide linting.

Place module directives such as `"use client";` or `"use server";` and the `import "server-only";` marker on the first line of their respective files. Leave one blank line below the header. ESLint flags misplaced headers for manual correction. It preserves import order and adds spacing after imports and between declarations. Use blank lines to separate logical steps within functions.

In VS Code, install ESLint (`dbaeumer.vscode-eslint`) and Prettier (`esbenp.prettier-vscode`). The workspace enables Prettier on save for supported source languages and ESLint Stylistic fixes on explicit saves.
