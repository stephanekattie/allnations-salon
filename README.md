# All Nations Kapsalon – website

The new website for All Nations Kapsalon in Leiden, in Dutch and English, with an admin panel for Mariam.

Text in `[square brackets]` is a draft that Mariam still needs to check.

| Step | What | Status |
|---|---|---|
| 0 | Public pages in NL/EN with sample data | ✅ |
| 1 | Admin: login, services & prices, hours, texts, photos, salon details (Supabase) | ✅ built, needs database setup |
| 2 | Booking requests, calendar, confirmation and reminder emails (Resend) | ⏳ |
| 3 | Shop reservations and stock | ⏳ |
| 4 | Go live on allnationskapsalon.com, redirects, privacy | ⏳ |

## How content works

The public pages read from Supabase (`lib/site.ts`). If Supabase isn't set up or can't be reached,
they show the demo content from `lib/content.ts`, so the site never breaks.

Pages are static. When Mariam saves something in the admin, every page is rebuilt straight away
(`lib/revalidate.ts`). As a safety net they also refresh every hour.

- `lib/site.ts` – loads salon details, hours, services, prices, page text and photos
- `lib/texts.ts` – the editable text blocks per page, with their default text
- `lib/photo-slots.ts` – the places on the site where a photo can go
- `app/admin/` – the admin panel (English, phone-first)
- `supabase/migrations/0001_initial.sql` – tables, access rules, photo storage
- `supabase/seed.sql` – starting data, generated from `lib/content.ts` with `node scripts/generate-seed.ts`

## Setting up the database (once)

1. **Tables and starting data.** In the Supabase dashboard, open **SQL Editor** and run, in this order:
   `supabase/migrations/0001_initial.sql`, then `supabase/seed.sql`.
2. **Mariam's login.**
   - **Authentication → Users → Add user → Create new user**: her email and a password, tick *Auto confirm user*.
   - Turn off public sign-ups: **Authentication → Sign In / Providers → Allow new users to sign up** (off).
   - Link her account to the salon in the SQL Editor (do the same for your own account if you want to log in too):
     ```sql
     insert into public.salon_members (salon_id, user_id, role)
     select s.id, u.id, 'owner'
     from public.salons s, auth.users u
     where s.slug = 'all-nations' and u.email = 'HER-EMAIL-HERE';
     ```
3. **Settings.** Copy `.env.example` to `.env.local` and fill in the values. On Vercel, add the same three
   variables under **Project → Settings → Environment Variables**, then redeploy.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 (it redirects to `/nl`). The admin is at http://localhost:3000/admin.

## Where things are

- `lib/content.ts` – demo content (used as the fallback, and to generate the seed)
- `lib/i18n.ts` – languages and page addresses (`/nl/prijzen` ↔ `/en/prices`, …)
- `components/pages/` – one file per page
- `app/globals.css` – colours, fonts and layout of the public site; `app/admin/admin.css` – the admin
