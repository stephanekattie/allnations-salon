export const locales = ["nl", "en"] as const;
export type Locale = (typeof locales)[number];
export type L = { nl: string; en: string };

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Pick the right language from a bilingual value. */
export function t(locale: Locale, value: L): string {
  return value[locale];
}

export type PageKey =
  | "home"
  | "prices"
  | "services"
  | "braids"
  | "products"
  | "product"
  | "about"
  | "contact"
  | "booking"
  | "privacy";

/** URL path (after /nl or /en) for each page, per language. */
export const routes: Record<Exclude<PageKey, "product">, { nl: string[]; en: string[] }> = {
  home: { nl: [], en: [] },
  prices: { nl: ["prijzen"], en: ["prices"] },
  services: { nl: ["diensten"], en: ["services"] },
  braids: { nl: ["diensten", "vlechten"], en: ["services", "braids"] },
  products: { nl: ["producten"], en: ["products"] },
  about: { nl: ["over-ons"], en: ["about"] },
  contact: { nl: ["contact"], en: ["contact"] },
  booking: { nl: ["afspraak"], en: ["booking"] },
  privacy: { nl: ["privacy"], en: ["privacy"] },
};

export function href(locale: Locale, key: PageKey, productSlug?: string): string {
  if (key === "product") {
    return `/${locale}/${routes.products[locale][0]}/${productSlug ?? ""}`;
  }
  const parts = routes[key][locale];
  return `/${locale}${parts.length ? "/" + parts.join("/") : ""}`;
}

export function resolve(
  locale: Locale,
  slug: string[]
): { key: PageKey; productSlug?: string } | null {
  for (const [key, paths] of Object.entries(routes)) {
    const p = paths[locale];
    if (p.length === slug.length && p.every((part, i) => part === slug[i])) {
      return { key: key as PageKey };
    }
  }
  if (slug.length === 2 && slug[0] === routes.products[locale][0]) {
    return { key: "product", productSlug: slug[1] };
  }
  return null;
}
