# All Nations Kapsalon – project brief

Handoff from the planning and design chat (13 Dec 2026). Put this file in the root of the
`allnations-salon` repository as `CLAUDE.md` so Claude Code reads it automatically.

## The project

- **Client:** All Nations Kapsalon, a hair salon at Lange Mare 42, 2312 GS Leiden (NL).
  Owner: Mariam Jalloh. Phone 06 87 43 11 18, allnationskapsalon@gmail.com.
- **Built by:** Steph, who wants Mariam to manage everything herself, so Steph doesn't have to keep making edits.
- **Old site:** allnationskapsalon.com (WordPress, custom "hairsaloon" theme). The new site replaces it.
- **Design mockups:** https://claude.ai/artifact/HizJvxwix1Kkh5rbkahtLj
  (canvas pages: *English*, *Nederlands*, *Admin*). This is the visual reference for every screen.
- **Repo:** github.com/stephanekattie/allnations-salon (public). It's deployed on Vercel and every push to `main` deploys.

## Decisions already made (don't revisit without asking Steph)

| Topic | Decision |
|---|---|
| Platform | Custom app, no WordPress, no website builder |
| Stack | Next.js (App Router, TypeScript) on Vercel + Supabase (Postgres, Auth, Storage) + Resend (email) |
| Languages | Public site in **Dutch (default) and English**. Admin panel **English only** (Mariam's main language) |
| Brand | Keep her logo and colours: ochre `#E1AB47`, ink `#1C1712`, cream `#FBF5EA`, copper `#8A4F2A`. Fonts: Playfair Display (headings), DM Sans (body) |
| Bookings | **Booking requests**, not instant booking. The customer picks a service and a preferred time; Mariam accepts, suggests another time, or declines. Our own system, no Salonized/Treatwell/Fresha (to avoid monthly fees) |
| Reminders | **Email only** (confirmation + reminder the day before). No SMS/WhatsApp messages |
| Shop | Products with category filters (Hair extensions, Shampoo & conditioner, Styling, Treatments, Accessories). Customers choose: **reserve and pay in the salon, or pay online with Mollie** (decided 13 Dec 2026, replaces "no online payments yet") |
| Product options | Hair extensions have options: length, colour (1, 1B, 2, 4, 27, 30, 613), texture. Stock can be per option |
| WhatsApp | Only `wa.me` click-to-chat links (free). No WhatsApp Business API |
| Admin | **Phone-first.** Mariam has no computer in the salon and manages everything from her phone. Desktop layout is secondary |
| Menu | Services, Prices, Products, About us, Contact + "Book an appointment" button. No "Kids" in the menu (kids content stays on home, services and prices) |
| Draft text | Anything in `[square brackets]` was written by Claude and must be checked by Mariam. Keep the brackets until she confirms |
| Photos | Not committed to the public repo (some show people). Uploaded through the admin into Supabase Storage |

## Current state (step 0 – done)

The demo is live: all public pages work in NL and EN with sample data, and the forms are demo-only (a banner says so).

```
app/[locale]/layout.tsx           root layout (html lang, Google Fonts link)
app/[locale]/[[...slug]]/page.tsx one catch-all route; resolves slug → page via lib/i18n.ts
lib/i18n.ts                       locales, per-language paths (/nl/prijzen ↔ /en/prices), href(), resolve()
lib/content.ts                    ALL sample data: salon info, hours, services, price list, braid styles, products, booking services
lib/ui.ts                         shared UI strings (NL/EN)
components/SiteChrome.tsx         Header (top bar, NL/EN switch, nav, mobile menu), Footer, Hero, Cta, Photo placeholder
components/pages/*.tsx            one component per page
components/ShopGrid.tsx, ProductDetail.tsx, ContactForm.tsx, TodayHours.tsx  (client components)
app/globals.css                   design tokens + layout classes
```

Page paths: `/nl` `/en` · `prijzen|prices` · `diensten|services` · `diensten/vlechten|services/braids` ·
`producten|products` · `producten/[slug]|products/[slug]` · `over-ons|about` · `contact` · `afspraak|booking` · `privacy`.
`/` redirects to `/nl`.

## Step 1 – admin (built, branch `step-1-admin`)

- Public pages read from Supabase through `lib/site.ts`, falling back to `lib/content.ts` when the database isn't available.
- Pages stay static; admin saves call `refreshWebsite()` (`lib/revalidate.ts`), plus `revalidate = 3600` as a safety net.
- Editable text blocks and their defaults: `lib/texts.ts`. Photo places: `lib/photo-slots.ts`.
- Schema: `supabase/migrations/0001_initial.sql`; seed generated from `lib/content.ts` by `scripts/generate-seed.ts`.
- Admin lives in `app/admin/` with its own root layout and `admin.css`. `proxy.ts` only runs on `/admin`.
- Still on demo data: products (step 3), booking services list (step 2), privacy text (step 4).

## Next steps

### 1. Admin: login and editing content
- Supabase Auth: email login for Mariam (magic link or password). Only admins can use `/admin`.
- Move everything in `lib/content.ts` into the database. Public pages read from the database; static generation plus revalidation after edits is fine.
- Admin screens (mobile-first, English):
  - **Services & prices:** groups (Women, Men, Girls, Boys and the women's sub-groups), each item with NL+EN name, "from" price, duration (needed for bookings), active/inactive, order.
  - **Opening hours:** per weekday open/close, closed, or "by appointment"; plus blocked days (holidays).
  - **Page text:** the editable blocks per page in NL+EN (hero text, intros, kids text, about story, FAQ, privacy text).
  - **Photos:** upload/replace for each photo slot (hero, kids, Mariam portrait, salon photos, service photos, braids gallery).
- One `salon` record holds name, address, phone, email, Instagram, colours and logo. **Design the schema multi-salon-ready** (every table has a `salon_id`), because Steph may later sell this to other salons. Don't build multi-salon features yet.
- Row Level Security on every table: anyone can read published content; only admins can write.

### 2. Booking requests
- Public booking page (design exists at `/[locale]/booking`). Steps: service → preferred day + time → details (name, phone, email, optional note, "email me a reminder" checkbox).
- Available times come from opening hours, service duration, blocked time and confirmed bookings. Time zone `Europe/Amsterdam`. Wednesday closed; Monday "by appointment" (shows a call-us message).
- Statuses: `requested` → `confirmed` | `declined` | `rescheduled_proposed` → `cancelled` / `completed`.
- Admin (phone): **Requests** list with one-tap Accept / Suggest other time / Decline and a call button; **Calendar** day view (with week view on desktop); **Block time off**; **Add appointment** manually (for phone bookings).
- Emails via Resend, **in the language the customer booked in**: request received (to customer), new request (to Mariam), confirmed, declined, alternative time suggested, reminder the day before (cron, e.g. Vercel Cron).
- Prevent double booking on confirm.

### 3. Shop: reservations and stock
- Products: NL+EN name and description, category, brand, price, photos, visible on site, options (length/colour/texture) with stock per variant.
- Public: shop grid with filters, product page with options, **Reserve for pickup** form (name, phone, email, quantity), with a choice to pay in the salon or online (Mollie).
- Reservations hold stock (shown stock = stock − open reservations). Statuses: `new` → `contacted` → `ready_for_pickup` → `picked_up` | `cancelled`.
- Admin (phone): product list with quick −/+ stock buttons, low-stock / sold-out labels, open-reservations banner, add/edit product, reservations list.
- Emails: reservation received (customer + Mariam).
- Online payment via Mollie (iDEAL, cards) as an alternative to paying in the salon. Stock is held while a payment is pending and released if it fails or expires. Later: basket, delivery, terms and returns policy.

### 4. Go live
- Move allnationskapsalon.com to Vercel (DNS). Gmail is not affected.
- 301 redirects from the old WordPress paths:
  `/index.php/our-services-products/` → `/nl/diensten` · `/index.php/pricelist/` → `/nl/prijzen` · `/index.php/kids/` → `/nl/prijzen#kids` ·
  `/index.php/products/` → `/nl/producten` · `/index.php/sample-page/` → `/nl/over-ons`.
- SEO basics: per-page titles and descriptions, `hreflang` (already set), LocalBusiness/HairSalon structured data (name, address, hours, phone), sitemap, robots, image alt texts. Make sure name, address and hours match her Google Business Profile.
- Remove the demo banner. Finalise the privacy page (KvK number, retention periods, and the processors: Vercel, Supabase, Resend, plus their data locations). Prefer EU regions for Supabase and Resend.
- Consider making the repo private before real customer data goes in. Secrets only in Vercel environment variables.

## Open questions for Mariam

- Everything in `[square brackets]` on the site (service descriptions, braid styles, how-to-prepare steps, FAQ answers, about story, product texts).
- **"Spijken"** on her price list: what is it? (shown in English as "Spijken [?]")
- Is **Föhnen at €80** correct?
- Durations for each service (needed for booking).
- Extensions: do customers bring their own hair or buy it from her? How many packs are needed for common styles?
- Years for her timeline (training, chair rental in The Hague, opening on 1 April).
- Instagram handle, KvK number, cancellation policy (draft: free up to 24 h before), payment in the salon.
- Which brands she stocks, and her real product list with prices and stock.
- Photos.

## Working notes

- Keep every customer-facing string bilingual (`{ nl, en }`). Admin strings are English only.
- Keep the look identical to the mockups; check new screens at phone width (390 px) first.
- Don't put photos of people or customer data in the repo.
