"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";

const T = {
  title: { nl: "Stuur ons een bericht", en: "Send us a message" },
  text: {
    nl: "[We reageren meestal binnen één werkdag. Voor afspraken is online boeken het snelst.]",
    en: "[We usually reply within one working day. For appointments, booking online is quickest.]",
  },
  name: { nl: "Naam", en: "Name" },
  contact: { nl: "Telefoon of e-mail", en: "Phone or email" },
  message: { nl: "Bericht", en: "Message" },
  send: { nl: "Verstuur bericht", en: "Send message" },
  demo: {
    nl: "Dit is een demo: je bericht is niet verstuurd.",
    en: "This is a demo: your message was not sent.",
  },
};

export default function ContactForm({ locale }: { locale: Locale }) {
  const l = locale;
  const [sent, setSent] = useState(false);
  return (
    <div className="card pad row gap-48">
      <div style={{ flex: "1 1 260px", minWidth: 0 }}>
        <h2 className="h2" style={{ fontSize: 34, marginBottom: 12 }}>{T.title[l]}</h2>
        <p className="muted">{T.text[l]}</p>
      </div>
      <form className="grid" style={{ flex: "2 1 420px", minWidth: 0, ["--min" as string]: "220px" }} onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
        <div className="field"><label htmlFor="c-name">{T.name[l]}</label><input id="c-name" required autoComplete="name" /></div>
        <div className="field"><label htmlFor="c-contact">{T.contact[l]}</label><input id="c-contact" required /></div>
        <div className="field" style={{ gridColumn: "1 / -1" }}><label htmlFor="c-msg">{T.message[l]}</label><textarea id="c-msg" rows={5} required /></div>
        <div style={{ gridColumn: "1 / -1" }} className="row center gap-16">
          <button type="submit" className="btn btn-dark">{T.send[l]}</button>
          {sent ? <span className="notice" role="status">{T.demo[l]}</span> : null}
        </div>
      </form>
    </div>
  );
}
