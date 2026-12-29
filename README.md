<p align="center">
  <img src="public/Logo.png" alt="Job Tracker logo" width="160">
</p>

# Job Tracker

Job Tracker is a Next.js application for managing job applications and interview progress.

**Live app:** [job-tracker-one-weld.vercel.app](https://job-tracker-one-weld.vercel.app/)

## Features

- Sign in with GitHub, Google, or email and password.
- Track applications on a board and update their status.
- Review application statistics on a dashboard.
- Schedule and track interviews.
- View application details.
- Manage profile and reminder preferences in settings.
- Export application data as CSV.
- Send interview and follow-up reminders through an email endpoint.

## Tech stack

- Next.js 16 App Router, React 19, and TypeScript
- NextAuth
- Prisma 7 with PostgreSQL and the `pg` adapter
- Tailwind CSS 4
- Zod, bcryptjs, Nodemailer, and Lucide React
- Prisma CLI, ESLint, Prettier, and `tsx`

## Setup

Requirements: Node.js, npm, and a PostgreSQL database.

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the repository root and set the required variables from the table below.
3. Generate the Prisma client:

   ```bash
   npm run prisma:generate
   ```

4. Apply the Prisma schema to your database:

   ```bash
   npm run prisma:push
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

   The app is available at [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable | Required? | Default | Purpose |
| --- | --- | --- | --- |
| `DATABASE_URL` | Yes | None | PostgreSQL connection string. |
| `AUTH_SECRET` | Yes in production | None | Secret used by Auth.js. |
| `AUTH_GITHUB_ID` | Optional | None | GitHub OAuth client ID; configure with its secret to enable GitHub sign-in. |
| `AUTH_GITHUB_SECRET` | Optional | None | GitHub OAuth client secret. |
| `AUTH_GOOGLE_ID` | Optional | None | Google OAuth client ID; configure with its secret to enable Google sign-in. |
| `AUTH_GOOGLE_SECRET` | Optional | None | Google OAuth client secret. |
| `SMTP_HOST` | Optional | `smtp.gmail.com` | SMTP server hostname. |
| `SMTP_PORT` | Optional | `587` | SMTP server port; port `465` enables secure transport. |
| `SMTP_USER` | Optional | None | SMTP username; required with `SMTP_PASS` to send email. |
| `SMTP_PASS` | Optional | None | SMTP password; required with `SMTP_USER` to send email. |
| `EMAIL_FROM` | Optional | `SMTP_USER` | Sender address for reminder emails. |
| `CRON_SECRET` | Optional | None | Bearer token required by the reminder endpoint when set. |
| `NEXT_PUBLIC_APP_URL` | Optional | `http://localhost:3000` | Base URL used in reminder email links. |

## NPM scripts

| Script | Command |
| --- | --- |
| `dev` | `next dev` |
| `build` | `next build` |
| `start` | `next start` |
| `lint` | `eslint` |
| `prisma:generate` | `prisma generate --config prisma7.config.ts` |
| `prisma:migrate` | `prisma migrate dev --config prisma7.config.ts` |
| `prisma:push` | `prisma db push --config prisma7.config.ts` |
| `prisma:studio` | `prisma studio --config prisma7.config.ts` |
| `postinstall` | `prisma generate --config prisma7.config.ts` |

## Email reminders

The reminder endpoint is `GET /api/cron/reminders`. When `CRON_SECRET` is set, send it as:

```http
Authorization: Bearer <CRON_SECRET>
```

`vercel.json` configures Vercel Cron to call this endpoint daily at 09:00 UTC. If deploying outside Vercel, configure an external scheduler.

## Seed data

Run the seed with:

```bash
npx tsx prisma/seed.ts
```

**Warning: this seed DELETES all existing users, applications, and interviews before adding demo data. Do not run it against data you need to keep.**

## Project structure

```text
prisma/
  schema.prisma
  seed.ts
src/
  actions/                 Server actions
  app/
    (app)/                 Board, dashboard, interviews, settings, applications
    (auth)/                Login and registration
    api/                   Auth, reminders, export, interviews, and profile routes
  components/
    forms/                 Application and interview forms
    providers/             Skeleton provider
    ui/skeleton.tsx
  generated/prisma/        Generated Prisma client
  lib/                     Auth, mail, Prisma, statistics, and validators
  proxy.ts
prisma7.config.ts
```

## Known limitations

- `/api/export` exports application records without checking the signed-in user.
- `/api/interviews` returns interview and application records without checking the signed-in user.
- Some server actions do not verify record ownership before updating or deleting records.
- The reminder endpoint is unauthenticated if `CRON_SECRET` is unset.
