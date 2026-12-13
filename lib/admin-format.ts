/** Helpers for the admin forms. */
/** 4250 → "42,50" (for form fields) */
export function centsToInput(cents: number): string {
  return (cents / 100).toFixed(2).replace(".", ",");
}

/** "42,50", "42.5", "€ 42" → 4250. Returns null when it is not a valid amount. */
export function parsePriceToCents(raw: FormDataEntryValue | null): number | null {
  if (typeof raw !== "string") return null;
  const cleaned = raw.replace(/[€\s]/g, "").replace(",", ".");
  if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) return null;
  return Math.round(parseFloat(cleaned) * 100);
}

/** Optional whole number of minutes; empty → null. */
export function parseMinutes(raw: FormDataEntryValue | null): number | null {
  if (typeof raw !== "string" || raw.trim() === "") return null;
  const n = Number(raw);
  return Number.isInteger(n) && n > 0 ? n : null;
}

export function text(form: FormData, name: string): string {
  const v = form.get(name);
  return typeof v === "string" ? v.trim() : "";
}

export const WEEKDAYS_EN = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export const AUDIENCES = [
  { id: "women", nl: "Dames", en: "Women" },
  { id: "men", nl: "Heren", en: "Men" },
  { id: "girls", nl: "Meisjes", en: "Girls" },
  { id: "boys", nl: "Jongens", en: "Boys" },
] as const;
export type Audience = (typeof AUDIENCES)[number]["id"];
