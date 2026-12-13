import Link from "next/link";
import { Cta, Photo } from "@/components/SiteChrome";
import { braidStyles, formatPrice, salon } from "@/lib/content";
import { href, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const T = {
  home: { nl: "Home", en: "Home" },
  services: { nl: "Diensten", en: "Services" },
  crumb: { nl: "Vlechten & cornrows", en: "Braids & cornrows" },
  title: { nl: "Vlechten & cornrows in Leiden", en: "Braids & cornrows in Leiden" },
  intro: {
    nl: "Vlechten zijn mooi, praktisch en beschermen je eigen haar. Of je nu kiest voor strakke cornrows, lichte knotless braids of volle twists: we vlechten netjes, met aandacht voor je hoofdhuid en je natuurlijke haar. Met je eigen haar of met extensions.",
    en: "Braids look great, are practical and protect your own hair. Whether you choose neat cornrows, light knotless braids or full twists, we braid carefully, with attention to your scalp and natural hair. With your own hair or with extensions.",
  },
  seePrices: { nl: "Prijzen bekijken", en: "See prices" },
  photo: { nl: "Foto: knotless braids van een klant", en: "Photo: a client’s knotless braids" },
  stylesEyebrow: { nl: "Stijlen en prijzen", en: "Styles and prices" },
  stylesTitle: { nl: "Welke stijl past bij jou?", en: "Which style suits you?" },
  time: { nl: "Duur: [X uur]", en: "Time: [X hours]" },
  kids: { nl: "Voor kinderen", en: "For children" },
  kidsRows: {
    nl: [["Cornrows meisjes", 75], ["Twists meisjes", 130], ["Cornrows jongens", 60], ["Twists jongens", 70]],
    en: [["Cornrows, girls", 75], ["Twists, girls", 130], ["Cornrows, boys", 60], ["Twists, boys", 70]],
  } as Record<Locale, [string, number][]>,
  priceNote: {
    nl: "Alle prijzen zijn vanaf-prijzen. De prijs hangt af van lengte, dikte en de grootte van de vlechten.",
    en: "All prices are starting prices. The price depends on length, thickness and the size of the braids.",
  },
  fullList: { nl: "Volledige prijslijst →", en: "Full price list →" },
  prepare: { nl: "Zo bereid je je voor", en: "How to prepare" },
  steps: {
    nl: [
      "[Maak een afspraak en vertel welke stijl, lengte en kleur je wilt. Een foto als voorbeeld helpt.]",
      "[Kom met schoon, droog en ontward haar, tenzij je wassen en drogen bij ons boekt.]",
      "[Nephaar: zelf meenemen of bij ons kopen? Mariam vult dit aan.]",
      "[Neem de tijd: grotere stijlen duren een paar uur. Neem gerust iets te drinken of te lezen mee.]",
    ],
    en: [
      "[Book an appointment and tell us the style, length and colour you want. An example photo helps.]",
      "[Come with clean, dry, detangled hair, unless you book a wash and dry with us.]",
      "[Extensions: bring your own or buy them here? Mariam to fill in.]",
      "[Allow time: bigger styles take a few hours. Feel free to bring something to drink or read.]",
    ],
  },
  faq: { nl: "Veelgestelde vragen", en: "Frequently asked questions" },
  faqs: {
    nl: [
      ["Hoe lang blijven vlechten zitten?", "[Mariam vult aan, bijv. aantal weken per stijl en hoe je ze verzorgt.]"],
      ["Is vlechten slecht voor mijn haar?", "[Niet als het goed gebeurt. We vlechten niet te strak en letten op je haarlijn, zodat je haar gezond blijft.]"],
      ["Vlechten jullie ook bij kinderen?", "[Ja. We nemen extra de tijd zodat kinderen zich op hun gemak voelen. Zie de kinderprijzen hierboven.]"],
      ["Kunnen jullie vlechten ook weer uithalen?", "[Mariam vult aan: ja/nee en prijs.]"],
    ],
    en: [
      ["How long do braids last?", "[Mariam to fill in, e.g. number of weeks per style and how to care for them.]"],
      ["Is braiding bad for my hair?", "[Not when it’s done well. We don’t braid too tight and we look after your hairline, so your hair stays healthy.]"],
      ["Do you braid children’s hair too?", "[Yes. We take extra time so children feel at ease. See the children’s prices above.]"],
      ["Can you take braids out as well?", "[Mariam to fill in: yes/no and price.]"],
    ],
  } as Record<Locale, [string, string][]>,
  work: { nl: "Ons werk", en: "Our work" },
  photoShort: { nl: "Foto", en: "Photo" },
  insta: { nl: "Meer op Instagram →", en: "More on Instagram →" },
  cta: { nl: "Zin in nieuwe vlechten?", en: "Ready for new braids?" },
  ctaText: { nl: "Plan je afspraak of stuur ons een berichtje voor advies.", en: "Book an appointment or send us a message for advice." },
};

export default function BraidsPage({ locale }: { locale: Locale }) {
  const l = locale;
  return (
    <>
      <section className="container" style={{ paddingTop: 32, paddingBottom: 72 }}>
        <p className="small" style={{ marginBottom: 32 }}>
          <Link href={href(l, "home")}>{T.home[l]}</Link> / <Link href={href(l, "services")}>{T.services[l]}</Link> / <strong style={{ color: "var(--ink)" }}>{T.crumb[l]}</strong>
        </p>
        <div className="row center gap-48">
          <div style={{ flex: "1 1 420px", minWidth: 0 }}>
            <h1 className="h1" style={{ fontSize: "clamp(38px, 5vw, 60px)" }}>{T.title[l]}</h1>
            <p className="lead" style={{ marginTop: 22 }}>{T.intro[l]}</p>
            <div className="row gap-12" style={{ marginTop: 30 }}>
              <Link href={href(l, "booking")} className="btn btn-gold">{ui.book[l]}</Link>
              <a href="#prices" className="btn btn-outline">{T.seePrices[l]}</a>
            </div>
          </div>
          <Photo label={T.photo[l]} ratio="1 / 1" style={{ flex: "1 1 340px" }} />
        </div>
      </section>

      <section id="prices" className="band-white">
        <div className="container section">
          <p className="eyebrow">{T.stylesEyebrow[l]}</p>
          <h2 className="h2" style={{ marginBottom: 36 }}>{T.stylesTitle[l]}</h2>
          <div className="grid" style={{ ["--min" as string]: "320px" }}>
            {braidStyles.map((s) => (
              <div key={s.name.en} className="stack gap-12" style={{ background: "var(--cream)", borderRadius: 20, padding: 28 }}>
                <div className="row between gap-12" style={{ alignItems: "baseline" }}>
                  <h3 className="h3">{s.name[l]}</h3>
                  <span style={{ fontWeight: 700, color: "var(--copper)", whiteSpace: "nowrap" }}>{ui.from[l]} {formatPrice(l, s.price)}</span>
                </div>
                <p className="muted">{s.text[l]}</p>
                <p className="small">{T.time[l]}</p>
              </div>
            ))}
          </div>
          <div className="band-sand row center gap-24" style={{ marginTop: 28, padding: "24px 28px" }}>
            <strong style={{ fontFamily: "var(--serif)", fontSize: 24 }}>{T.kids[l]}</strong>
            <div className="row" style={{ gap: "10px 36px" }}>
              {T.kidsRows[l].map(([n, p]) => (
                <span key={n}>{n} <strong>{ui.from[l]} {formatPrice(l, p)}</strong></span>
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
            {T.steps[l].map((s, i) => (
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
            {T.faqs[l].map(([q, a]) => (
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
          {[1, 2, 3, 4].map((i) => <Photo key={i} label={T.photoShort[l]} ratio="3 / 4" radius="16px" />)}
        </div>
        <a href={salon.instagram} className="link" style={{ display: "inline-block", marginTop: 20 }}>{T.insta[l]}</a>
      </section>

      <Cta locale={l} title={T.cta[l]} text={T.ctaText[l]} />
    </>
  );
}
