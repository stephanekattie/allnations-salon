import Link from "next/link";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import { getSiteData } from "@/lib/site";
import { formatPrice, productCategories, products } from "@/lib/content";
import { href, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const T = {
  products: { nl: "Producten", en: "Products" },
  about: { nl: "Over dit product", en: "About this product" },
  noDescription: { nl: "[Mariam vult een beschrijving in via het beheerpaneel.]", en: "[Mariam adds a description in the admin panel.]" },
  useFor: { nl: "Gebruik het voor", en: "Use it for" },
  knotless: { nl: "Knotless braids →", en: "Knotless braids →" },
  box: { nl: "Vlechten met nephaar →", en: "Box braids with extensions →" },
  also: { nl: "Misschien ook iets voor jou", en: "You might also like" },
  photo: { nl: "Productfoto", en: "Product photo" },
};

export default async function ProductPage({ locale, slug }: { locale: Locale; slug: string }) {
  const { salon } = await getSiteData();
  const l = locale;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();
  const category = productCategories.find((c) => c.id === product.category)!;
  const related = products.filter((p) => p.slug !== slug).sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category)).slice(0, 4);

  return (
    <>
      <section className="container" style={{ paddingTop: 28, paddingBottom: 72 }}>
        <p className="small" style={{ marginBottom: 28 }}>
          <Link href={href(l, "products")}>{T.products[l]}</Link> / {category.name[l]} / <strong style={{ color: "var(--ink)" }}>{product.name[l]}</strong>
        </p>
        <ProductDetail locale={l} product={product} categoryName={category.name[l]} whatsappHref={salon.whatsappHref} />
      </section>

      <section className="band-white">
        <div className="container section-sm row gap-48">
          <div style={{ flex: "2 1 420px", minWidth: 0 }}>
            <h2 className="h2" style={{ fontSize: 34, marginBottom: 16 }}>{T.about[l]}</h2>
            <p className="muted" style={{ fontSize: 18 }}>{product.description?.[l] ?? T.noDescription[l]}</p>
          </div>
          {product.category === "ext" ? (
            <div style={{ flex: "1 1 280px", minWidth: 0, background: "var(--cream)", borderRadius: 20, padding: 28 }}>
              <div style={{ fontWeight: 700, marginBottom: 8 }}>{T.useFor[l]}</div>
              <Link href={href(l, "braids")} style={{ display: "block", padding: "10px 0", borderBottom: "1px solid var(--line)", fontWeight: 700 }}>{T.knotless[l]}</Link>
              <Link href={href(l, "braids")} style={{ display: "block", padding: "10px 0", fontWeight: 700 }}>{T.box[l]}</Link>
            </div>
          ) : null}
        </div>
      </section>

      <section className="container section">
        <h2 className="h2" style={{ fontSize: 34, marginBottom: 26 }}>{T.also[l]}</h2>
        <div className="grid" style={{ ["--min" as string]: "220px" }}>
          {related.map((p) => (
            <Link key={p.slug} href={href(l, "product", p.slug)} className="card" style={{ overflow: "hidden", color: "var(--ink)" }}>
              <div className="photo" style={{ aspectRatio: "1 / 1", borderRadius: 0 }}>{T.photo[l]}</div>
              <div style={{ padding: "16px 18px 20px" }}>
                <div className="small">{ui.brand[l]}</div>
                <div style={{ fontWeight: 700, marginTop: 4 }}>{p.name[l]}</div>
                <div style={{ fontWeight: 700, marginTop: 8 }}>{formatPrice(l, p.price)}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
