import Link from "next/link";
import { Cta, Photo } from "@/components/SiteChrome";
import { formatPrice } from "@/lib/content";
import { getSiteData } from "@/lib/site";
import { lines, pairs, tx } from "@/lib/texts";
import { href, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const T = {
  home: { nl: "Home", en: "Home" },
  services: { nl: "Diensten", en: "Services" },
  crumb: { nl: "Vlechten & cornrows", en: "Braids & cornrows" },
  title: { nl: "Vlechten & cornrows in Leiden", en: "Braids & cornrows in Leiden" },
  seePrices: { nl: "Prijzen bekijken", en: "See prices" },
  photo: { nl: "Foto: knotless braids van een klant", en: "Photo: a client’s knotless braids" },
  stylesEyebrow: { nl: "Stijlen en prijzen", en: "Styles and prices" },
  stylesTitle: { nl: "Welke stijl past bij jou?", en: "Which style suits you?" },
  time: { nl: "Duur", en: "Time" },
  timeUnknown: { nl: "[X uur]", en: "[X hours]" },
  audience: { girls: { nl: "meisjes", en: "girls" }, boys: { nl: "jongens", en: "boys" } } as Record<string, { nl: string; en: string }>,
  kids: { nl: "Voor kinderen", en: "For children" },
  priceNote: {
    nl: "Alle prijzen zijn vanaf-prijzen. De prijs hangt af van lengte, dikte en de grootte van de vlechten.",
    en: "All prices are starting prices. The price depends on length, thickness and the size of the braids.",
  },
  fullList: { nl: "Volledige prijslijst →", en: "Full price list →" },
  prepare: { nl: "Zo bereid je je voor", en: "How to prepare" },
  faq: { nl: "Veelgestelde vragen", en: "Frequently asked questions" },
  work: { nl: "Ons werk", en: "Our work" },
  photoShort: { nl: "Foto", en: "Photo" },
  insta: { nl: "Meer op Instagram →", en: "More on Instagram →" },
  cta: { nl: "Zin in nieuwe vlechten?", en: "Ready for new braids?" },
  ctaText: { nl: "Plan je afspraak of stuur ons een berichtje voor advies.", en: "Book an appointment or send us a message for advice." },
};

/** "90" → "1,5 uur" / "1.5 hours"; "45" → "45 min" */
function duration(minutes: number, l: Locale): string {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.round((minutes / 60) * 10) / 10;
  const n = l === "nl" ? String(hours).replace(".", ",") : String(hours);
  return l === "nl" ? `${n} uur` : `${n} ${hours === 1 ? "hour" : "hours"}`;
}

export default async function BraidsPage({ locale }: { locale: Locale }) {
  const l = locale;
  const { salon, texts, photos, womenPrices, otherPrices } = await getSiteData();
  // Braid styles = women's prices linked to the Braids card that have a description.
  const styles = womenPrices.flatMap((g) => g.rows).filter((r) => r.service === "braids" && r.description);
  const kidsRows = otherPrices
    .filter((g) => g.id === "girls" || g.id === "boys")
    .flatMap((g) => g.rows.filter((r) => r.service === "braids").map((r) => ({ name: `${r.name[l]}, ${T.audience[g.id][l]}`, price: r.price })));
  return (
    <>
      <section className="container" style={{ paddingTop: 32, paddingBottom: 72 }}>
        <p className="small" style={{ marginBottom: 32 }}>
          <Link href={href(l, "home")}>{T.home[l]}</Link> / <Link href={href(l, "services")}>{T.services[l]}</Link> / <strong style={{ color: "var(--ink)" }}>{T.crumb[l]}</strong>
        </p>
        <div className="row center gap-48">
          <div style={{ flex: "1 1 420px", minWidth: 0 }}>
            <h1 className="h1" style={{ fontSize: "clamp(38px, 5vw, 60px)" }}>{T.title[l]}</h1>
            <p className="lead" style={{ marginTop: 22 }}>{tx(texts, "braids.intro", l)}</p>
            <div className="row gap-12" style={{ marginTop: 30 }}>
              <Link href={href(l, "booking")} className="btn btn-gold">{ui.book[l]}</Link>
              <a href="#prices" className="btn btn-outline">{T.seePrices[l]}</a>
            </div>
          </div>
          <Photo label={T.photo[l]} ratio="1 / 1" style={{ flex: "1 1 340px" }} photo={photos["braids.hero"]?.[0]} locale={l} />
        </div>
      </section>

      <section id="prices" className="band-white">
        <div className="container section">
          <p className="eyebrow">{T.stylesEyebrow[l]}</p>
          <h2 className="h2" style={{ marginBottom: 36 }}>{T.stylesTitle[l]}</h2>
          <div className="grid" style={{ ["--min" as string]: "320px" }}>
            {styles.map((s, i) => (
              <div key={i} className="stack gap-12" style={{ background: "var(--cream)", borderRadius: 20, padding: 28 }}>
                <div className="row between gap-12" style={{ alignItems: "baseline" }}>
                  <h3 className="h3">{s.name[l]}</h3>
                  <span style={{ fontWeight: 700, color: "var(--copper)", whiteSpace: "nowrap" }}>{ui.from[l]} {formatPrice(l, s.price)}</span>
                </div>
                <p className="muted">{s.description![l]}</p>
                <p className="small">{T.time[l]}: {s.minutes ? duration(s.minutes, l) : T.timeUnknown[l]}</p>
              </div>
            ))}
          </div>
          <div className="band-sand row center gap-24" style={{ marginTop: 28, padding: "24px 28px" }}>
            <strong style={{ fontFamily: "var(--serif)", fontSize: 24 }}>{T.kids[l]}</strong>
            <div className="row" style={{ gap: "10px 36px" }}>
              {kidsRows.map((r) => (
                <span key={r.name}>{r.name} <strong>{ui.from[l]} {formatPrice(l, r.price)}</strong></span>
              ))}
            </div>
          </div>
          <p className="small" style={{ marginTop: 18 }}>
            {T.priceNote[l]} <Link href={href(l, "prices")} className="link" style={{ color: "var(--ink)" }}>{T.fullList[l]}</Link>
          </p>
        </div>
      </section>

      <section className="container section row gap-48">
        <div style={{ flex: "1 1 400px", minWidth: 0 }}>
          <h2 className="h2" style={{ fontSize: 38, marginBottom: 26 }}>{T.prepare[l]}</h2>
          <ol className="stack gap-20" style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {lines(tx(texts, "braids.steps", l)).map((s, i) => (
              <li key={i} className="row gap-16" style={{ flexWrap: "nowrap" }}>
                <span style={{ flex: "0 0 40px", height: 40, borderRadius: "50%", background: "var(--ochre)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>{i + 1}</span>
                <span style={{ paddingTop: 8 }}>{s}</span>
              </li>
            ))}
          </ol>
        </div>
        <div style={{ flex: "1 1 400px", minWidth: 0 }}>
          <h2 className="h2" style={{ fontSize: 38, marginBottom: 26 }}>{T.faq[l]}</h2>
          <div className="stack gap-12">
            {pairs(tx(texts, "braids.faq", l)).map(([q, a]) => (
              <details key={q} className="card" style={{ borderRadius: 16, padding: "18px 22px" }}>
                <summary style={{ fontWeight: 700, cursor: "pointer" }}>{q}</summary>
                <p className="muted" style={{ marginTop: 10 }}>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: 88 }}>
        <h2 className="h2" style={{ fontSize: 38, marginBottom: 26 }}>{T.work[l]}</h2>
        <div className="grid" style={{ ["--min" as string]: "220px", gap: 16 }}>
          {[0, 1, 2, 3].map((i) => <Photo key={i} label={T.photoShort[l]} ratio="3 / 4" radius="16px" photo={photos["braids.gallery"]?.[i]} locale={l} />)}
        </div>
        <a href={salon.instagram} className="link" style={{ display: "inline-block", marginTop: 20 }}>{T.insta[l]}</a>
      </section>

      <Cta locale={l} title={T.cta[l]} text={T.ctaText[l]} />
    </>
  );
}
