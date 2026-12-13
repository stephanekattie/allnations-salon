import Link from "next/link";
import { Cta, Hero } from "@/components/SiteChrome";
import ServiceCards from "@/components/ServiceCards";
import { getSiteData } from "@/lib/site";
import { tx } from "@/lib/texts";
import { href, type Locale } from "@/lib/i18n";

const T = {
  eyebrow: { nl: "Diensten", en: "Services" },
  title: { nl: "Onze diensten", en: "Our services" },
  kidsTitle: { nl: "Kinderen welkom", en: "Children welcome" },
  kidsPrices: { nl: "Prijzen voor kinderen →", en: "Children’s prices →" },
  unsure: { nl: "Twijfel je wat je moet kiezen?", en: "Not sure what to choose?" },
  whatsapp: { nl: "Stuur ons een WhatsApp →", en: "Message us on WhatsApp →" },
  cta: { nl: "Je stijl gevonden?", en: "Found your style?" },
  ctaText: { nl: "Boek online in een paar klikken.", en: "Book online in a few clicks." },
};

export default async function ServicesPage({ locale }: { locale: Locale }) {
  const l = locale;
  const { salon, texts } = await getSiteData();
  return (
    <>
      <Hero eyebrow={T.eyebrow[l]} title={T.title[l]} text={tx(texts, "services.intro", l)} />
      <section className="container section">
        <ServiceCards locale={l} withPhotos />
      </section>
      <section className="container row gap-24" style={{ paddingBottom: 88 }}>
        <div className="band-sand pad" style={{ flex: "1 1 400px", minWidth: 0 }}>
          <h2 className="h3" style={{ fontSize: 30, marginBottom: 12 }}>{T.kidsTitle[l]}</h2>
          <p className="muted" style={{ marginBottom: 18 }}>{tx(texts, "services.kids.text", l)}</p>
          <Link href={href(l, "prices") + "#kids"} className="link" style={{ borderColor: "var(--ink)" }}>{T.kidsPrices[l]}</Link>
        </div>
        <div className="card pad" style={{ flex: "1 1 400px", minWidth: 0 }}>
          <h2 className="h3" style={{ fontSize: 30, marginBottom: 12 }}>{T.unsure[l]}</h2>
          <p className="muted" style={{ marginBottom: 18 }}>{tx(texts, "services.unsure.text", l)}</p>
          <a href={salon.whatsappHref} className="link">{T.whatsapp[l]}</a>
        </div>
      </section>
      <Cta locale={l} title={T.cta[l]} text={T.ctaText[l]} />
    </>
  );
}
