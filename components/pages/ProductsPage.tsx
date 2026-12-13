import { Hero } from "@/components/SiteChrome";
import ShopGrid from "@/components/ShopGrid";
import type { Locale } from "@/lib/i18n";

const T = {
  eyebrow: { nl: "Shop", en: "Shop" },
  title: { nl: "Producten", en: "Products" },
  text: {
    nl: "[Hair extensions en verzorgingsproducten voor krullend en kroeshaar, uitgekozen door Mariam. Reserveer online, haal op en betaal in de salon.]",
    en: "[Hair extensions and care products for curly and coily hair, chosen by Mariam. Reserve online and pick up and pay in the salon.]",
  },
  steps: {
    nl: [
      ["1. Reserveer online", "Kies je product en opties en laat je naam en nummer achter."],
      ["2. Wij nemen contact op", "[Mariam bevestigt je reservering binnen één werkdag.]"],
      ["3. Ophalen & betalen", "Haal je producten op aan de Lange Mare 42 en betaal in de salon."],
    ],
    en: [
      ["1. Reserve online", "Choose your product and options and leave your name and number."],
      ["2. We contact you", "[Mariam confirms your reservation within one working day.]"],
      ["3. Pick up & pay", "Collect your products at Lange Mare 42 and pay in the salon."],
    ],
  } as Record<Locale, [string, string][]>,
};

export default function ProductsPage({ locale }: { locale: Locale }) {
  const l = locale;
  return (
    <>
      <Hero eyebrow={T.eyebrow[l]} title={T.title[l]} text={T.text[l]} />
      <section className="container" style={{ paddingTop: 40, paddingBottom: 72 }}>
        <ShopGrid locale={l} />
      </section>
      <section className="container" style={{ paddingBottom: 88 }}>
        <div className="band-sand pad grid" style={{ ["--min" as string]: "230px", gap: 28 }}>
          {T.steps[l].map(([title, text]) => (
            <div key={title}>
              <div style={{ fontFamily: "var(--serif)", fontWeight: 800, fontSize: 22 }}>{title}</div>
              <p className="muted" style={{ marginTop: 8 }}>{text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
