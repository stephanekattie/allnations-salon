import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer, Header } from "@/components/SiteChrome";
import { products } from "@/lib/content";
import { getSiteData } from "@/lib/site";
import { href, isLocale, locales, resolve, routes, type Locale, type PageKey } from "@/lib/i18n";
import HomePage from "@/components/pages/HomePage";
import PricesPage from "@/components/pages/PricesPage";
import ServicesPage from "@/components/pages/ServicesPage";
import BraidsPage from "@/components/pages/BraidsPage";
import AboutPage from "@/components/pages/AboutPage";
import ProductsPage from "@/components/pages/ProductsPage";
import ProductPage from "@/components/pages/ProductPage";
import ContactPage from "@/components/pages/ContactPage";
import BookingPage from "@/components/pages/BookingPage";
import PrivacyPage from "@/components/pages/PrivacyPage";

type Params = { locale: string; slug?: string[] };

export const dynamicParams = false;
// Pages are built ahead of time and rebuilt straight away when Mariam saves something in the admin.
// As a safety net they also refresh every hour.
export const revalidate = 3600;

export function generateStaticParams(): Params[] {
  const out: Params[] = [];
  for (const locale of locales) {
    for (const paths of Object.values(routes)) {
      out.push({ locale, slug: paths[locale] });
    }
    for (const p of products) {
      out.push({ locale, slug: [routes.products[locale][0], p.slug] });
    }
  }
  return out;
}

const TITLES: Record<PageKey, { nl: string; en: string }> = {
  home: { nl: "Kapsalon in Leiden voor elk haartype", en: "Hair salon in Leiden for every hair type" },
  prices: { nl: "Prijslijst", en: "Price list" },
  services: { nl: "Diensten", en: "Services" },
  braids: { nl: "Vlechten & cornrows in Leiden", en: "Braids & cornrows in Leiden" },
  products: { nl: "Producten", en: "Products" },
  product: { nl: "Product", en: "Product" },
  about: { nl: "Over ons", en: "About us" },
  contact: { nl: "Contact & route", en: "Contact & directions" },
  booking: { nl: "Afspraak maken", en: "Book an appointment" },
  privacy: { nl: "Privacyverklaring", en: "Privacy statement" },
};

function lookup(params: Params) {
  if (!isLocale(params.locale)) return null;
  const locale = params.locale as Locale;
  const found = resolve(locale, params.slug ?? []);
  if (!found) return null;
  if (found.key === "product" && !products.some((p) => p.slug === found.productSlug)) return null;
  return { locale, ...found };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const page = lookup(await params);
  if (!page) return {};
  const other: Locale = page.locale === "nl" ? "en" : "nl";
  const product = products.find((p) => p.slug === page.productSlug);
  return {
    title: product ? product.name[page.locale] : TITLES[page.key][page.locale],
    alternates: {
      languages: {
        [page.locale]: href(page.locale, page.key, page.productSlug),
        [other]: href(other, page.key, page.productSlug),
      },
    },
  };
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const page = lookup(await params);
  if (!page) notFound();
  const { locale, key, productSlug } = page;
  const other: Locale = locale === "nl" ? "en" : "nl";
  const altHref = href(other, key, productSlug);

  let body: React.ReactNode;
  switch (key) {
    case "home": body = <HomePage locale={locale} />; break;
    case "prices": body = <PricesPage locale={locale} />; break;
    case "services": body = <ServicesPage locale={locale} />; break;
    case "braids": body = <BraidsPage locale={locale} />; break;
    case "about": body = <AboutPage locale={locale} />; break;
    case "products": body = <ProductsPage locale={locale} />; break;
    case "product": body = <ProductPage locale={locale} slug={productSlug!} />; break;
    case "contact": body = <ContactPage locale={locale} />; break;
    case "booking": {
      const { hours, salon, bookingServices } = await getSiteData();
      body = <BookingPage locale={locale} hours={hours} salon={salon} services={bookingServices} />;
      break;
    }
    case "privacy": body = <PrivacyPage locale={locale} />; break;
  }

  return (
    <>
      <Header locale={locale} page={key} altHref={altHref} />
      <main>{body}</main>
      <Footer locale={locale} altHref={altHref} />
    </>
  );
}
