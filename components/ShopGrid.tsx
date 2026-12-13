"use client";

import Link from "next/link";
import { useState } from "react";
import { formatPrice, productCategories, products, type ProductCategory } from "@/lib/content";
import { href, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const all = { nl: "Alles", en: "All" };
const photo = { nl: "Productfoto", en: "Product photo" };

export default function ShopGrid({ locale }: { locale: Locale }) {
  const [cat, setCat] = useState<ProductCategory | "all">("all");
  const shown = products.filter((p) => cat === "all" || p.category === cat);
  const catName = (id: ProductCategory) => productCategories.find((c) => c.id === id)!.name[locale];

  return (
    <>
      <div className="row gap-8" role="group" aria-label="Filter" style={{ marginBottom: 28 }}>
        <button type="button" className="chip" aria-pressed={cat === "all"} onClick={() => setCat("all")}>{all[locale]}</button>
        {productCategories.map((c) => (
          <button key={c.id} type="button" className="chip" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
            {c.name[locale]}
          </button>
        ))}
      </div>
      <div className="grid shop-grid" style={{ ["--min" as string]: "230px" }}>
        {shown.map((p) => (
          <Link
            key={p.slug}
            href={href(locale, "product", p.slug)}
            className="card stack"
            style={{ overflow: "hidden", color: "var(--ink)", opacity: p.stock === "out" ? 0.6 : 1 }}
          >
            <div className="photo" style={{ aspectRatio: "1 / 1", borderRadius: 0 }}>{photo[locale]}</div>
            <div className="stack gap-8" style={{ padding: "18px 20px 22px", flex: "1 1 auto" }}>
              <span className="small">{ui.brand[locale]} · {catName(p.category)}</span>
              <span style={{ fontWeight: 700, fontSize: 18, lineHeight: 1.3 }}>{p.name[locale]}</span>
              <span className="row between center gap-8" style={{ marginTop: "auto", paddingTop: 6 }}>
                <strong style={{ fontSize: 18 }}>{formatPrice(locale, p.price)}</strong>
                <span className={`pill pill-${p.stock}`}>{ui.stock[p.stock][locale]}</span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
