/**
 * Page text that Mariam can edit under Admin → Pages & text.
 * The default is what the site shows until she saves her own version (stored in page_texts).
 * Text in [square brackets] is draft text she still needs to check.
 */
import type { L, Locale } from "./i18n";

export type TextBlock = {
  key: string;
  label: string;
  hint?: string;
  multiline?: boolean;
  default: L;
};
export type TextPage = { id: string; title: string; blocks: TextBlock[] };

const STEPS_HINT = "One step per line.";
const PARAGRAPHS_HINT = "Leave an empty line between paragraphs.";
const PAIRS_HINT = "First line is the heading, the lines below are the text. Leave an empty line between items.";

export const TEXT_PAGES: TextPage[] = [
  {
    id: "home",
    title: "Home",
    blocks: [
      { key: "home.eyebrow", label: "Small line above the heading", default: { nl: "Kapsalon in hartje Leiden", en: "Hair salon in the heart of Leiden" } },
      { key: "home.title", label: "Main heading", default: { nl: "Je haar is 90% van je selfie.", en: "Your hair is 90% of your selfie." } },
      {
        key: "home.welcome",
        label: "Welcome text",
        multiline: true,
        default: {
          nl: "Bij All Nations Kapsalon vinden we dat iedereen zich op z’n best moet kunnen voelen. Of het nu gaat om een frisse knipbeurt of een compleet nieuwe look: wij zorgen dat jij straalt, op jouw eigen manier. Wie je ook bent en waar je ook vandaan komt, je bent hier altijd welkom. Laten we jouw haardromen waarmaken!",
          en: "At All Nations Kapsalon, we believe everyone deserves to feel their best. Whether it’s a fresh haircut or a new look, we’re here to make sure you shine in your own unique way. No matter who you are or where you’re from, you’re always welcome here. Let’s make your hair dreams come true!",
        },
      },
      { key: "home.badge", label: "Text on the photo badge", default: { nl: "Persoonlijk advies voor jouw haar", en: "Personal advice for your hair" } },
      { key: "home.openDays", label: "Opening days summary (yellow bar)", default: { nl: "Di, do t/m zo · ma op afspraak", en: "Tue, Thu–Sun · Mon by appointment" } },
      { key: "home.kids.title", label: "Kids heading", default: { nl: "Ook de kleintjes zijn welkom", en: "Little ones are welcome too" } },
      {
        key: "home.kids.text",
        label: "Kids text",
        multiline: true,
        default: {
          nl: "Ook kinderen zijn van harte welkom in onze salon! Ons team heeft veel ervaring met kinderen en neemt extra de tijd, zodat ze zich op hun gemak voelen tijdens het knippen. Of het nu hun eerste knipbeurt is of een frisse nieuwe look: je kleintje is bij ons in goede handen.",
          en: "We also welcome children in our salon! Our team is experienced in working with kids and takes extra care to ensure they feel comfortable during their haircut. Whether it’s their first trim or a fresh new look, your little one is in good hands.",
        },
      },
      {
        key: "home.quote",
        label: "Mariam’s quote",
        multiline: true,
        default: {
          nl: "“De naam All Nations staat voor mijn wens om een plek te maken waar iedereen zich welkom voelt.”",
          en: "“The name All Nations reflects my desire to create a space where everyone feels welcome.”",
        },
      },
      {
        key: "home.story",
        label: "Short story under the quote",
        multiline: true,
        default: {
          nl: "[Na jaren als kapper aan huis en in Den Haag opende Mariam haar eigen salon aan de Lange Mare. Een plek voor alle nationaliteiten, voor mannen, vrouwen en kinderen.]",
          en: "[After years of styling hair from home and in The Hague, Mariam opened her own salon on the Lange Mare. A place for every nationality, for men, women and children.]",
        },
      },
    ],
  },
  {
    id: "services",
    title: "Services",
    blocks: [
      {
        key: "services.intro",
        label: "Intro",
        multiline: true,
        default: {
          nl: "[Haarstyling voor elk krultype en elke haarstructuur: locs, vlechten, cornrows, baard trimmen, weaves en extensions. We nemen de tijd om je haar en je wensen te begrijpen.]",
          en: "[Hairstyling for every curl type and texture: locs, braids, cornrows, beard trims, weaves and extensions. We take time to understand your hair and what you want.]",
        },
      },
      {
        key: "services.kids.text",
        label: "Children welcome text",
        multiline: true,
        default: {
          nl: "Ook kinderen zijn van harte welkom in onze salon! Ons team heeft veel ervaring met kinderen en neemt extra de tijd, zodat ze zich op hun gemak voelen tijdens het knippen.",
          en: "We also welcome children in our salon! Our team is experienced in working with kids and takes extra care to ensure they feel comfortable during their haircut.",
        },
      },
      {
        key: "services.unsure.text",
        label: "“Not sure what to choose?” text",
        multiline: true,
        default: {
          nl: "[Stuur ons een foto van je haar en de look die je in gedachten hebt, dan adviseren we je over de beste stijl en prijs.]",
          en: "[Send us a photo of your hair and the look you have in mind, and we’ll advise you on the best style and price.]",
        },
      },
    ],
  },
  {
    id: "braids",
    title: "Braids",
    blocks: [
      {
        key: "braids.intro",
        label: "Intro",
        multiline: true,
        default: {
          nl: "Vlechten zijn mooi, praktisch en beschermen je eigen haar. Of je nu kiest voor strakke cornrows, lichte knotless braids of volle twists: we vlechten netjes, met aandacht voor je hoofdhuid en je natuurlijke haar. Met je eigen haar of met extensions.",
          en: "Braids look great, are practical and protect your own hair. Whether you choose neat cornrows, light knotless braids or full twists, we braid carefully, with attention to your scalp and natural hair. With your own hair or with extensions.",
        },
      },
      {
        key: "braids.steps",
        label: "How to prepare",
        hint: STEPS_HINT,
        multiline: true,
        default: {
          nl: [
            "[Maak een afspraak en vertel welke stijl, lengte en kleur je wilt. Een foto als voorbeeld helpt.]",
            "[Kom met schoon, droog en ontward haar, tenzij je wassen en drogen bij ons boekt.]",
            "[Nephaar: zelf meenemen of bij ons kopen? Mariam vult dit aan.]",
            "[Neem de tijd: grotere stijlen duren een paar uur. Neem gerust iets te drinken of te lezen mee.]",
          ].join("\n"),
          en: [
            "[Book an appointment and tell us the style, length and colour you want. An example photo helps.]",
            "[Come with clean, dry, detangled hair, unless you book a wash and dry with us.]",
            "[Extensions: bring your own or buy them here? Mariam to fill in.]",
            "[Allow time: bigger styles take a few hours. Feel free to bring something to drink or read.]",
          ].join("\n"),
        },
      },
      {
        key: "braids.faq",
        label: "Frequently asked questions",
        hint: "First line is the question, the lines below are the answer. Leave an empty line between questions.",
        multiline: true,
        default: {
          nl: [
            "Hoe lang blijven vlechten zitten?\n[Mariam vult aan, bijv. aantal weken per stijl en hoe je ze verzorgt.]",
            "Is vlechten slecht voor mijn haar?\n[Niet als het goed gebeurt. We vlechten niet te strak en letten op je haarlijn, zodat je haar gezond blijft.]",
            "Vlechten jullie ook bij kinderen?\n[Ja. We nemen extra de tijd zodat kinderen zich op hun gemak voelen. Zie de kinderprijzen hierboven.]",
            "Kunnen jullie vlechten ook weer uithalen?\n[Mariam vult aan: ja/nee en prijs.]",
          ].join("\n\n"),
          en: [
            "How long do braids last?\n[Mariam to fill in, e.g. number of weeks per style and how to care for them.]",
            "Is braiding bad for my hair?\n[Not when it’s done well. We don’t braid too tight and we look after your hairline, so your hair stays healthy.]",
            "Do you braid children’s hair too?\n[Yes. We take extra time so children feel at ease. See the children’s prices above.]",
            "Can you take braids out as well?\n[Mariam to fill in: yes/no and price.]",
          ].join("\n\n"),
        },
      },
    ],
  },
  {
    id: "prices",
    title: "Prices",
    blocks: [
      {
        key: "prices.intro",
        label: "Intro above the price list",
        multiline: true,
        default: {
          nl: "Alle prijzen zijn vanaf-prijzen. De uiteindelijke prijs hangt af van de lengte en dikte van je haar. Twijfel je? Bel of app ons voor advies.",
          en: "All prices are starting prices. The final price depends on the length and thickness of your hair. Not sure? Call or message us for advice.",
        },
      },
    ],
  },
  {
    id: "about",
    title: "About us",
    blocks: [
      { key: "about.title", label: "Heading", default: { nl: "Maak kennis met Mariam", en: "Meet Mariam" } },
      {
        key: "about.intro",
        label: "Intro",
        multiline: true,
        default: {
          nl: "[Het verhaal achter All Nations Kapsalon: een salon gebouwd op jarenlange ervaring, en op de wens om iedereen een plek te geven waar ze zich thuis voelen.]",
          en: "[The story behind All Nations Kapsalon: a salon built on years of experience, and on the wish to give everyone a place where they feel at home.]",
        },
      },
      { key: "about.story.title", label: "Story heading", default: { nl: "Van Sierra Leone naar Leiden", en: "From Sierra Leone to Leiden" } },
      {
        key: "about.story",
        label: "Her story",
        hint: PARAGRAPHS_HINT,
        multiline: true,
        default: {
          nl: [
            "[In 2002 vluchtte Mariam uit Sierra Leone en bouwde ze een nieuw leven op in Nederland. Ze volgde een kappersopleiding en begon aan huis, waar ze afspraak na afspraak een trouwe groep klanten opbouwde.]",
            "[Daarna huurde ze een stoel in een salon in Den Haag, en op 1 april [jaar] opende ze haar eigen salon: All Nations Kapsalon, aan de Lange Mare 42 in Leiden.]",
            "[Vandaag verwelkomt ze iedere nationaliteit en ieder gender, en biedt ze diensten voor mannen, vrouwen en kinderen.]",
          ].join("\n\n"),
          en: [
            "[In 2002 Mariam fled Sierra Leone and built a new life in the Netherlands. She trained as a hairdresser and started out working from home, building a loyal group of clients one appointment at a time.]",
            "[She then rented a chair in a salon in The Hague, and on 1 April [year] she opened her own salon: All Nations Kapsalon, at Lange Mare 42 in Leiden.]",
            "[Today she welcomes every nationality and every gender, and offers services for men, women and children.]",
          ].join("\n\n"),
        },
      },
      {
        key: "about.timeline",
        label: "Timeline",
        hint: "One line per moment: the year, then a | sign, then what happened.",
        multiline: true,
        default: {
          nl: "2002 | Vertrekt uit Sierra Leone\n[jaar] | Kappersopleiding, eerste klanten aan huis\n[jaar] | Huurt een stoel in Den Haag\n1 april [jaar] | Opent All Nations Kapsalon in Leiden",
          en: "2002 | Leaves Sierra Leone\n[year] | Hairdressing training, first clients at home\n[year] | Rents a chair in The Hague\n1 April [year] | Opens All Nations Kapsalon in Leiden",
        },
      },
      {
        key: "about.quote.name",
        label: "Quote: the name",
        multiline: true,
        default: {
          nl: "“De naam All Nations staat voor mijn wens om een plek te maken waar iedereen zich welkom voelt.”",
          en: "“The name All Nations reflects my desire to create a space where everyone feels welcome.”",
        },
      },
      {
        key: "about.quote.ease",
        label: "Quote: feeling at ease",
        multiline: true,
        default: {
          nl: "“Als vluchteling begrijp ik als geen ander hoe belangrijk het is om je op je gemak te voelen.”",
          en: "“As a refugee, I understand better than anyone how important it is to feel at ease.”",
        },
      },
      { key: "about.motto", label: "Motto", default: { nl: "Haar motto: “Bel gewoon, en ik lever.”", en: "Her motto: “Just call, and I’ll deliver.”" } },
      {
        key: "about.values",
        label: "What we stand for",
        hint: PAIRS_HINT,
        multiline: true,
        default: {
          nl: [
            "Iedereen is welkom\n[Wat je achtergrond, nationaliteit of haartype ook is: je krijgt hetzelfde warme welkom en dezelfde zorg.]",
            "Mannen, vrouwen & kinderen\n[Van baard trimmen tot knotless braids tot de eerste knipbeurt van je kind: de hele familie kan bij één salon terecht.]",
            "We care 4 you\n[We nemen de tijd om je haar en je wensen te begrijpen, en geven eerlijk advies over wat bij je past.]",
          ].join("\n\n"),
          en: [
            "Everyone is welcome\n[Whatever your background, nationality or hair type, you get the same warm welcome and the same care.]",
            "Men, women & children\n[From a beard trim to knotless braids to a child’s first haircut: the whole family can come to one salon.]",
            "We care 4 you\n[We take time to understand your hair and your wishes, and give honest advice about what suits you.]",
          ].join("\n\n"),
        },
      },
    ],
  },
  {
    id: "contact",
    title: "Contact",
    blocks: [
      {
        key: "contact.intro",
        label: "Intro",
        multiline: true,
        default: {
          nl: "Vragen, advies of een speciaal verzoek? Bel, app of stuur ons een bericht. We helpen je graag.",
          en: "Questions, advice or a special request? Call, WhatsApp or send us a message. We’re happy to help.",
        },
      },
      {
        key: "contact.directions",
        label: "How to get here",
        multiline: true,
        default: {
          nl: "[Zo kom je er: dichtstbijzijnde bushalte, parkeren, fietsenstalling. Mariam vult aan.]",
          en: "[Getting here: nearest bus stop, parking options, bike parking. Mariam to fill in.]",
        },
      },
    ],
  },
];

const BY_KEY = new Map(TEXT_PAGES.flatMap((p) => p.blocks.map((b) => [b.key, b] as const)));

export type TextKey = string;
export type Texts = Record<string, L>;

/** The text for a key: Mariam's saved version, or the default. Empty saved text falls back to the default. */
export function tx(texts: Texts, key: TextKey, locale: Locale): string {
  const saved = texts[key]?.[locale]?.trim();
  if (saved) return saved;
  const block = BY_KEY.get(key);
  if (!block) throw new Error(`Unknown text key: ${key}`);
  return block.default[locale];
}

export function defaultText(key: TextKey): L {
  return BY_KEY.get(key)?.default ?? { nl: "", en: "" };
}

/** "line\nline" → ["line", "line"] (empty lines dropped) */
export function lines(value: string): string[] {
  return value.split("\n").map((s) => s.trim()).filter(Boolean);
}

/** Blocks separated by an empty line → [[firstLine, rest]] */
export function pairs(value: string): [string, string][] {
  return value
    .split(/\n\s*\n/)
    .map((block) => lines(block))
    .filter((ls) => ls.length > 0)
    .map((ls) => [ls[0], ls.slice(1).join(" ")]);
}

/** Paragraphs separated by an empty line */
export function paragraphs(value: string): string[] {
  return value.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
}
