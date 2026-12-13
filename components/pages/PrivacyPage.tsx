import { Hero } from "@/components/SiteChrome";
import type { Locale } from "@/lib/i18n";

type Block = { h: string; p?: string[]; list?: string[]; after?: string[] };

const DOC: Record<Locale, { eyebrow: string; title: string; intro: string; updated: string; blocks: Block[] }> = {
  nl: {
    eyebrow: "Privacy",
    title: "Privacyverklaring",
    intro: "Hoe All Nations Kapsalon omgaat met je persoonsgegevens als je een afspraak maakt, een product reserveert of contact met ons opneemt.",
    updated: "Laatst bijgewerkt: [datum]",
    blocks: [
      { h: "Wie we zijn", p: ["All Nations Kapsalon, Lange Mare 42, 2312 GS Leiden, is verantwoordelijk voor de persoonsgegevens die hier worden beschreven. KvK-nummer: [KvK-nummer]. Vragen over je gegevens? Mail naar allnationskapsalon@gmail.com of bel 06 87 43 11 18."] },
      {
        h: "Welke gegevens we verzamelen",
        p: ["We verzamelen alleen de gegevens die we nodig hebben:"],
        list: [
          "**Afspraakaanvragen:** je naam, telefoonnummer, e-mailadres, de gekozen behandeling en tijd, en een eventuele opmerking.",
          "**Productreserveringen:** je naam, telefoonnummer, e-mailadres en de producten die je reserveert.",
          "**Contactformulier:** je naam, telefoonnummer of e-mailadres, en je bericht.",
        ],
        after: ["Deel alsjeblieft geen gevoelige informatie, zoals gezondheidsgegevens, in het opmerkingen- of berichtveld. Is er iets met je haar of hoofdhuid dat belangrijk is voor je afspraak? Vertel het ons in de salon."],
      },
      {
        h: "Waarom we ze gebruiken",
        list: [
          "Om je afspraak te plannen, te bevestigen en te wijzigen, en om je een bevestiging en herinnering per e-mail te sturen.",
          "Om contact met je op te nemen over een product dat je hebt gereserveerd.",
          "Om je vragen te beantwoorden.",
        ],
        after: ["We gebruiken je gegevens omdat ze nodig zijn om de dienst te leveren waar je om vroeg. We gebruiken ze niet voor reclame en verkopen ze nooit."],
      },
      { h: "Hoe lang we ze bewaren", p: ["[We bewaren afspraak- en reserveringsgegevens tot [2 jaar] na je laatste afspraak of reservering, zodat we je geschiedenis kunnen zien en je beter kunnen helpen. Berichten via het contactformulier verwijderen we na [6 maanden]. Mariam bevestigt deze termijnen.]"] },
      {
        h: "Met wie we ze delen",
        p: ["We delen je gegevens alleen met de diensten die de website laten werken:"],
        list: ["[Hosting van de website: bijv. Vercel]", "[Versturen van bevestigingen en herinneringen per e-mail: bijv. Resend]", "[Database voor afspraken en reserveringen: bijv. Supabase]"],
        after: ["Deze bedrijven verwerken de gegevens alleen in onze opdracht. [Controleren of een van hen gegevens buiten de EU opslaat en dat zo ja hier vermelden.]"],
      },
      { h: "Cookies", p: ["Deze website gebruikt alleen cookies die nodig zijn om de site te laten werken. We gebruiken geen tracking- of advertentiecookies.", "[Als we later Google Maps insluiten of websitestatistieken toevoegen, dit deel aanpassen en waar nodig een cookiemelding toevoegen.]"] },
      { h: "Je rechten", p: ["Je hebt het recht om de gegevens die we over je hebben in te zien, te laten corrigeren of verwijderen, bezwaar te maken tegen hoe we ze gebruiken, en er een kopie van te krijgen. Mail ons op allnationskapsalon@gmail.com en we reageren binnen een maand.", "Ben je niet tevreden over hoe we met je gegevens omgaan? Dan kun je een klacht indienen bij de Autoriteit Persoonsgegevens."] },
      { h: "Beveiliging", p: ["We beschermen je gegevens met beveiligde verbindingen (HTTPS) en alleen de eigenaar van de salon heeft toegang tot het beheerpaneel."] },
      { h: "Wijzigingen", p: ["We kunnen deze verklaring aanpassen. De datum bovenaan laat zien wanneer dat voor het laatst is gebeurd."] },
    ],
  },
  en: {
    eyebrow: "Privacy",
    title: "Privacy statement",
    intro: "How All Nations Kapsalon handles your personal data when you book, reserve a product or contact us.",
    updated: "Last updated: [date]",
    blocks: [
      { h: "Who we are", p: ["All Nations Kapsalon, Lange Mare 42, 2312 GS Leiden, is responsible for the personal data described here. Chamber of Commerce (KvK) number: [KvK number]. Questions about your data? Email allnationskapsalon@gmail.com or call 06 87 43 11 18."] },
      {
        h: "What data we collect",
        p: ["We only collect the data we need:"],
        list: [
          "**Booking requests:** your name, phone number, email address, the service and time you choose, and any note you add.",
          "**Product reservations:** your name, phone number, email address and the products you reserve.",
          "**Contact form:** your name, phone number or email address, and your message.",
        ],
        after: ["Please don’t share sensitive information, such as health details, in the note or message fields. If something about your hair or scalp matters for your appointment, you can tell us in the salon."],
      },
      {
        h: "Why we use it",
        list: [
          "To plan, confirm and change your appointment, and to send you a confirmation and a reminder by email.",
          "To contact you about a product you reserved.",
          "To answer your questions.",
        ],
        after: ["We use your data because it is needed to provide the service you asked for. We do not use it for advertising and we never sell it."],
      },
      { h: "How long we keep it", p: ["[We keep booking and reservation details for up to [2 years] after your last appointment or reservation, so we can see your history and help you better. Contact form messages are deleted after [6 months]. Mariam to confirm these periods.]"] },
      {
        h: "Who we share it with",
        p: ["We only share your data with the services that make the website work:"],
        list: ["[Website hosting: e.g. Vercel]", "[Email sending for confirmations and reminders: e.g. Resend]", "[Database for bookings and reservations: e.g. Supabase]"],
        after: ["These companies process the data only on our behalf. [Check whether any of them store data outside the EU and, if so, mention it here.]"],
      },
      { h: "Cookies", p: ["This website only uses cookies that are needed for it to work. We do not use tracking or advertising cookies.", "[If we embed Google Maps or add website statistics later, update this section and add a cookie banner where needed.]"] },
      { h: "Your rights", p: ["You have the right to see the data we have about you, to correct it, to have it deleted, to object to how we use it, and to receive a copy of it. Email us at allnationskapsalon@gmail.com and we’ll respond within one month.", "If you are not happy with how we handle your data, you can file a complaint with the Dutch Data Protection Authority (Autoriteit Persoonsgegevens)."] },
      { h: "Security", p: ["We protect your data with secure connections (HTTPS) and keep access to the admin panel limited to the salon owner."] },
      { h: "Changes", p: ["We may update this statement. The date at the top shows when it was last changed."] },
    ],
  },
};

/** Renders **bold** at the start of a list item. */
function Rich({ text }: { text: string }) {
  const m = text.match(/^\*\*(.+?)\*\*(.*)$/);
  return m ? <><strong>{m[1]}</strong>{m[2]}</> : <>{text}</>;
}

export default function PrivacyPage({ locale }: { locale: Locale }) {
  const d = DOC[locale];
  return (
    <>
      <Hero eyebrow={d.eyebrow} title={d.title} text={d.intro}>
        <p style={{ marginTop: 12, fontSize: 15 }}>{d.updated}</p>
      </Hero>
      <article className="container" style={{ maxWidth: 820, paddingTop: 48, paddingBottom: 88 }}>
        {d.blocks.map((b) => (
          <section key={b.h} style={{ padding: "28px 0", borderTop: "1px solid var(--line)" }}>
            <h2 className="h3" style={{ fontSize: 28, marginBottom: 14 }}>{b.h}</h2>
            {b.p?.map((t) => <p key={t} style={{ marginBottom: 14 }}>{t}</p>)}
            {b.list ? (
              <ul style={{ margin: "0 0 14px", paddingLeft: 22 }}>
                {b.list.map((t) => <li key={t} style={{ marginBottom: 6 }}><Rich text={t} /></li>)}
              </ul>
            ) : null}
            {b.after?.map((t) => <p key={t} style={{ marginBottom: 14 }}>{t}</p>)}
          </section>
        ))}
      </article>
    </>
  );
}
