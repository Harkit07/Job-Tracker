# Job Tracker

Job Tracker is a full-stack application for organizing job applications, tracking application progress, preparing for interviews, and monitoring job-search activity.

The project is built with Next.js 16 and React 19. It includes landing, authentication, application board, dashboard, interview, settings, and application detail interfaces.

## Features

- User sign-in and registration interfaces
- Kanban-style application board with drag-and-drop components
- Dashboard analytics and application funnel views
- Interview scheduling and tracking screens
- Application data export endpoint
- Automated reminder endpoint
- PostgreSQL persistence through Prisma 7

## Tech Stack

- Next.js 16 with the App Router
- React 19 and TypeScript
- Tailwind CSS 4
- Prisma 7 with PostgreSQL
- NextAuth
- React Hook Form and Zod
- TanStack Query
- Recharts
- dnd-kit
- Vitest and Playwright
- ESLint and Prettier

## Current Status

The repository contains the application UI, route structure, authentication setup, Prisma configuration, server actions, validation modules, and API route shells. Several modules are still being connected to the database and authentication services.

- Landing, sign-in, and registration pages are implemented.
- Application board, dashboard, interviews, settings, and detail routes are present.
- Prisma 7 is configured for PostgreSQL.
- Application, interview, authentication, and statistics modules are available for further implementation.
- Automated reminder and data export API routes are included.
- Accounts are created through the sign-in and registration flows; no guest account is included.

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm
- A PostgreSQL database

### Installation

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root and add your PostgreSQL connection string:

   ```env
   DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE"
   AUTH_SECRET="generate-a-secure-random-secret"
   ```

   Add provider credentials and any Redis, email, or reminder integration variables required by the authentication and automation features before enabling them.

3. Generate the Prisma client:

   ```bash
   npx prisma generate
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL database connection string |
| `AUTH_SECRET` | Secret used by Auth.js to sign and encrypt sessions |

Environment variable names may need to match the provider configuration used in `src/lib/auth.ts` and the API routes.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npx prisma generate` | Generate the Prisma client |
| `npx prisma migrate dev` | Create and apply a development migration |
| `npx prisma studio` | Open Prisma Studio |

## Project Structure

```text
Job Tracker/
├── prisma/
│   ├── schema.prisma             # PostgreSQL datasource and database models
│   └── seed.ts                   # Database seed placeholder
├── public/
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
├── src/
│   ├── actions/
│   │   ├── application.actions.ts  # Application CRUD and workflow server actions
│   │   ├── auth.actions.ts         # Authentication server actions
│   │   └── interview.actions.ts    # Interview scheduling and management actions
│   ├── app/
│   │   ├── (app)/                  # Authenticated application routes
│   │   │   ├── applications/
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx    # Application detail page
│   │   │   ├── board/
│   │   │   │   └── page.tsx        # Kanban-style application board
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx        # Job-search dashboard
│   │   │   ├── interviews/
│   │   │   │   └── page.tsx        # Interview schedule and tracking
│   │   │   ├── settings/
│   │   │   │   └── page.tsx        # Account and application settings
│   │   │   └── layout.tsx          # Shared authenticated layout
│   │   ├── (auth)/                 # Public authentication routes
│   │   │   ├── login/
│   │   │   │   └── page.tsx        # Login page
│   │   │   └── register/
│   │   │       └── page.tsx        # Registration page
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   │   └── [...nextauth]/
│   │   │   │       └── route.ts  # NextAuth API handler
│   │   │   ├── cron/
│   │   │   │   └── reminders/
│   │   │   │       └── route.ts    # Scheduled reminder endpoint
│   │   │   └── export/
│   │   │       └── route.ts        # Application data export endpoint
│   │   ├── error.tsx               # Application error UI
│   │   ├── globals.css             # Global styles and Tailwind configuration
│   │   ├── icon.png                # Application icon
│   │   ├── layout.tsx              # Root layout and global fonts
│   │   ├── not-found.tsx           # Custom 404 page
│   │   └── page.tsx                # Public landing page
│   ├── components/
│   │   ├── board/                  # Board and drag-and-drop components
│   │   │   ├── Board.tsx
│   │   │   ├── Card.tsx
│   │   │   └── Column.tsx
│   │   ├── charts/                 # Dashboard charts
│   │   │   ├── Funnel.tsx
│   │   │   └── WeeklyBar.tsx
│   │   ├── forms/                  # Application and interview forms
│   │   │   ├── ApplicationForm.tsx
│   │   │   └── InterviewForm.tsx
│   │   └── ui/                     # Reusable UI components
│   │       ├── button.tsx
│   │       └── input.tsx
│   ├── lib/
│   │   ├── auth.ts                 # Authentication configuration
│   │   ├── prisma.ts               # Prisma client
│   │   ├── position.ts             # Kanban positioning helpers
│   │   ├── stats.ts                # Dashboard statistics
│   │   ├── utils.ts                # Shared utility functions
│   │   └── validators/
│   │       ├── application.ts      # Application validation schemas
│   │       ├── auth.ts             # Authentication validation schemas
│   │       └── interview.ts        # Interview validation schemas
│   └── proxy.ts                    # Next.js request proxy configuration
├── .env                            # Local environment variables
├── AGENTS.md                       # Repository-specific agent instructions
├── components.json                 # shadcn/ui configuration
├── eslint.config.mjs               # ESLint configuration
├── next.config.ts                  # Next.js configuration
├── next-env.d.ts                   # Generated Next.js types
├── package.json                    # Dependencies and npm scripts
├── package-lock.json               # npm dependency lockfile
├── prisma7.config.ts               # Prisma 7 datasource configuration
├── skills-lock.json                # Installed project skills
└── tsconfig.json                   # TypeScript configuration
```

## Development Notes

- TypeScript strict mode is enabled.
- The Prisma client is generated in `src/generated/prisma`.
- Prisma configuration is defined in `prisma7.config.ts`.
