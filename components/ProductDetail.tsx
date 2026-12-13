"use client";

import { useState } from "react";
import { colourSwatches, formatPrice, type Product } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const T = {
  mainPhoto: { nl: "Hoofdfoto product", en: "Main product photo" },
  photo: { nl: "Foto", en: "Photo" },
  perPack: { nl: "per pak", en: "per pack" },
  perItem: { nl: "per stuk", en: "each" },
  length: { nl: "Lengte", en: "Length" },
  colour: { nl: "Kleur", en: "Colour" },
  texture: { nl: "Structuur", en: "Texture" },
  qty: { nl: "Aantal", en: "Quantity" },
  packs: { nl: "Pakken", en: "Packs" },
  tip: {
    nl: "[Hoeveel pakken heb ik nodig? Tip van Mariam, bijv. aantal pakken voor medium knotless braids.]",
    en: "[How many packs do I need? Mariam’s tip, e.g. number of packs for medium knotless braids.]",
  },
  reserveTitle: { nl: "Reserveren en ophalen", en: "Reserve for pickup" },
  name: { nl: "Naam", en: "Name" },
  phone: { nl: "Telefoon", en: "Phone" },
  email: { nl: "E-mail", en: "Email" },
  reserve: { nl: "Reserveer", en: "Reserve" },
  note: {
    nl: "Je betaalt nu nog niets. [We nemen binnen één werkdag contact met je op.] Je haalt op en betaalt in de salon.",
    en: "No payment now. [We’ll contact you within one working day.] You pick up and pay in the salon.",
  },
  soldOut: { nl: "Uitverkocht – vraag ons wanneer het weer binnen is.", en: "Sold out – ask us when it’s back in stock." },
  ask: { nl: "Vragen over dit product? Stuur ons een WhatsApp →", en: "Questions about this product? Ask us on WhatsApp →" },
  demoSent: {
    nl: "Dit is een demo: je reservering is niet verstuurd. In de echte website komt hij binnen in het beheerpaneel van Mariam.",
    en: "This is a demo: your reservation was not sent. On the real website it arrives in Mariam’s admin panel.",
  },
};

export default function ProductDetail({ locale, product, categoryName, whatsappHref }: { locale: Locale; product: Product; categoryName: string; whatsappHref: string }) {
  const l = locale;
  const o = product.options;
  const [length, setLength] = useState(o?.length[2] ?? "");
  const [colour, setColour] = useState(o?.colour[1] ?? "");
  const [texture, setTexture] = useState(o ? o.texture[1].en : "");
  const [qty, setQty] = useState(o ? 6 : 1);
  const [sent, setSent] = useState(false);
  const soldOut = product.stock === "out";

  return (
    <div className="row gap-48" style={{ alignItems: "flex-start" }}>
      <div className="stack gap-12" style={{ flex: "1 1 400px", minWidth: 0 }}>
        <div className="photo" style={{ aspectRatio: "1 / 1", borderRadius: 24 }}>{T.mainPhoto[l]}</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 12 }}>
          {[1, 2, 3, 4].map((i) => <div key={i} className="photo" style={{ aspectRatio: "1 / 1", borderRadius: 14 }}>{T.photo[l]}</div>)}
        </div>
      </div>

      <div className="stack gap-24" style={{ flex: "1 1 380px", minWidth: 0 }}>
        <div>
          <div className="small">{ui.brand[l]} · {categoryName}</div>
          <h1 className="h1" style={{ fontSize: "clamp(34px, 4.5vw, 48px)", marginTop: 8 }}>{product.name[l]}</h1>
          <div className="row center gap-12" style={{ marginTop: 14 }}>
            <span style={{ fontSize: 28, fontWeight: 700 }}>{formatPrice(l, product.price)}</span>
            <span className="small">{o ? T.perPack[l] : T.perItem[l]}</span>
            <span className={`pill pill-${product.stock}`}>{ui.stock[product.stock][l]}</span>
          </div>
        </div>

        {o ? (
          <>
            <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
              <legend style={{ fontWeight: 700, marginBottom: 10 }}>{T.length[l]}</legend>
              <div className="row gap-8">
                {o.length.map((v) => <button key={v} type="button" className="chip" aria-pressed={length === v} onClick={() => setLength(v)}>{v}</button>)}
              </div>
            </fieldset>
            <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
              <legend style={{ fontWeight: 700, marginBottom: 10 }}>{T.colour[l]} <span className="small">· {colour}</span></legend>
              <div className="row gap-12">
                {o.colour.map((c) => (
                  <button key={c} type="button" aria-pressed={colour === c} aria-label={`${T.colour[l]} ${c}`} onClick={() => setColour(c)}
                    style={{ background: "none", border: 0, padding: 0, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, minWidth: 44 }}>
                    <span style={{ width: 40, height: 40, borderRadius: "50%", background: colourSwatches[c], boxShadow: colour === c ? "0 0 0 3px var(--cream), 0 0 0 5px var(--ink)" : "inset 0 0 0 1px rgba(0,0,0,.15)" }} />
                    <span style={{ fontSize: 13, fontWeight: colour === c ? 700 : 400 }}>{c}</span>
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
              <legend style={{ fontWeight: 700, marginBottom: 10 }}>{T.texture[l]}</legend>
              <div className="row gap-8">
                {o.texture.map((v) => <button key={v.en} type="button" className="chip" aria-pressed={texture === v.en} onClick={() => setTexture(v.en)}>{v[l]}</button>)}
              </div>
            </fieldset>
          </>
        ) : null}

        <div className="row center gap-16">
          <strong>{o ? T.packs[l] : T.qty[l]}</strong>
          <div className="row center" style={{ border: "1px solid #d4c2a2", borderRadius: 12, background: "var(--white)" }}>
            <button type="button" aria-label="−1" onClick={() => setQty(Math.max(1, qty - 1))} style={{ width: 44, height: 44, border: 0, background: "none", fontSize: 20, cursor: "pointer" }}>−</button>
            <span style={{ width: 36, textAlign: "center", fontWeight: 700 }}>{qty}</span>
            <button type="button" aria-label="+1" onClick={() => setQty(qty + 1)} style={{ width: 44, height: 44, border: 0, background: "none", fontSize: 20, cursor: "pointer" }}>+</button>
          </div>
        </div>
        {o ? <div className="notice">{T.tip[l]}</div> : null}

        {soldOut ? (
          <div className="notice">{T.soldOut[l]}</div>
        ) : (
          <form className="card pad stack gap-16" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <div style={{ fontFamily: "var(--serif)", fontWeight: 800, fontSize: 24 }}>{T.reserveTitle[l]}</div>
            <div className="field"><label htmlFor="r-name">{T.name[l]}</label><input id="r-name" required autoComplete="name" /></div>
            <div className="grid" style={{ ["--min" as string]: "180px", gap: 16 }}>
              <div className="field"><label htmlFor="r-phone">{T.phone[l]}</label><input id="r-phone" type="tel" required autoComplete="tel" /></div>
              <div className="field"><label htmlFor="r-mail">{T.email[l]}</label><input id="r-mail" type="email" autoComplete="email" /></div>
            </div>
            <button type="submit" className="btn btn-gold" style={{ fontSize: 18 }}>{T.reserve[l]} {qty} {o ? T.packs[l].toLowerCase() : "×"}</button>
            {sent ? <div className="notice" role="status">{T.demoSent[l]}</div> : <p className="small">{T.note[l]}</p>}
          </form>
        )}
        <a href={whatsappHref} className="link" style={{ alignSelf: "flex-start" }}>{T.ask[l]}</a>
      </div>
    </div>
  );
}
