"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { formatPrice, type Day } from "@/lib/content";
import type { BookingService } from "@/lib/site";
import { href, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const T = {
  title: { nl: "Afspraak maken", en: "Book an appointment" },
  text: {
    nl: "Kies een behandeling en je voorkeurstijd, en verstuur je aanvraag. Mariam bevestigt per e-mail [meestal dezelfde dag]. Liever bellen?",
    en: "Choose a service and your preferred time, and send your request. Mariam confirms by email [usually the same day]. Prefer to call?",
  },
  step1: { nl: "1. Kies een behandeling", en: "1. Choose a service" },
  step2: { nl: "2. Kies een datum en tijd", en: "2. Pick a date and time" },
  step3: { nl: "3. Je gegevens", en: "3. Your details" },
  groups: {
    women: { nl: "Dames", en: "Women" },
    men: { nl: "Heren", en: "Men" },
    girls: { nl: "Meisjes", en: "Girls" },
    boys: { nl: "Jongens", en: "Boys" },
  },
  allPrices: { nl: "Bekijk alle behandelingen en prijzen →", en: "See all services and prices →" },
  prevWeek: { nl: "Vorige week", en: "Previous week" },
  nextWeek: { nl: "Volgende week", en: "Next week" },
  onRequest: { nl: "Op afspraak", en: "On request" },
  closed: { nl: "Gesloten", en: "Closed" },
  times: { nl: "Beschikbare tijden op", en: "Available times on" },
  pickDay: { nl: "Kies eerst een dag.", en: "Pick a day first." },
  mondayNote: { nl: "Maandag alleen op afspraak. Bel ons om een tijd af te spreken.", en: "Monday is by appointment only. Call us to arrange a time." },
  name: { nl: "Naam", en: "Name" },
  phone: { nl: "Telefoonnummer", en: "Phone number" },
  email: { nl: "E-mail", en: "Email" },
  note: { nl: "Iets wat we moeten weten?", en: "Anything we should know?" },
  optional: { nl: "(optioneel)", en: "(optional)" },
  notePh: { nl: "Bijv. haarlengte, kleur van de extensions, inspiratiefoto", en: "E.g. hair length, colour of extensions, inspiration photo" },
  reminder: { nl: "Stuur me een dag van tevoren een herinnering per e-mail", en: "Email me a reminder the day before" },
  summary: { nl: "Je aanvraag", en: "Your request" },
  service: { nl: "Behandeling", en: "Service" },
  when: { nl: "Datum & tijd", en: "Date & time" },
  price: { nl: "Prijs", en: "Price" },
  priceNote: { nl: "[De uiteindelijke prijs hangt af van lengte en dikte. Je betaalt in de salon.]", en: "[Final price depends on length and thickness. Pay in the salon.]" },
  where: { nl: "Waar", en: "Where" },
  notChosen: { nl: "Nog niet gekozen", en: "Not chosen yet" },
  send: { nl: "Verstuur aanvraag", en: "Send booking request" },
  requestNote: { nl: "Dit is een aanvraag. Je krijgt een e-mail zodra Mariam je tijd bevestigt.", en: "This is a request. You’ll get an email as soon as Mariam confirms your time." },
  cancel: { nl: "[Kun je niet? Kosteloos annuleren of wijzigen tot 24 uur van tevoren.]", en: "[Can’t make it? Cancel or change free of charge up to 24 hours before.]" },
  demo: {
    nl: "Dit is een demo: je aanvraag is niet verstuurd. In de echte website komt hij binnen bij Mariam, die hem met één tik bevestigt.",
    en: "This is a demo: your request was not sent. On the real website it goes to Mariam, who confirms it with one tap.",
  },
};

type Group = keyof typeof T.groups;

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

/** Monday = 0 … Sunday = 6, matching the order of `hours`. */
function dayIndex(d: Date) {
  return (d.getDay() + 6) % 7;
}

function slotsFor(hours: Day[], d: Date): { time: string; taken: boolean }[] {
  const h = hours[dayIndex(d)];
  if (!h.hours) return [];
  const [open, close] = h.hours.en.split(" – ").map((s) => parseInt(s, 10));
  const out: { time: string; taken: boolean }[] = [];
  for (let m = open * 60; m <= (close - 1) * 60; m += 30) {
    const time = `${String(Math.floor(m / 60)).padStart(2, "0")}:${m % 60 ? "30" : "00"}`;
    // Demo only: mark some times as taken so the calendar looks realistic.
    const taken = (d.getDate() * 7 + m / 30) % 5 === 0;
    out.push({ time, taken });
  }
  return out;
}

/** Contact details shown on the booking page (from the database, passed in by the server). */
export type BookingSalon = { phone: string; phoneHref: string; street: string; city: string };

export default function BookingPage({
  locale,
  hours,
  salon,
  services: bookingServices,
}: {
  locale: Locale;
  hours: Day[];
  salon: BookingSalon;
  services: BookingService[];
}) {
  const l = locale;
  const [group, setGroup] = useState<Group>("women");
  const [service, setService] = useState(0);
  const [weekOffset, setWeekOffset] = useState(0);
  const [day, setDay] = useState<Date | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  // The dates depend on "today", so they are only worked out in the browser.
  const [today, setToday] = useState<Date | null>(null);
  useEffect(() => setToday(startOfDay(new Date())), []);

  const fmtDay = (d: Date, opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(l === "nl" ? "nl-NL" : "en-GB", opts).format(d);

  const week = useMemo(() => {
    if (!today) return [];
    const start = new Date(today);
    start.setDate(today.getDate() + 1 + weekOffset * 7);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return d;
    });
  }, [weekOffset, today]);

  const list = bookingServices.map((s, i) => ({ ...s, i })).filter((s) => s.group === group);
  const chosen = bookingServices[service];
  const slots = day ? slotsFor(hours, day) : [];
  const isMonday = day ? hours[dayIndex(day)].byAppointment : false;

  return (
    <>
      <section className="band-gold">
        <div className="container section-sm">
          <h1 className="h1">{T.title[l]}</h1>
          <p className="lead" style={{ color: "var(--ink)", marginTop: 14 }}>
            {T.text[l]} <a href={salon.phoneHref} style={{ fontWeight: 700 }}>{salon.phone}</a>
          </p>
        </div>
      </section>

      <form
        className="container section row gap-32"
        style={{ alignItems: "flex-start" }}
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
      >
        <div className="stack gap-24" style={{ flex: "999 1 560px", minWidth: 0 }}>
          <fieldset className="card pad" style={{ margin: 0 }}>
            <legend className="h3" style={{ float: "left", width: "100%", fontSize: 28, marginBottom: 18 }}>{T.step1[l]}</legend>
            <div className="row gap-8" style={{ marginBottom: 18, clear: "both" }}>
              {(Object.keys(T.groups) as Group[]).map((g) => (
                <button key={g} type="button" className="chip" aria-pressed={group === g} onClick={() => { setGroup(g); setService(bookingServices.findIndex((s) => s.group === g)); }}>
                  {T.groups[g][l]}
                </button>
              ))}
            </div>
            <div className="stack gap-8">
              {list.map((s) => (
                <label key={s.i} className="option">
                  <input type="radio" name="service" checked={service === s.i} onChange={() => setService(s.i)} />
                  <span style={{ flex: "1 1 auto" }}>
                    <span style={{ display: "block", fontWeight: 700 }}>{s.name[l]}</span>
                    <span className="small">{s.duration[l]}</span>
                  </span>
                  <span style={{ fontWeight: 700, whiteSpace: "nowrap" }}><span className="small">{ui.from[l]} </span>{formatPrice(l, s.price)}</span>
                </label>
              ))}
            </div>
            <Link href={href(l, "prices")} className="link" style={{ display: "inline-block", marginTop: 16, fontSize: 15 }}>{T.allPrices[l]}</Link>
          </fieldset>

          <fieldset className="card pad" style={{ margin: 0 }}>
            <legend className="h3" style={{ float: "left", width: "100%", fontSize: 28, marginBottom: 18 }}>{T.step2[l]}</legend>
            <div className="row between center gap-12" style={{ marginBottom: 14, clear: "both" }}>
              <button type="button" className="chip" disabled={weekOffset === 0} onClick={() => setWeekOffset(weekOffset - 1)} aria-label={T.prevWeek[l]}>‹</button>
              <strong>{week.length ? `${fmtDay(week[0], { day: "numeric", month: "long" })} – ${fmtDay(week[6], { day: "numeric", month: "long", year: "numeric" })}` : "\u00a0"}</strong>
              <button type="button" className="chip" disabled={weekOffset >= 7} onClick={() => setWeekOffset(weekOffset + 1)} aria-label={T.nextWeek[l]}>›</button>
            </div>
            <div className="days">
              {week.map((d) => {
                const h = hours[dayIndex(d)];
                const selected = day?.getTime() === d.getTime();
                return (
                  <button key={d.toISOString()} type="button" className="day" disabled={h.closed} aria-pressed={selected}
                    onClick={() => { setDay(d); setTime(null); }}>
                    <span style={{ fontSize: 13 }}>{h.short[l]}</span>
                    <strong>{d.getDate()}</strong>
                    <span className="note">{h.closed ? T.closed[l] : h.byAppointment ? T.onRequest[l] : ""}</span>
                  </button>
                );
              })}
            </div>
            <div style={{ marginTop: 22 }}>
              {!day ? (
                <p className="small">{T.pickDay[l]}</p>
              ) : isMonday ? (
                <p className="notice">{T.mondayNote[l]} <a href={salon.phoneHref} style={{ fontWeight: 700 }}>{salon.phone}</a></p>
              ) : (
                <>
                  <p style={{ fontWeight: 700, marginBottom: 12 }}>{T.times[l]} {fmtDay(day, { weekday: "long", day: "numeric", month: "long" })}</p>
                  <div className="slots">
                    {slots.map((s) => (
                      <button key={s.time} type="button" className="slot" disabled={s.taken} aria-pressed={time === s.time} onClick={() => setTime(s.time)}>{s.time}</button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </fieldset>

          <fieldset className="card pad" style={{ margin: 0 }}>
            <legend className="h3" style={{ float: "left", width: "100%", fontSize: 28, marginBottom: 18 }}>{T.step3[l]}</legend>
            <div className="grid" style={{ ["--min" as string]: "220px", clear: "both" }}>
              <div className="field"><label htmlFor="b-name">{T.name[l]}</label><input id="b-name" required autoComplete="name" /></div>
              <div className="field"><label htmlFor="b-phone">{T.phone[l]}</label><input id="b-phone" type="tel" required autoComplete="tel" /></div>
              <div className="field" style={{ gridColumn: "1 / -1" }}><label htmlFor="b-mail">{T.email[l]}</label><input id="b-mail" type="email" required autoComplete="email" /></div>
              <div className="field" style={{ gridColumn: "1 / -1" }}>
                <label htmlFor="b-note">{T.note[l]} <span className="small" style={{ fontWeight: 400 }}>{T.optional[l]}</span></label>
                <textarea id="b-note" rows={3} placeholder={T.notePh[l]} />
              </div>
              <label style={{ gridColumn: "1 / -1", display: "flex", gap: 12, alignItems: "center" }}>
                <input type="checkbox" defaultChecked style={{ width: 20, height: 20, accentColor: "var(--ink)" }} />
                {T.reminder[l]}
              </label>
            </div>
          </fieldset>
        </div>

        <aside className="band-dark stack gap-16" style={{ flex: "1 1 320px", minWidth: 0, borderRadius: 24, padding: 32, position: "sticky", top: 100 }}>
          <h2 className="h3" style={{ fontSize: 28 }}>{T.summary[l]}</h2>
          {[
            [T.service[l], chosen ? chosen.name[l] : T.notChosen[l]],
            [T.when[l], day && time ? `${fmtDay(day, { weekday: "long", day: "numeric", month: "long" })}, ${time}` : T.notChosen[l]],
            [T.price[l], chosen ? `${ui.from[l]} ${formatPrice(l, chosen.price)}` : "–"],
            [T.where[l], `${salon.street}, ${salon.city}`],
          ].map(([k, v]) => (
            <div key={k} style={{ borderTop: "1px solid #4a4037", paddingTop: 14 }}>
              <div style={{ fontSize: 14, color: "#d9c9ae" }}>{k}</div>
              <div style={{ fontWeight: 700, fontSize: 18, marginTop: 4 }}>{v}</div>
            </div>
          ))}
          <p style={{ fontSize: 14, color: "#d9c9ae" }}>{T.priceNote[l]}</p>
          <button type="submit" className="btn btn-gold" style={{ fontSize: 18 }} disabled={!day || !time}>{T.send[l]}</button>
          {sent ? (
            <p role="status" style={{ background: "var(--ochre)", color: "var(--ink)", borderRadius: 12, padding: "12px 14px", fontSize: 15 }}>{T.demo[l]}</p>
          ) : (
            <p style={{ fontSize: 14, color: "#efe4d2" }}>{T.requestNote[l]}</p>
          )}
          <p style={{ fontSize: 14, color: "#d9c9ae" }}>{T.cancel[l]}</p>
        </aside>
      </form>
    </>
  );
}
