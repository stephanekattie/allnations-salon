import Link from "next/link";
import { getSiteData, type SitePhoto } from "@/lib/site";
import { href, type Locale, type PageKey } from "@/lib/i18n";
import { ui } from "@/lib/ui";
import TodayHours from "./TodayHours";

const NAV: { key: PageKey; label: keyof typeof ui.nav; match: PageKey[] }[] = [
  { key: "services", label: "services", match: ["services", "braids"] },
  { key: "prices", label: "prices", match: ["prices"] },
  { key: "products", label: "products", match: ["products", "product"] },
  { key: "about", label: "about", match: ["about"] },
  { key: "contact", label: "contact", match: ["contact"] },
];

export async function Header({ locale, page, altHref }: { locale: Locale; page: PageKey; altHref: string }) {
  const { salon, hours } = await getSiteData();
  const other = locale === "nl" ? "en" : "nl";
  const links = NAV.map((n) => (
    <Link key={n.key} href={href(locale, n.key)} aria-current={n.match.includes(page) ? "page" : undefined}>
      {ui.nav[n.label][locale]}
    </Link>
  ));
  return (
    <>
      <div className="demo-banner">{ui.demo[locale]}</div>
      <div className="topbar">
        <div className="container">
          <div className="row gap-24 center">
            <span className="hide-sm">
              {salon.street}, {salon.city}
            </span>
            <a href={salon.phoneHref}>{salon.phone}</a>
            <TodayHours locale={locale} hours={hours} />
          </div>
          <div className="lang" aria-label="Language">
            {locale === "nl" ? <span>NL</span> : <Link href={altHref} hrefLang="nl">NL</Link>}
            {locale === "en" ? <span>EN</span> : <Link href={altHref} hrefLang={other}>EN</Link>}
          </div>
        </div>
      </div>
      <header className="header">
        <div className="container">
          <Link href={href(locale, "home")} className="brand">
            <img src="/logo.png" alt="All Nations Kapsalon logo" width={56} height={56} />
            <span>
              All Nations
              <br />
              Kapsalon
            </span>
          </Link>
          <nav className="nav" aria-label="Main">
            {links}
          </nav>
          <Link href={href(locale, "booking")} className="btn btn-dark btn-book">
            {ui.book[locale]}
          </Link>
          <details className="menu-mobile">
            <summary>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
              {ui.menu[locale]}
            </summary>
            <div className="panel">
              {links}
              <Link href={href(locale, "booking")} className="btn btn-gold">
                {ui.book[locale]}
              </Link>
            </div>
          </details>
        </div>
      </header>
    </>
  );
}

export async function Footer({ locale, altHref }: { locale: Locale; altHref: string }) {
  const { salon } = await getSiteData();
  return (
    <footer className="footer">
      <div className="container">
        <div className="row gap-12 center">
          <img src="/logo.png" alt="" width={52} height={52} />
          <strong>© {new Date().getFullYear()} {salon.name} · {salon.tagline}</strong>
        </div>
        <div className="row gap-24">
          <a href={salon.instagram}>Instagram</a>
          <Link href={href(locale, "privacy")}>{ui.privacy[locale]}</Link>
          <Link href={altHref}>{ui.otherLanguage[locale]}</Link>
        </div>
      </div>
    </footer>
  );
}

export function Hero({ eyebrow, title, text, children }: { eyebrow: string; title: string; text?: string; children?: React.ReactNode }) {
  return (
    <section className="band-gold">
      <div className="container section-sm">
        <p className="eyebrow dark">{eyebrow}</p>
        <h1 className="h1">{title}</h1>
        {text ? <p className="lead" style={{ color: "var(--ink)", marginTop: 18 }}>{text}</p> : null}
        {children}
      </div>
    </section>
  );
}

export async function Cta({ locale, title, text }: { locale: Locale; title: string; text: string }) {
  const { salon } = await getSiteData();
  return (
    <section className="band-dark">
      <div className="container section-sm row between center gap-24">
        <div>
          <h2 className="h2">{title}</h2>
          <p style={{ marginTop: 10, color: "#efe4d2" }}>{text}</p>
        </div>
        <div className="row gap-12">
          <Link href={href(locale, "booking")} className="btn btn-gold">
            {ui.book[locale]}
          </Link>
          <a href={salon.whatsappHref} className="btn btn-outline-light">
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

/** A photo from the admin, or a labelled placeholder when there isn't one yet. */
export function Photo({
  label,
  ratio = "4 / 3",
  radius,
  style,
  photo,
  locale,
}: {
  label: string;
  ratio?: string;
  radius?: string;
  style?: React.CSSProperties;
  photo?: SitePhoto;
  locale?: Locale;
}) {
  if (photo) {
    const alt = (locale && photo.alt[locale]) || label;
    return (
      <div className="photo" style={{ aspectRatio: ratio, borderRadius: radius, padding: 0, ...style }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo.url} alt={alt} loading="lazy" />
      </div>
    );
  }
  return (
    <div className="photo" style={{ aspectRatio: ratio, borderRadius: radius, ...style }} role="img" aria-label={label}>
      {label}
    </div>
  );
}
