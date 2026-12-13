# All Nations Kapsalon – website (demo)

The new website for All Nations Kapsalon in Leiden, in Dutch and English.

**Status: step 1 of 5 – demo.** All public pages work with sample content.
Forms (booking requests, product reservations, contact) are not sent yet.
Text in `[square brackets]` is a draft that Mariam still needs to check.

| Step | What | Status |
|---|---|---|
| 1 | Public pages in NL/EN with sample data | ✅ |
| 2 | Admin: login, services & prices, hours, texts, photos (Supabase) | ⏳ |
| 3 | Booking requests, calendar, confirmation and reminder emails (Resend) | ⏳ |
| 4 | Shop reservations and stock | ⏳ |
| 5 | Go live on allnationskapsalon.com, redirects, privacy | ⏳ |

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 (it redirects to `/nl`).

## Where things are

- `lib/content.ts` – salon details, opening hours, services, prices, products (moves to the database in step 2)
- `lib/i18n.ts` – languages and page addresses (`/nl/prijzen` ↔ `/en/prices`, …)
- `components/pages/` – one file per page
- `app/globals.css` – colours, fonts and layout

## Deploy on Vercel

Import this repository in Vercel (Add New → Project). No settings or environment variables are needed for the demo.
