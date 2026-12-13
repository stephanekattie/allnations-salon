import Link from "next/link";
import { Cta, Hero } from "@/components/SiteChrome";
import ServiceCards from "@/components/ServiceCards";
import { salon } from "@/lib/content";
import { href, type Locale } from "@/lib/i18n";

const T = {
  eyebrow: { nl: "Diensten", en: "Services" },
  title: { nl: "Onze diensten", en: "Our services" },
  text: {
    nl: "[Haarstyling voor elk krultype en elke haarstructuur: locs, vlechten, cornrows, baard trimmen, weaves en extensions. We nemen de tijd om je haar en je wensen te begrijpen.]",
    en: "[Hairstyling for every curl type and texture: locs, braids, cornrows, beard trims, weaves and extensions. We take time to understand your hair and what you want.]",
  },
  kidsTitle: { nl: "Kinderen welkom", en: "Children welcome" },
  kidsText: {
    nl: "Ook kinderen zijn van harte welkom in onze salon! Ons team heeft veel ervaring met kinderen en neemt extra de tijd, zodat ze zich op hun gemak voelen tijdens het knippen.",
    en: "We also welcome children in our salon! Our team is experienced in working with kids and takes extra care to ensure they feel comfortable during their haircut.",
  },
  kidsPrices: { nl: "Prijzen voor kinderen →", en: "Children’s prices →" },
  unsure: { nl: "Twijfel je wat je moet kiezen?", en: "Not sure what to choose?" },
  unsureText: {
    nl: "[Stuur ons een foto van je haar en de look die je in gedachten hebt, dan adviseren we je over de beste stijl en prijs.]",
    en: "[Send us a photo of your hair and the look you have in mind, and we’ll advise you on the best style and price.]",
  },
  whatsapp: { nl: "Stuur ons een WhatsApp →", en: "Message us on WhatsApp →" },
  cta: { nl: "Je stijl gevonden?", en: "Found your style?" },
  ctaText: { nl: "Boek online in een paar klikken.", en: "Book online in a few clicks." },
};

export default function ServicesPage({ locale }: { locale: Locale }) {
  const l = locale;
  return (
    <>
      <Hero eyebrow={T.eyebrow[l]} title={T.title[l]} text={T.text[l]} />
      <section className="container section">
        <ServiceCards locale={l} withPhotos />
      </section>
      <section className="container row gap-24" style={{ paddingBottom: 88 }}>
        <div className="band-sand pad" style={{ flex: "1 1 400px", minWidth: 0 }}>
          <h2 className="h3" style={{ fontSize: 30, marginBottom: 12 }}>{T.kidsTitle[l]}</h2>
          <p className="muted" style={{ marginBottom: 18 }}>{T.kidsText[l]}</p>
          <Link href={href(l, "prices") + "#kids"} className="link" style={{ borderColor: "var(--ink)" }}>{T.kidsPrices[l]}</Link>
        </div>
        <div className="card pad" style={{ flex: "1 1 400px", minWidth: 0 }}>
          <h2 className="h3" style={{ fontSize: 30, marginBottom: 12 }}>{T.unsure[l]}</h2>
          <p className="muted" style={{ marginBottom: 18 }}>{T.unsureText[l]}</p>
          <a href={salon.whatsappHref} className="link">{T.whatsapp[l]}</a>
        </div>
      </section>
      <Cta locale={l} title={T.cta[l]} text={T.ctaText[l]} />
    </>
  );
}
