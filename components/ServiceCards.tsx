import Link from "next/link";
import { formatPrice } from "@/lib/content";
import { getSiteData } from "@/lib/site";
import { href, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";
import { Photo } from "./SiteChrome";

const more = { nl: "Meer info →", en: "More info →" };
const photo = { nl: "Foto", en: "Photo" };

export default async function ServiceCards({ locale, withPhotos = false }: { locale: Locale; withPhotos?: boolean }) {
  const { services } = await getSiteData();
  return (
    <div className="grid" style={{ ["--min" as string]: "300px" }}>
      {services.map((s) => (
        <Link
          key={s.id}
          href={s.id === "braids" ? href(locale, "braids") : href(locale, "services") + "#" + s.id}
          id={withPhotos ? s.id : undefined}
          className="card stack"
          style={{ overflow: "hidden", color: "var(--ink)" }}
        >
          {withPhotos ? <Photo label={`${photo[locale]}: ${s.name[locale]}`} ratio="16 / 10" radius="0" photo={s.photo} locale={locale} /> : null}
          <div className="stack gap-8" style={{ padding: 28, flex: "1 1 auto" }}>
            <span style={{ fontFamily: "var(--serif)", fontSize: 26, fontWeight: 800 }}>{s.name[locale]}</span>
            <span className="muted">{s.text[locale]}</span>
            <span className="row between" style={{ marginTop: "auto", paddingTop: 10, fontWeight: 700 }}>
              <span style={{ color: "var(--copper)" }}>{s.from !== null ? `${ui.from[locale]} ${formatPrice(locale, s.from)}` : ""}</span>
              <span>{more[locale]}</span>
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
