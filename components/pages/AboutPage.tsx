import { Cta, Hero, Photo } from "@/components/SiteChrome";
import type { Locale } from "@/lib/i18n";

const T = {
  eyebrow: { nl: "Over ons", en: "About us" },
  title: { nl: "Maak kennis met Mariam", en: "Meet Mariam" },
  text: {
    nl: "[Het verhaal achter All Nations Kapsalon: een salon gebouwd op jarenlange ervaring, en op de wens om iedereen een plek te geven waar ze zich thuis voelen.]",
    en: "[The story behind All Nations Kapsalon: a salon built on years of experience, and on the wish to give everyone a place where they feel at home.]",
  },
  portrait: { nl: "Portret van Mariam in de salon", en: "Portrait of Mariam in the salon" },
  herStory: { nl: "Haar verhaal", en: "Her story" },
  storyTitle: { nl: "Van Sierra Leone naar Leiden", en: "From Sierra Leone to Leiden" },
  paragraphs: {
    nl: [
      "[In 2002 vluchtte Mariam uit Sierra Leone en bouwde ze een nieuw leven op in Nederland. Ze volgde een kappersopleiding en begon aan huis, waar ze afspraak na afspraak een trouwe groep klanten opbouwde.]",
      "[Daarna huurde ze een stoel in een salon in Den Haag, en op 1 april [jaar] opende ze haar eigen salon: All Nations Kapsalon, aan de Lange Mare 42 in Leiden.]",
      "[Vandaag verwelkomt ze iedere nationaliteit en ieder gender, en biedt ze diensten voor mannen, vrouwen en kinderen.]",
    ],
    en: [
      "[In 2002 Mariam fled Sierra Leone and built a new life in the Netherlands. She trained as a hairdresser and started out working from home, building a loyal group of clients one appointment at a time.]",
      "[She then rented a chair in a salon in The Hague, and on 1 April [year] she opened her own salon: All Nations Kapsalon, at Lange Mare 42 in Leiden.]",
      "[Today she welcomes every nationality and every gender, and offers services for men, women and children.]",
    ],
  },
  timeline: {
    nl: [["2002", "Vertrekt uit Sierra Leone"], ["[jaar]", "Kappersopleiding, eerste klanten aan huis"], ["[jaar]", "Huurt een stoel in Den Haag"], ["1 april [jaar]", "Opent All Nations Kapsalon in Leiden"]],
    en: [["2002", "Leaves Sierra Leone"], ["[year]", "Hairdressing training, first clients at home"], ["[year]", "Rents a chair in The Hague"], ["1 April [year]", "Opens All Nations Kapsalon in Leiden"]],
  } as Record<Locale, [string, string][]>,
  nameLabel: { nl: "De naam", en: "The name" },
  nameQuote: {
    nl: "“De naam All Nations staat voor mijn wens om een plek te maken waar iedereen zich welkom voelt.”",
    en: "“The name All Nations reflects my desire to create a space where everyone feels welcome.”",
  },
  easeLabel: { nl: "Je op je gemak voelen", en: "Feeling at ease" },
  easeQuote: {
    nl: "“Als vluchteling begrijp ik als geen ander hoe belangrijk het is om je op je gemak te voelen.”",
    en: "“As a refugee, I understand better than anyone how important it is to feel at ease.”",
  },
  motto: { nl: "Haar motto: “Bel gewoon, en ik lever.”", en: "Her motto: “Just call, and I’ll deliver.”" },
  standFor: { nl: "Waar we voor staan", en: "What we stand for" },
  values: {
    nl: [
      ["Iedereen is welkom", "[Wat je achtergrond, nationaliteit of haartype ook is: je krijgt hetzelfde warme welkom en dezelfde zorg.]"],
      ["Mannen, vrouwen & kinderen", "[Van baard trimmen tot knotless braids tot de eerste knipbeurt van je kind: de hele familie kan bij één salon terecht.]"],
      ["We care 4 you", "[We nemen de tijd om je haar en je wensen te begrijpen, en geven eerlijk advies over wat bij je past.]"],
    ],
    en: [
      ["Everyone is welcome", "[Whatever your background, nationality or hair type, you get the same warm welcome and the same care.]"],
      ["Men, women & children", "[From a beard trim to knotless braids to a child’s first haircut: the whole family can come to one salon.]"],
      ["We care 4 you", "[We take time to understand your hair and your wishes, and give honest advice about what suits you.]"],
    ],
  } as Record<Locale, [string, string][]>,
  theSalon: { nl: "De salon", en: "The salon" },
  salonPhoto: { nl: "Foto van de salon", en: "Salon photo" },
  cta: { nl: "Kom langs", en: "Come and meet us" },
  ctaText: { nl: "Lange Mare 42, Leiden. Boek online of bel gewoon.", en: "Lange Mare 42, Leiden. Book online or just call." },
};

export default function AboutPage({ locale }: { locale: Locale }) {
  const l = locale;
  return (
    <>
      <Hero eyebrow={T.eyebrow[l]} title={T.title[l]} text={T.text[l]} />
      <section className="container section row gap-48" style={{ alignItems: "flex-start" }}>
        <Photo label={T.portrait[l]} ratio="3 / 4" radius="240px 240px 24px 24px" style={{ flex: "0 1 400px" }} />
        <div style={{ flex: "1 1 420px", minWidth: 0 }}>
          <p className="eyebrow">{T.herStory[l]}</p>
          <h2 className="h2" style={{ marginBottom: 24 }}>{T.storyTitle[l]}</h2>
          <div className="stack gap-16 muted" style={{ fontSize: 18 }}>
            {T.paragraphs[l].map((p) => <p key={p}>{p}</p>)}
          </div>
          <div style={{ marginTop: 32, borderLeft: "2px solid var(--ochre)", paddingLeft: 24 }}>
            {T.timeline[l].map(([y, e]) => (
              <div key={e} style={{ padding: "8px 0" }}><strong style={{ color: "var(--copper)" }}>{y}</strong> · {e}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="band-dark">
        <div className="container section">
          <div className="grid" style={{ ["--min" as string]: "320px", gap: 48 }}>
            {[[T.nameLabel, T.nameQuote], [T.easeLabel, T.easeQuote]].map(([label, quote]) => (
              <div key={label.en}>
                <p className="eyebrow gold">{label[l]}</p>
                <blockquote style={{ margin: 0, fontFamily: "var(--serif)", fontSize: "clamp(24px, 3vw, 32px)", lineHeight: 1.3, fontWeight: 700 }}>{quote[l]}</blockquote>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 48, fontSize: 20, color: "var(--ochre)", fontWeight: 700 }}>{T.motto[l]}</p>
        </div>
      </section>

      <section className="container section">
        <h2 className="h2" style={{ marginBottom: 32 }}>{T.standFor[l]}</h2>
        <div className="grid" style={{ ["--min" as string]: "280px" }}>
          {T.values[l].map(([title, text]) => (
            <div key={title} className="card pad">
              <h3 className="h3" style={{ marginBottom: 10 }}>{title}</h3>
              <p className="muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container" style={{ paddingBottom: 88 }}>
        <h2 className="h2" style={{ fontSize: 38, marginBottom: 26 }}>{T.theSalon[l]}</h2>
        <div className="grid" style={{ ["--min" as string]: "260px", gap: 16 }}>
          {[1, 2, 3].map((i) => <Photo key={i} label={T.salonPhoto[l]} radius="16px" />)}
        </div>
      </section>

      <Cta locale={l} title={T.cta[l]} text={T.ctaText[l]} />
    </>
  );
}
