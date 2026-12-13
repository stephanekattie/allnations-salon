import { Hero, Photo } from "@/components/SiteChrome";
import ContactForm from "@/components/ContactForm";
import HoursTable from "@/components/HoursTable";
import { getSiteData } from "@/lib/site";
import { tx } from "@/lib/texts";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const T = {
  eyebrow: { nl: "Contact", en: "Contact" },
  title: { nl: "Contact & route", en: "Contact & directions" },
  call: { nl: "Bellen", en: "Call" },
  email: { nl: "E-mail", en: "Email" },
  map: { nl: "Kaart (Google Maps)", en: "Map (Google Maps)" },
  route: { nl: "Plan je route →", en: "Get directions →" },
};

export default async function ContactPage({ locale }: { locale: Locale }) {
  const l = locale;
  const { salon, texts } = await getSiteData();
  const items = [
    { label: T.call[l], value: salon.phone, href: salon.phoneHref },
    { label: "WhatsApp", value: salon.whatsapp, href: salon.whatsappHref },
    { label: T.email[l], value: salon.email, href: `mailto:${salon.email}` },
    { label: "Instagram", value: salon.instagramHandle, href: salon.instagram },
  ];
  return (
    <>
      <Hero eyebrow={T.eyebrow[l]} title={T.title[l]} text={tx(texts, "contact.intro", l)} />
      <section className="container" style={{ paddingTop: 56, paddingBottom: 40 }}>
        <div className="grid" style={{ ["--min" as string]: "230px", gap: 16 }}>
          {items.map((i) => (
            <a key={i.label} href={i.href} className="card stack gap-8" style={{ padding: 24, color: "var(--ink)" }}>
              <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--copper)" }}>{i.label}</span>
              <span style={{ fontSize: 18, fontWeight: 700, overflowWrap: "anywhere" }}>{i.value}</span>
            </a>
          ))}
        </div>
      </section>
      <section className="container row gap-32" style={{ paddingBottom: 56 }}>
        <div className="stack gap-20" style={{ flex: "1 1 460px", minWidth: 0 }}>
          <a href={salon.mapsHref} target="_blank" rel="noreferrer"><Photo label={T.map[l]} ratio="16 / 10" /></a>
          <div className="card pad">
            <h2 className="h3" style={{ marginBottom: 8 }}>{salon.street}, {salon.postcode} {salon.city}</h2>
            <p className="muted" style={{ marginBottom: 16 }}>{tx(texts, "contact.directions", l)}</p>
            <a href={salon.mapsHref} target="_blank" rel="noreferrer" className="link">{T.route[l]}</a>
          </div>
        </div>
        <div className="card pad" style={{ flex: "1 1 340px", minWidth: 0 }}>
          <h2 className="h3" style={{ fontSize: 32, marginBottom: 20 }}>{ui.openingHours[l]}</h2>
          <HoursTable locale={l} />
        </div>
      </section>
      <section className="container" style={{ paddingBottom: 88 }}>
        <ContactForm locale={l} />
      </section>
    </>
  );
}
