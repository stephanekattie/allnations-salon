/**
 * Writes supabase/seed.sql from the demo content in lib/content.ts, so the database
 * starts with exactly what the demo site shows.
 *
 * Run with: node scripts/generate-seed.ts   (Node 22.18+ runs TypeScript directly)
 */
import { writeFileSync } from "node:fs";
import { braidStyles, hours, otherPrices, salon, services, womenPrices } from "../lib/content.ts";

const q = (s: string) => `'${s.replace(/'/g, "''")}'`;
const cents = (euros: number) => Math.round(euros * 100);

/** Which service card each price counts towards (for "from €…" on the cards). */
function serviceFor(audience: string, groupId: string, nameEn: string): string | null {
  if (audience === "women") {
    if (groupId === "braids") return nameEn === "Dreadlocks" ? "locs" : "braids";
    return groupId; // cuts, weaves, colour, treatments
  }
  if (audience === "men") return nameEn === "Colour" ? "colour" : "cuts";
  // Children: only braids count towards a card, so the cards show the same "from" prices as the demo.
  return /cornrows|twists/i.test(nameEn) ? "braids" : null;
}

/** Braid style descriptions from the demo, matched to price list items by price and Dutch name. */
const braidDescriptions = new Map<string, { nl: string; en: string }>([
  ["Cornrows (eigen haar)", braidStyles[0].text],
  ["Twisten", braidStyles[1].text],
  ["Crochet braids", braidStyles[2].text],
  ["Vlechten met nephaar", braidStyles[3].text],
  ["Knotless braids", braidStyles[4].text],
]);

const out: string[] = [];
out.push(`-- Starting data for All Nations Kapsalon, generated from lib/content.ts by scripts/generate-seed.ts.
-- Run once in the Supabase SQL Editor, after migrations/0001_initial.sql.
-- Safe to re-run: it does nothing if the salon already exists.
-- Text in [square brackets] is draft text for Mariam to check.

do $$
declare
  s uuid;
  g uuid;
  svc jsonb := '{}'::jsonb;
  sid uuid;
begin
  if exists (select 1 from public.salons where slug = 'all-nations') then
    raise notice 'Salon all-nations already exists, skipping seed.';
    return;
  end if;

  insert into public.salons (slug, name, phone, whatsapp, email, street, postcode, city, instagram)
  values ('all-nations', ${q(salon.name)}, ${q(salon.phone)}, ${q(salon.phone)}, ${q(salon.email)},
          ${q(salon.street)}, ${q(salon.postcode)}, ${q(salon.city)}, null)
  returning id into s;

  -- Opening hours
  insert into public.opening_hours (salon_id, weekday, status, opens_at, closes_at) values
`);
out.push(
  hours
    .map((d, i) => {
      if (d.closed) return `    (s, ${i + 1}, 'closed', null, null)`;
      if (d.byAppointment) return `    (s, ${i + 1}, 'on_request', null, null)`;
      const [open, close] = d.hours!.en.split(" – ");
      return `    (s, ${i + 1}, 'open', '${open}', '${close}')`;
    })
    .join(",\n") + ";\n\n  -- Services\n",
);

services.forEach((sv, i) => {
  out.push(
    `  insert into public.services (salon_id, key, name_nl, name_en, text_nl, text_en, sort_order)\n` +
      `  values (s, ${q(sv.id)}, ${q(sv.name.nl)}, ${q(sv.name.en)}, ${q(sv.text.nl)}, ${q(sv.text.en)}, ${i}) returning id into sid;\n` +
      `  svc := svc || jsonb_build_object(${q(sv.id)}, sid);\n`,
  );
});

const svcRef = (key: string | null) => (key ? `(svc->>${q(key)})::uuid` : "null");

function group(audience: string, groupId: string, title: { nl: string; en: string }, link: string | null, order: number, rows: { name: { nl: string; en: string }; price: number }[]) {
  out.push(
    `\n  insert into public.price_groups (salon_id, audience, name_nl, name_en, service_id, sort_order)\n` +
      `  values (s, ${q(audience)}, ${q(title.nl)}, ${q(title.en)}, ${svcRef(link)}, ${order}) returning id into g;\n` +
      `  insert into public.price_items (salon_id, group_id, service_id, name_nl, name_en, description_nl, description_en, price_cents, sort_order) values\n` +
      rows
        .map((r, j) => {
          const d = audience === "women" ? braidDescriptions.get(r.name.nl) : undefined;
          return `    (s, g, ${svcRef(serviceFor(audience, groupId, r.name.en))}, ${q(r.name.nl)}, ${q(r.name.en)}, ${q(d?.nl ?? "")}, ${q(d?.en ?? "")}, ${cents(r.price)}, ${j})`;
        })
        .join(",\n") +
      ";\n",
  );
}

out.push("\n  -- Price list");
womenPrices.forEach((g, i) => group("women", g.id, g.title, g.linkToBraids ? "braids" : null, i, g.rows));
otherPrices.forEach((g) => group(g.id, g.id, g.title, null, 0, g.rows));

out.push("end $$;\n");

writeFileSync(new URL("../supabase/seed.sql", import.meta.url), out.join(""));
console.log("Wrote supabase/seed.sql");
