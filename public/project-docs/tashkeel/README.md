# Tashkeel

Tashkeel is a bilingual platform for learning programming. Visitors can browse courses and learning tracks in English and Arabic, open course pages, and watch free previews where available. Signed-in students can request enrollment. The application includes separate workspaces for students, instructors, moderators, and administrators.

[Live site](https://tashkeel-ten.vercel.app/) · [Course catalog](https://tashkeel-ten.vercel.app/en/courses) · [Example course](https://tashkeel-ten.vercel.app/en/courses/git-github) · [Learning tracks](https://tashkeel-ten.vercel.app/en/tracks)

## Stack

- Next.js App Router, React, and TypeScript
- Tailwind CSS and shared UI components
- Supabase Auth, PostgreSQL, and Storage

## Run locally

Use Node.js 22 or newer and npm. The repository's lockfile pins Supabase JS to a version that requires Node.js 22. Create a separate Supabase project for development, so the setup SQL and test accounts stay separate from production.

```sh
git clone https://github.com/omarabdo1414/Tashkeel.git
cd Tashkeel
npm ci
cp .env.example .env.local
```

In PowerShell, use `Copy-Item .env.example .env.local` for the final command.

Fill in the variables already listed in `.env.example`.

| Variable | Used for |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL of your Supabase project |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Browser-safe Supabase anon or publishable key. Keep the variable name used by this codebase. |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only service role key used by privileged features such as issuing signed recording URLs. Keep it out of the browser and version control. |

In your development project's Supabase SQL Editor, apply the scripts under `docs/plan/` in dependency order.

1. `supabase-schema.sql` creates the core tables, row-level security policies, and initial catalog data.
2. `mvp-dashboards-tracks.sql` adds catalog metadata and dashboard functions.
3. `recorded-lesson-pilot.sql` sets up private recording storage and related database changes.
4. `enrollment-requests.sql` adds statuses and policies for enrollment requests.
5. `lesson-descriptions.sql` adds optional lesson descriptions.
6. `lesson-posters.sql` adds storage support for lesson thumbnails.

Enable email/password sign-in in Supabase Auth. If email confirmation is enabled, add `http://localhost:3000/**` to the redirect allow list for your development project. The student signup flow redirects to the locale-prefixed `/en/auth/callback` or `/ar/auth/callback` route. Use your own test accounts. For an administrator account, the schema includes a commented bootstrap example that links an existing Auth user to its application role.

```sh
npm run dev
```

Open [localhost:3000](http://localhost:3000). Try the public catalog in both languages, then use a test student account to check sign-in and enrollment requests.

The setup scripts create the database structures and seed data. To exercise video playback or enrolled-student flows in your own Supabase project, you also need lesson records, corresponding recording files, and an eligible test enrollment.

## Build and checks

```sh
npm run lint
node --test
npm run build
npm run start
```

`npm run start` serves the production build. Use the same environment variables when deploying the app. Configure the deployed application's auth redirect URLs for your production domain.

## Code map

| Path | Responsibility |
| --- | --- |
| `app/courses/`, `app/tracks/` | Public catalog and detail pages |
| `app/student/`, `app/teacher/`, `app/moderator/`, `app/admin/` | Role-specific screens |
| `app/api/recordings/` | Recording access, poster, and progress endpoints |
| `lib/auth/` | Supabase clients and session/profile helpers |
| `docs/plan/*.sql` | Database, policies, and recording storage setup |

[Next.js installation requirements](https://nextjs.org/docs/app/getting-started/installation) · [Supabase Next.js setup](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs) · [Supabase Auth redirect URLs](https://supabase.com/docs/guides/auth/redirect-urls)
