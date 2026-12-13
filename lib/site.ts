import "server-only";
import { cache } from "react";
import * as demo from "./content";
import type { L } from "./i18n";
import { photoUrl } from "./photo-slots";
import { createPublicClient } from "./supabase/public";
import type { Texts } from "./texts";

/**
 * Everything the public website shows that Mariam can edit.
 * Read from Supabase; if Supabase isn't set up or can't be reached, the demo content
 * from lib/content.ts is used instead, so the site never breaks.
 */

export type SitePhoto = { url: string; alt: L };

export type SiteSalon = {
  name: string;
  tagline: string;
  street: string;
  postcode: string;
  city: string;
  phone: string;
  phoneHref: string;
  whatsapp: string;
  instagramHandle: string; // "@name", or a [draft] placeholder when not set
  whatsappHref: string;
  email: string;
  instagram: string;
  mapsHref: string;
};

export type SitePriceRow = { name: L; price: number; isFrom?: boolean; minutes?: number; bookable?: boolean; service?: string; description?: L };

/** A service customers can pick on the booking page. */
export type BookingService = { group: "women" | "men" | "girls" | "boys"; name: L; price: number; minutes: number | null; duration: L };
export type SitePriceGroup = { id: string; title: L; rows: SitePriceRow[]; link?: string };
export type SiteService = { id: string; name: L; text: L; from: number | null; photo?: SitePhoto };

export type SiteData = {
  live: boolean; // true when the data came from the database
  salon: SiteSalon;
  hours: demo.Day[];
  services: SiteService[];
  womenPrices: SitePriceGroup[];
  otherPrices: SitePriceGroup[]; // men, girls, boys (id = audience)
  texts: Texts;
  photos: Record<string, SitePhoto[]>;
  bookingServices: BookingService[];
};

/** 300 → "5 uur" / "5 hours", 45 → "45 min", none → draft placeholder */
export function durationText(minutes: number | null | undefined): L {
  if (!minutes) return { nl: "[X min]", en: "[X min]" };
  if (minutes < 60) return { nl: `${minutes} min`, en: `${minutes} min` };
  const h = Math.round((minutes / 60) * 10) / 10;
  return { nl: `${String(h).replace(".", ",")} uur`, en: `${h} ${h === 1 ? "hour" : "hours"}` };
}

/** "06 87 43 11 18" → "31687431118" */
function intlDigits(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.startsWith("0") ? "31" + digits.slice(1) : digits;
}

/** "https://www.instagram.com/name/" → "@name" */
function instagramHandle(url: string | null): string {
  const m = url?.match(/instagram\.com\/([^/?#]+)/i);
  return m ? "@" + m[1] : "@[instagram]";
}

function salonLinks(street: string, postcode: string, city: string, phone: string, whatsapp: string) {
  return {
    phoneHref: `tel:+${intlDigits(phone)}`,
    whatsappHref: `https://wa.me/${intlDigits(whatsapp || phone)}`,
    mapsHref: `https://maps.google.com/?q=${encodeURIComponent(`${street}, ${postcode} ${city}`)}`,
  };
}

/** Price list items (Dutch name) that match demo.braidStyles, in the same order. */
const DEMO_BRAID_STYLES = ["Cornrows (eigen haar)", "Twisten", "Crochet braids", "Vlechten met nephaar", "Knotless braids"];

function demoData(): SiteData {
  const braidsKids = (id: string, nameEn: string) =>
    id !== "men" && /cornrows|twists/i.test(nameEn) ? "braids" : undefined;
  return {
    live: false,
    salon: { ...demo.salon, whatsapp: demo.salon.phone, instagramHandle: "@[instagram]" },
    hours: demo.hours,
    services: demo.services.map((s) => ({ id: s.id, name: s.name, text: s.text, from: s.from })),
    womenPrices: demo.womenPrices.map((g) => ({
      id: g.id,
      title: g.title,
      link: g.linkToBraids ? "braids" : undefined,
      rows: g.rows.map((r) => {
        const styleIndex = g.id === "braids" ? DEMO_BRAID_STYLES.indexOf(r.name.nl) : -1;
        return {
          ...r,
          service: g.id === "braids" && r.name.en !== "Dreadlocks" ? "braids" : undefined,
          description: styleIndex >= 0 ? demo.braidStyles[styleIndex].text : undefined,
        };
      }),
    })),
    otherPrices: demo.otherPrices.map((g) => ({
      id: g.id,
      title: g.title,
      rows: g.rows.map((r) => ({ ...r, service: braidsKids(g.id, r.name.en) })),
    })),
    texts: {},
    photos: {},
    bookingServices: demo.bookingServices.map((s) => ({ ...s, minutes: null })),
  };
}

const SALON_SLUG = process.env.SALON_SLUG ?? "all-nations";

async function load(): Promise<SiteData> {
  const supabase = createPublicClient();
  if (!supabase) return demoData();

  const { data: salon, error: salonError } = await supabase
    .from("salons")
    .select("id, name, phone, whatsapp, email, street, postcode, city, instagram")
    .eq("slug", SALON_SLUG)
    .maybeSingle();
  if (salonError || !salon) {
    if (salonError) console.error("Supabase: could not load salon, showing demo content.", salonError.message);
    return demoData();
  }

  const [hoursRes, servicesRes, groupsRes, textsRes, photosRes] = await Promise.all([
    supabase.from("opening_hours").select("weekday, status, opens_at, closes_at").eq("salon_id", salon.id),
    supabase.from("services").select("id, key, name_nl, name_en, text_nl, text_en, photo_id, sort_order").eq("salon_id", salon.id).eq("is_published", true).order("sort_order"),
    supabase
      .from("price_groups")
      .select("id, audience, name_nl, name_en, service_id, sort_order, price_items(name_nl, name_en, description_nl, description_en, price_cents, is_from_price, duration_minutes, is_bookable, service_id, is_active, sort_order)")
      .eq("salon_id", salon.id)
      .order("sort_order")
      .order("sort_order", { referencedTable: "price_items" }),
    supabase.from("page_texts").select("key, text_nl, text_en").eq("salon_id", salon.id),
    supabase.from("photos").select("id, storage_path, alt_nl, alt_en, slot, sort_order").eq("salon_id", salon.id).order("sort_order").order("created_at"),
  ]);
  const failed = [hoursRes, servicesRes, groupsRes, textsRes, photosRes].find((r) => r.error);
  if (failed) {
    console.error("Supabase: could not load site content, showing demo content.", failed.error?.message);
    return demoData();
  }

  const toPhoto = (p: { storage_path: string; alt_nl: string; alt_en: string }): SitePhoto => ({
    url: photoUrl(p.storage_path),
    alt: { nl: p.alt_nl, en: p.alt_en },
  });
  const photoById = new Map(photosRes.data!.map((p) => [p.id, toPhoto(p)]));
  const photos: Record<string, SitePhoto[]> = {};
  for (const p of photosRes.data!) {
    if (p.slot) (photos[p.slot] ??= []).push(toPhoto(p));
  }

  const serviceKeyById = new Map(servicesRes.data!.map((s) => [s.id, s.key]));
  const fromPrice = new Map<string, number>();

  const toGroup = (g: NonNullable<typeof groupsRes.data>[number]): SitePriceGroup => ({
    id: g.audience === "women" ? g.id : g.audience,
    title: { nl: g.name_nl, en: g.name_en },
    link: g.service_id ? serviceKeyById.get(g.service_id) : undefined,
    rows: g.price_items
      .filter((i) => i.is_active)
      .map((i) => {
        const service = i.service_id ? serviceKeyById.get(i.service_id) : undefined;
        const price = i.price_cents / 100;
        if (service) fromPrice.set(service, Math.min(fromPrice.get(service) ?? Infinity, price));
        const hasDescription = i.description_nl || i.description_en;
        return {
          name: { nl: i.name_nl, en: i.name_en },
          price,
          isFrom: i.is_from_price,
          minutes: i.duration_minutes ?? undefined,
          bookable: i.is_bookable,
          service,
          description: hasDescription ? { nl: i.description_nl, en: i.description_en } : undefined,
        };
      }),
  });

  const groups = groupsRes.data!;
  const womenPrices = groups.filter((g) => g.audience === "women").map(toGroup);
  const otherPrices = ["men", "girls", "boys"].flatMap((a) => groups.filter((g) => g.audience === a).map(toGroup));

  const bookingServices: BookingService[] = groups.flatMap((g) =>
    toGroup(g)
      .rows.filter((r) => r.bookable)
      .map((r) => ({
        group: g.audience as BookingService["group"],
        name: r.name,
        price: r.price,
        minutes: r.minutes ?? null,
        duration: durationText(r.minutes),
      })),
  );

  const byDay = new Map(hoursRes.data!.map((h) => [h.weekday, h]));
  const hours: demo.Day[] = demo.hours.map((d, i) => {
    const h = byDay.get(i + 1);
    if (!h || h.status === "closed") return { day: d.day, short: d.short, hours: null, closed: true };
    if (h.status === "on_request") return { day: d.day, short: d.short, hours: null, byAppointment: true };
    const range = `${h.opens_at!.slice(0, 5)} – ${h.closes_at!.slice(0, 5)}`;
    return { day: d.day, short: d.short, hours: { nl: range, en: range } };
  });

  const texts: Texts = {};
  for (const t of textsRes.data!) texts[t.key] = { nl: t.text_nl, en: t.text_en };

  return {
    live: true,
    salon: {
      name: salon.name,
      tagline: demo.salon.tagline,
      street: salon.street ?? "",
      postcode: salon.postcode ?? "",
      city: salon.city ?? "",
      phone: salon.phone ?? "",
      whatsapp: salon.whatsapp || salon.phone || "",
      email: salon.email ?? "",
      instagram: salon.instagram || "#",
      instagramHandle: instagramHandle(salon.instagram),
      ...salonLinks(salon.street ?? "", salon.postcode ?? "", salon.city ?? "", salon.phone ?? "", salon.whatsapp ?? ""),
    },
    hours,
    services: servicesRes.data!.map((s) => ({
      id: s.key,
      name: { nl: s.name_nl, en: s.name_en },
      text: { nl: s.text_nl, en: s.text_en },
      from: fromPrice.get(s.key) ?? null,
      photo: s.photo_id ? photoById.get(s.photo_id) : undefined,
    })),
    womenPrices,
    otherPrices,
    texts,
    photos,
    bookingServices,
  };
}

/** Site content, loaded once per request or static render. */
export const getSiteData = cache(load);
