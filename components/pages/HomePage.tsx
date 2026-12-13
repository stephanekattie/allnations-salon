import Link from "next/link";
import { Photo } from "@/components/SiteChrome";
import ServiceCards from "@/components/ServiceCards";
import HoursTable from "@/components/HoursTable";
import { salon } from "@/lib/content";
import { href, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const T = {
  eyebrow: { nl: "Kapsalon in hartje Leiden", en: "Hair salon in the heart of Leiden" },
  title: { nl: "Je haar is 90% van je selfie.", en: "Your hair is 90% of your selfie." },
  welcome: {
    nl: "Bij All Nations Kapsalon vinden we dat iedereen zich op z’n best moet kunnen voelen. Of het nu gaat om een frisse knipbeurt of een compleet nieuwe look: wij zorgen dat jij straalt, op jouw eigen manier. Wie je ook bent en waar je ook vandaan komt, je bent hier altijd welkom. Laten we jouw haardromen waarmaken!",
    en: "At All Nations Kapsalon, we believe everyone deserves to feel their best. Whether it’s a fresh haircut or a new look, we’re here to make sure you shine in your own unique way. No matter who you are or where you’re from, you’re always welcome here. Let’s make your hair dreams come true!",
  },
  seePrices: { nl: "Bekijk prijzen", en: "See prices" },
  heroPhoto: { nl: "Foto van haar werk", en: "Photo of her work" },
  badge: { nl: "Persoonlijk advies voor jouw haar", en: "Personal advice for your hair" },
  address: { nl: "Adres", en: "Address" },
  callOrApp: { nl: "Bellen of WhatsApp", en: "Call or WhatsApp" },
  openOn: { nl: "Open op", en: "Open" },
  openDays: { nl: "Di, do t/m zo · ma op afspraak", en: "Tue, Thu–Sun · Mon by appointment" },
  ourServices: { nl: "Onze diensten", en: "Our services" },
  everyCurl: { nl: "Voor elke krul en elk haartype", en: "For every curl and every hair type" },
  fullList: { nl: "Volledige prijslijst →", en: "Full price list →" },
  kids: { nl: "Kids", en: "Kids" },
  kidsTitle: { nl: "Ook de kleintjes zijn welkom", en: "Little ones are welcome too" },
  kidsText: {
    nl: "Ook kinderen zijn van harte welkom in onze salon! Ons team heeft veel ervaring met kinderen en neemt extra de tijd, zodat ze zich op hun gemak voelen tijdens het knippen. Of het nu hun eerste knipbeurt is of een frisse nieuwe look: je kleintje is bij ons in goede handen.",
    en: "We also welcome children in our salon! Our team is experienced in working with kids and takes extra care to ensure they feel comfortable during their haircut. Whether it’s their first trim or a fresh new look, your little one is in good hands.",
  },
  kidsPrices: { nl: "Prijzen voor kinderen →", en: "Children’s prices →" },
  kidsPhoto: { nl: "Foto: kind in de stoel", en: "Photo: child in the chair" },
  standsFor: { nl: "Waar All Nations voor staat", en: "What All Nations stands for" },
  quote: {
    nl: "“De naam All Nations staat voor mijn wens om een plek te maken waar iedereen zich welkom voelt.”",
    en: "“The name All Nations reflects my desire to create a space where everyone feels welcome.”",
  },
  owner: { nl: "Mariam Jalloh, eigenaar", en: "Mariam Jalloh, owner" },
  story: {
    nl: "[Na jaren als kapper aan huis en in Den Haag opende Mariam haar eigen salon aan de Lange Mare. Een plek voor alle nationaliteiten, voor mannen, vrouwen en kinderen.]",
    en: "[After years of styling hair from home and in The Hague, Mariam opened her own salon on the Lange Mare. A place for every nationality, for men, women and children.]",
  },
  readStory: { nl: "Lees ons verhaal →", en: "Read our story →" },
  portrait: { nl: "Portret van Mariam", en: "Portrait of Mariam" },
  reviews: { nl: "Wat klanten zeggen", en: "What clients say" },
  reviewsNote: {
    nl: "[Hier komen de echte Google-reviews, automatisch opgehaald uit het Google-bedrijfsprofiel]",
    en: "[Real Google reviews will appear here automatically, from the Google Business Profile]",
  },
  map: { nl: "Kaart (Google Maps)", en: "Map (Google Maps)" },
};

export default function HomePage({ locale }: { locale: Locale }) {
  const l = locale;
  return (
    <>
      <section className="container section row center gap-48">
        <div style={{ flex: "1 1 420px", minWidth: 0 }}>
          <p className="eyebrow">{T.eyebrow[l]}</p>
          <h1 className="h1">{T.title[l]}</h1>
          <p className="lead" style={{ marginTop: 24 }}>{T.welcome[l]}</p>
          <div className="row gap-12" style={{ marginTop: 32 }}>
            <Link href={href(l, "booking")} className="btn btn-gold">{ui.book[l]}</Link>
            <Link href={href(l, "prices")} className="btn btn-outline">{T.seePrices[l]}</Link>
          </div>
        </div>
        <div style={{ flex: "1 1 360px", minWidth: 0, position: "relative" }}>
          <Photo label={T.heroPhoto[l]} ratio="4 / 5" radius="240px 240px 24px 24px" />
          <div className="band-dark" style={{ position: "absolute", left: 16, bottom: 24, padding: "16px 20px", borderRadius: 16, maxWidth: 220 }}>
            <div style={{ fontFamily: "var(--serif)", fontSize: 24, fontWeight: 800, color: "var(--ochre)" }}>We care 4 you</div>
            <div style={{ fontSize: 14, marginTop: 4 }}>{T.badge[l]}</div>
          </div>
        </div>
      </section>

      <section className="band-gold">
        <div className="container grid" style={{ ["--min" as string]: "220px", paddingTop: 24, paddingBottom: 24 }}>
          <div><strong>{T.address[l]}</strong><div>{salon.street}, {salon.postcode} {salon.city}</div></div>
          <div><strong>{T.callOrApp[l]}</strong><div><a href={salon.phoneHref}>{salon.phone}</a></div></div>
          <div><strong>{T.openOn[l]}</strong><div>{T.openDays[l]}</div></div>
        </div>
      </section>

      <section className="container section">
        <div className="row between gap-16" style={{ alignItems: "flex-end", marginBottom: 36 }}>
          <div>
            <p className="eyebrow">{T.ourServices[l]}</p>
            <h2 className="h2">{T.everyCurl[l]}</h2>
          </div>
          <Link href={href(l, "prices")} className="link">{T.fullList[l]}</Link>
        </div>
        <ServiceCards locale={l} />
      </section>

      <section className="container" style={{ paddingBottom: 88 }}>
        <div className="band-sand pad row center gap-32">
          <Photo label={T.kidsPhoto[l]} style={{ flex: "0 1 340px" }} />
          <div style={{ flex: "1 1 340px", minWidth: 0 }}>
            <p className="eyebrow">{T.kids[l]}</p>
            <h2 className="h2" style={{ fontSize: "clamp(28px, 3.5vw, 40px)" }}>{T.kidsTitle[l]}</h2>
            <p className="muted" style={{ margin: "14px 0 18px", fontSize: 18 }}>{T.kidsText[l]}</p>
            <Link href={href(l, "prices") + "#kids"} className="link" style={{ borderColor: "var(--ink)" }}>{T.kidsPrices[l]}</Link>
          </div>
        </div>
      </section>

      <section className="band-dark">
        <div className="container section row center gap-48">
          <Photo label={T.portrait[l]} ratio="3 / 4" style={{ flex: "0 1 360px", background: "#3a3028", color: "#d9c9ae" }} />
          <div style={{ flex: "1 1 400px", minWidth: 0 }}>
            <p className="eyebrow gold">{T.standsFor[l]}</p>
            <blockquote style={{ margin: 0, fontFamily: "var(--serif)", fontSize: "clamp(26px, 3vw, 36px)", lineHeight: 1.25, fontWeight: 700 }}>{T.quote[l]}</blockquote>
            <p style={{ marginTop: 20, color: "#d9c9ae" }}>{T.owner[l]}</p>
            <p style={{ marginTop: 24, color: "#efe4d2", maxWidth: 560 }}>{T.story[l]}</p>
            <Link href={href(l, "about")} className="link" style={{ display: "inline-block", marginTop: 24, color: "var(--ochre)" }}>{T.readStory[l]}</Link>
          </div>
        </div>
      </section>

      <section className="container section" style={{ paddingBottom: 40 }}>
        <h2 className="h2" style={{ marginBottom: 28 }}>{T.reviews[l]}</h2>
        <div style={{ border: "2px dashed #d4bf98", borderRadius: 20, padding: 40, textAlign: "center", color: "var(--muted-2)" }}>{T.reviewsNote[l]}</div>
      </section>

      <section className="container" style={{ paddingTop: 40, paddingBottom: 88 }}>
        <div className="row gap-32">
          <div className="card pad" style={{ flex: "1 1 340px", minWidth: 0 }}>
            <h2 className="h3" style={{ fontSize: 34, marginBottom: 20 }}>{ui.openingHours[l]}</h2>
            <HoursTable locale={l} />
            <div className="row gap-12" style={{ marginTop: 28 }}>
              <Link href={href(l, "booking")} className="btn btn-gold">{ui.book[l]}</Link>
              <a href={salon.whatsappHref} className="btn btn-outline">WhatsApp</a>
            </div>
          </div>
          <div className="stack gap-16" style={{ flex: "1 1 400px", minWidth: 0 }}>
            <a href={salon.mapsHref} target="_blank" rel="noreferrer"><Photo label={T.map[l]} ratio="16 / 10" /></a>
            <p><strong>All Nations Kapsalon</strong><br />{salon.street}, {salon.postcode} {salon.city}<br />{salon.phone} · {salon.email}</p>
          </div>
        </div>
      </section>
    </>
  );
}
