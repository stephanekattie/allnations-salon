import Link from "next/link";
import { Hero } from "@/components/SiteChrome";
import { formatPrice, otherPrices, salon, womenPrices, type PriceRow } from "@/lib/content";
import { href, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const T = {
  eyebrow: { nl: "Prijzen", en: "Prices" },
  title: { nl: "Prijslijst", en: "Price list" },
  text: {
    nl: "Alle prijzen zijn vanaf-prijzen. De uiteindelijke prijs hangt af van de lengte en dikte van je haar. Twijfel je? Bel of app ons voor advies.",
    en: "All prices are starting prices. The final price depends on the length and thickness of your hair. Not sure? Call or message us for advice.",
  },
  women: { nl: "Dames", en: "Women" },
  details: { nl: "Uitleg →", en: "Details →" },
  ready: { nl: "Klaar voor een nieuwe look?", en: "Ready for a new look?" },
  readyText: { nl: "Plan je afspraak online of stuur ons een WhatsApp-bericht.", en: "Book online or send us a WhatsApp message." },
};

function Row({ locale, row }: { locale: Locale; row: PriceRow }) {
  return (
    <div className="price-row">
      <span>{row.name[locale]}</span>
      <span className="dots" />
      <span className="price"><span className="from">{ui.from[locale]} </span>{formatPrice(locale, row.price)}</span>
    </div>
  );
}

export default function PricesPage({ locale }: { locale: Locale }) {
  const l = locale;
  const anchors = [
    { id: "women", label: T.women[l] },
    ...otherPrices.map((g) => ({ id: g.id === "girls" ? "kids" : g.id, label: g.title[l] })),
  ];
  return (
    <>
      <Hero eyebrow={T.eyebrow[l]} title={T.title[l]} text={T.text[l]}>
        <div className="row gap-8" style={{ marginTop: 24 }}>
          {anchors.map((a, i) => (
            <a key={a.id} href={"#" + a.id} className={i === 0 ? "btn btn-dark" : "btn"} style={i ? { background: "var(--cream)" } : undefined}>{a.label}</a>
          ))}
        </div>
      </Hero>
      <section className="container section row gap-32" style={{ alignItems: "flex-start" }}>
        <div id="women" className="card pad" style={{ flex: "999 1 520px", minWidth: 0 }}>
          <h2 className="h2" style={{ fontSize: 40 }}>{T.women[l]}</h2>
          {womenPrices.map((g) => (
            <div key={g.id}>
              <div className="group-head">
                <h3>{g.title[l]}</h3>
                {g.linkToBraids ? <Link href={href(l, "braids")} style={{ fontSize: 14, fontWeight: 700 }}>{T.details[l]}</Link> : null}
              </div>
              {g.rows.map((row) => <Row key={row.name.en} locale={l} row={row} />)}
            </div>
          ))}
        </div>
        <div className="stack gap-32" style={{ flex: "1 1 340px", minWidth: 0 }}>
          {otherPrices.map((g) => (
            <div key={g.id} id={g.id === "girls" ? "kids" : g.id} className="card pad">
              <h2 className="h2" style={{ fontSize: 32, marginBottom: 12 }}>{g.title[l]}</h2>
              {g.rows.map((row) => <Row key={row.name.en} locale={l} row={row} />)}
            </div>
          ))}
          <div className="band-dark pad" style={{ borderRadius: 24 }}>
            <h2 className="h3" style={{ fontSize: 30 }}>{T.ready[l]}</h2>
            <p style={{ margin: "12px 0 22px", color: "#efe4d2" }}>{T.readyText[l]}</p>
            <div className="row gap-12">
              <Link href={href(l, "booking")} className="btn btn-gold">{ui.book[l]}</Link>
              <a href={salon.whatsappHref} className="btn btn-outline-light">WhatsApp</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
