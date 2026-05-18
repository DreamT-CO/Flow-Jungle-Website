# FLOW Jungle Residency

A Next.js 14 (App Router) marketing site for FLOW Jungle Residency, with a built-in CRM
for editing the public copy and photos. Tailwind + shadcn/ui for styling; Supabase for
auth, database, and image storage.

The public site reads content from Supabase but falls back to bundled defaults, so it
renders correctly even before Supabase is wired up.

## Stack

- **Next.js 14 (App Router)** — server components, server actions
- **TypeScript** + **Tailwind CSS** + **shadcn/ui**
- **Supabase** — Auth, Postgres, Storage (`@supabase/ssr`)
- **Vercel** — hosting target

## Local development

```bash
npm install
cp .env.example .env.local   # then fill in Supabase values (optional for first run)
npm run dev
```

Visit http://localhost:3000. The site works without Supabase configured — the CRM at
`/admin` will tell you to add env vars when it's ready.

## Supabase setup

1. Create a project at https://supabase.com.
2. **SQL Editor → New query**, paste the contents of
   [`supabase/migrations/0001_init.sql`](./supabase/migrations/0001_init.sql), and run it.
   This creates the `profiles`, `site_content`, `media`, `retreats`, `bookings` tables,
   the `site-media` storage bucket, RLS policies, and the new-user trigger.
3. In **Project Settings → API**, copy:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY` (server-only — never expose to the
     browser; used for uploads via the service role).
4. Add those three vars to `.env.local` for development and to **Vercel → Project
   Settings → Environment Variables** for production.

### Create the first admin

There is no public sign-up. Auth is intentionally locked to existing Supabase users:

1. In Supabase **Authentication → Users → Add user**, create the account you want as
   admin (email + password — uncheck "Send invite" if you'd rather set the password
   directly).
2. The trigger from the migration auto-creates a `profiles` row for that user with
   `role = 'viewer'`.
3. Promote them with one SQL statement:

   ```sql
   update public.profiles set role = 'admin' where email = 'you@example.com';
   ```

4. Sign in at `/admin/login`.

To grant another admin later, repeat steps 1–3 with their email.

## What the CRM controls

- **Site Text** (`/admin/content`) — every headline, caption, paragraph, and CTA used
  on the public site. Fields are grouped by page. Empty fields revert to bundled
  defaults (see [`lib/content-defaults.ts`](./lib/content-defaults.ts)).
- **Photos** (`/admin/media`) — upload replacements for any of the 12 photos used
  across the site. Uploads land in the `site-media` Storage bucket; old files are
  cleaned up automatically. Reset to revert to the bundled image in `public/images/`.
- **Retreats** (`/admin/retreats`) — add, edit, reorder, or delete the retreats shown
  in the "Upcoming Retreats" section.
- **Bookings** (`/admin/bookings`) — read-only inbox for the booking-form submissions
  from `/booking`.

After any change, the homepage and affected pages revalidate automatically.

## Deploy to Vercel

1. Push this repo to GitHub.
2. In Vercel, **New Project → Import** the repo. Framework preset: Next.js (auto).
3. Add the three Supabase env vars (URL, anon, service role) under **Environment
   Variables**.
4. Deploy. That's it — `next.config.mjs` already whitelists the Supabase storage host
   for `next/image`.

## Project layout

```
app/
├── (site)/             # public marketing pages (Navbar + Footer layout)
│   ├── page.tsx        #   /
│   ├── about/
│   ├── bungalows/
│   ├── experiences/
│   ├── gallery/
│   └── booking/
├── admin/              # CRM (auth-gated by middleware)
│   ├── login/
│   ├── content/        #   text editor
│   ├── media/          #   photo uploader
│   ├── retreats/       #   retreat calendar editor
│   └── bookings/       #   booking inbox
├── api/
│   ├── booking/        #   POST: save a booking request
│   └── admin/media/    #   POST/PATCH/DELETE: photo uploads
├── globals.css
└── layout.tsx          # root layout, providers, fonts
components/             # Navbar, Footer, ScrollReveal, RetreatCalendar, etc.
└── ui/                 # shadcn/ui primitives
lib/
├── content-defaults.ts # default text + image map
├── site-content.ts     # getSiteContent / getRetreats (server-cached)
└── supabase/           # client/server/admin/middleware/types
middleware.ts           # gates /admin/* via Supabase session
public/images/          # bundled defaults referenced by content-defaults.ts
supabase/migrations/    # SQL to bootstrap a fresh project
```

## Scripts

- `npm run dev` — local dev server
- `npm run build` — production build
- `npm run start` — run the production build
- `npm run typecheck` — TypeScript check (no emit)
- `npm run lint` — Next.js lint
