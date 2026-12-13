import { Cta, Hero, Photo } from "@/components/SiteChrome";
import type { Locale } from "@/lib/i18n";
import { getSiteData } from "@/lib/site";
import { lines, pairs, paragraphs, tx } from "@/lib/texts";

const T = {
  eyebrow: { nl: "Over ons", en: "About us" },
  portrait: { nl: "Portret van Mariam in de salon", en: "Portrait of Mariam in the salon" },
  herStory: { nl: "Haar verhaal", en: "Her story" },
  nameLabel: { nl: "De naam", en: "The name" },
  easeLabel: { nl: "Je op je gemak voelen", en: "Feeling at ease" },
  standFor: { nl: "Waar we voor staan", en: "What we stand for" },
  theSalon: { nl: "De salon", en: "The salon" },
  salonPhoto: { nl: "Foto van de salon", en: "Salon photo" },
  cta: { nl: "Kom langs", en: "Come and meet us" },
  ctaText: { nl: "Lange Mare 42, Leiden. Boek online of bel gewoon.", en: "Lange Mare 42, Leiden. Book online or just call." },
};

export default async function AboutPage({ locale }: { locale: Locale }) {
  const l = locale;
  const { texts, photos } = await getSiteData();
  const timeline = lines(tx(texts, "about.timeline", l)).map((line) => {
    const [when, ...what] = line.split("|");
    return [when.trim(), what.join("|").trim()] as const;
  });
  return (
    <>
      <Hero eyebrow={T.eyebrow[l]} title={tx(texts, "about.title", l)} text={tx(texts, "about.intro", l)} />
      <section className="container section row gap-48" style={{ alignItems: "flex-start" }}>
        <Photo label={T.portrait[l]} ratio="3 / 4" radius="240px 240px 24px 24px" style={{ flex: "0 1 400px" }} photo={photos["about.portrait"]?.[0]} locale={l} />
        <div style={{ flex: "1 1 420px", minWidth: 0 }}>
          <p className="eyebrow">{T.herStory[l]}</p>
          <h2 className="h2" style={{ marginBottom: 24 }}>{tx(texts, "about.story.title", l)}</h2>
          <div className="stack gap-16 muted" style={{ fontSize: 18 }}>
            {paragraphs(tx(texts, "about.story", l)).map((p) => <p key={p}>{p}</p>)}
          </div>
          <div style={{ marginTop: 32, borderLeft: "2px solid var(--ochre)", paddingLeft: 24 }}>
            {timeline.map(([y, e]) => (
              <div key={e} style={{ padding: "8px 0" }}><strong style={{ color: "var(--copper)" }}>{y}</strong> · {e}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="band-dark">
        <div className="container section">
          <div className="grid" style={{ ["--min" as string]: "320px", gap: 48 }}>
            {([[T.nameLabel, "about.quote.name"], [T.easeLabel, "about.quote.ease"]] as const).map(([label, key]) => (
              <div key={label.en}>
                <p className="eyebrow gold">{label[l]}</p>
                <blockquote style={{ margin: 0, fontFamily: "var(--serif)", fontSize: "clamp(24px, 3vw, 32px)", lineHeight: 1.3, fontWeight: 700 }}>{tx(texts, key, l)}</blockquote>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 48, fontSize: 20, color: "var(--ochre)", fontWeight: 700 }}>{tx(texts, "about.motto", l)}</p>
        </div>
      </section>

      <section className="container section">
        <h2 className="h2" style={{ marginBottom: 32 }}>{T.standFor[l]}</h2>
        <div className="grid" style={{ ["--min" as string]: "280px" }}>
          {pairs(tx(texts, "about.values", l)).map(([title, text]) => (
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
          {[0, 1, 2].map((i) => <Photo key={i} label={T.salonPhoto[l]} radius="16px" photo={photos["about.salon"]?.[i]} locale={l} />)}
        </div>
      </section>

      <Cta locale={l} title={T.cta[l]} text={T.ctaText[l]} />
    </>
  );
}
