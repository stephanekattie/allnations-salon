/**
 * Sample content for the demo. In the next phase this moves to the database
 * and becomes editable in the admin panel.
 * Text in [square brackets] is a draft that Mariam still needs to check.
 */
import type { L } from "./i18n";

export const salon = {
  name: "All Nations Kapsalon",
  tagline: "We care 4 you",
  street: "Lange Mare 42",
  postcode: "2312 GS",
  city: "Leiden",
  phone: "06 87 43 11 18",
  phoneHref: "tel:+31687431118",
  whatsappHref: "https://wa.me/31687431118",
  email: "allnationskapsalon@gmail.com",
  instagram: "#", // [Instagram link]
  mapsHref: "https://maps.google.com/?q=Lange+Mare+42,+2312+GS+Leiden",
  owner: "Mariam Jalloh",
};

export type Day = { day: L; short: L; hours: L | null; closed?: boolean; byAppointment?: boolean };

export const hours: Day[] = [
  { day: { nl: "Maandag", en: "Monday" }, short: { nl: "Ma", en: "Mon" }, hours: null, byAppointment: true },
  { day: { nl: "Dinsdag", en: "Tuesday" }, short: { nl: "Di", en: "Tue" }, hours: { nl: "11:00 – 19:00", en: "11:00 – 19:00" } },
  { day: { nl: "Woensdag", en: "Wednesday" }, short: { nl: "Wo", en: "Wed" }, hours: null, closed: true },
  { day: { nl: "Donderdag", en: "Thursday" }, short: { nl: "Do", en: "Thu" }, hours: { nl: "11:00 – 21:00", en: "11:00 – 21:00" } },
  { day: { nl: "Vrijdag", en: "Friday" }, short: { nl: "Vr", en: "Fri" }, hours: { nl: "11:00 – 19:00", en: "11:00 – 19:00" } },
  { day: { nl: "Zaterdag", en: "Saturday" }, short: { nl: "Za", en: "Sat" }, hours: { nl: "10:00 – 18:00", en: "10:00 – 18:00" } },
  { day: { nl: "Zondag", en: "Sunday" }, short: { nl: "Zo", en: "Sun" }, hours: { nl: "10:00 – 18:00", en: "10:00 – 18:00" } },
];

export type Service = {
  id: string;
  name: L;
  text: L;
  from: number;
  page?: "braids";
};

export const services: Service[] = [
  {
    id: "braids",
    name: { nl: "Vlechten & cornrows", en: "Braids & cornrows" },
    text: {
      nl: "[Knotless braids, crochet braids, cornrows en twists, met eigen of nephaar.]",
      en: "[Knotless braids, crochet braids, cornrows and twists, with your own hair or extensions.]",
    },
    from: 60,
    page: "braids",
  },
  {
    id: "locs",
    name: { nl: "Dreadlocks", en: "Dreadlocks" },
    text: {
      nl: "[Nieuwe locs zetten en bestaande locs onderhouden.]",
      en: "[Starting new locs and maintaining existing ones.]",
    },
    from: 180,
  },
  {
    id: "weaves",
    name: { nl: "Weaves & pruiken", en: "Weaves & wigs" },
    text: {
      nl: "[Weaves per baan of het hele hoofd, lace wigs plakken en pruiken op maat.]",
      en: "[Weaves per track or full head, lace wig installs and custom wigs.]",
    },
    from: 45,
  },
  {
    id: "cuts",
    name: { nl: "Knippen & baard", en: "Cuts & beards" },
    text: {
      nl: "[Knippen, wassen en föhnen voor dames en heren, contouren en baard trimmen.]",
      en: "[Cuts, washing and blow-drys for women and men, line-ups and beard trims.]",
    },
    from: 17.5,
  },
  {
    id: "colour",
    name: { nl: "Kleuren & highlights", en: "Colour & highlights" },
    text: {
      nl: "[Verven, spoelingen, highlights en permanent, voor kort en lang haar.]",
      en: "[Colouring, rinses, highlights and perms, for short and long hair.]",
    },
    from: 42.5,
  },
  {
    id: "treatments",
    name: { nl: "Behandelingen", en: "Treatments" },
    text: {
      nl: "[Olie- en vitaminebehandelingen en ontkroezen, voor gezond en sterk haar.]",
      en: "[Oil and vitamin treatments and relaxing, for healthy, strong hair.]",
    },
    from: 62.5,
  },
];

export type PriceRow = { name: L; price: number; minutes?: number };
export type PriceGroup = { id: string; title: L; rows: PriceRow[]; linkToBraids?: boolean };

const r = (nl: string, en: string, price: number): PriceRow => ({ name: { nl, en }, price });

export const womenPrices: PriceGroup[] = [
  {
    id: "cuts",
    title: { nl: "Knippen & stylen", en: "Cuts & styling" },
    rows: [
      r("Knippen", "Cut", 42.5),
      r("Wassen", "Wash", 17.5),
      r("Drogen", "Dry", 17.5),
      r("Spijken", "Spijken [?]", 17.5),
      r("Föhnen", "Blow-dry", 80),
      r("Tangen", "Curling / straightening iron", 62.5),
    ],
  },
  {
    id: "braids",
    title: { nl: "Vlechten & locs", en: "Braids & locs" },
    linkToBraids: true,
    rows: [
      r("Cornrows (eigen haar)", "Cornrows (own hair)", 85),
      r("Twisten", "Twists", 130),
      r("Crochet braids", "Crochet braids", 180),
      r("Vlechten met nephaar", "Braids with extensions", 180),
      r("Dreadlocks", "Dreadlocks", 180),
      r("Knotless braids", "Knotless braids", 280),
    ],
  },
  {
    id: "weaves",
    title: { nl: "Weaves & pruiken", en: "Weaves & wigs" },
    rows: [
      r("Weaven per baan", "Weave per track", 45),
      r("Lace wig plakken", "Lace wig install", 120),
      r("Weave hele hoofd", "Full-head weave", 180),
      r("Pruik maken", "Custom wig", 280),
    ],
  },
  {
    id: "colour",
    title: { nl: "Kleuren & permanent", en: "Colour & perms" },
    rows: [
      r("Verven kort haar", "Colour, short hair", 62.5),
      r("Spoeling", "Colour rinse", 80),
      r("Highlights", "Highlights", 80),
      r("Verven lang haar", "Colour, long hair", 130),
      r("Permanent", "Perm", 180),
    ],
  },
  {
    id: "treatments",
    title: { nl: "Behandelingen", en: "Treatments" },
    rows: [
      r("Oliebehandeling", "Oil treatment", 62.5),
      r("Vitaminebehandeling", "Vitamin treatment", 62.5),
      r("Ontkroezen", "Relaxer", 130),
    ],
  },
];

export const otherPrices: { id: string; title: L; rows: PriceRow[] }[] = [
  {
    id: "men",
    title: { nl: "Heren", en: "Men" },
    rows: [
      r("Wassen", "Wash", 17.5),
      r("Drogen", "Dry", 17.5),
      r("Baard trimmen / model", "Beard trim / shape", 17.5),
      r("Contouren", "Line-up", 20),
      r("Knippen", "Cut", 32.5),
      r("Verven", "Colour", 42.5),
    ],
  },
  {
    id: "girls",
    title: { nl: "Meisjes", en: "Girls" },
    rows: [
      r("Wassen", "Wash", 12.5),
      r("Drogen", "Dry", 12.5),
      r("Knippen t/m 10 jaar", "Cut up to age 10", 27.5),
      r("Knippen 11 t/m 17 jaar", "Cut ages 11–17", 32.5),
      r("Cornrows (eigen haar)", "Cornrows (own hair)", 75),
      r("Twisten (eigen haar)", "Twists (own hair)", 130),
    ],
  },
  {
    id: "boys",
    title: { nl: "Jongens", en: "Boys" },
    rows: [
      r("Wassen", "Wash", 5),
      r("Drogen", "Dry", 5),
      r("Knippen t/m 10 jaar", "Cut up to age 10", 20),
      r("Knippen 11 t/m 17 jaar", "Cut ages 11–17", 25),
      r("Cornrows (eigen haar)", "Cornrows (own hair)", 60),
      r("Twisten (eigen haar)", "Twists (own hair)", 70),
    ],
  },
];

export const braidStyles: { name: L; price: number; text: L }[] = [
  {
    name: { nl: "Cornrows", en: "Cornrows" },
    price: 85,
    text: {
      nl: "[Strakke vlechten plat op het hoofd, in rechte lijnen of in een patroon. In je eigen haar, ideaal als beschermende stijl.]",
      en: "[Neat braids flat against the scalp, in straight lines or a pattern. In your own hair, ideal as a protective style.]",
    },
  },
  {
    name: { nl: "Twists", en: "Twists" },
    price: 130,
    text: {
      nl: "[Twee strengen om elkaar gedraaid. Een zachte, lichte stijl die je haar rust geeft en mooi uitgroeit.]",
      en: "[Two strands twisted around each other. A soft, light style that gives your hair a rest and grows out nicely.]",
    },
  },
  {
    name: { nl: "Crochet braids", en: "Crochet braids" },
    price: 180,
    text: {
      nl: "[Extensions worden met een haaknaald aan cornrows bevestigd. Snel klaar, veel volume en veel stijlen mogelijk.]",
      en: "[Extensions are attached to cornrows with a crochet hook. Quick to do, lots of volume and many styles possible.]",
    },
  },
  {
    name: { nl: "Vlechten met nephaar", en: "Box braids with extensions" },
    price: 180,
    text: {
      nl: "[Klassieke box braids met extensions voor extra lengte en volume, in de dikte en lengte die jij kiest.]",
      en: "[Classic box braids with extensions for extra length and volume, in the thickness and length you choose.]",
    },
  },
  {
    name: { nl: "Knotless braids", en: "Knotless braids" },
    price: 280,
    text: {
      nl: "[Vlechten zonder knoop aan de basis. Lichter, natuurlijker en minder spanning op je hoofdhuid.]",
      en: "[Braids without a knot at the base. Lighter, more natural and less tension on your scalp.]",
    },
  },
];

export type ProductCategory = "ext" | "wash" | "style" | "treat" | "acc";
export const productCategories: { id: ProductCategory; name: L }[] = [
  { id: "ext", name: { nl: "Hair extensions", en: "Hair extensions" } },
  { id: "wash", name: { nl: "Shampoo & conditioner", en: "Shampoo & conditioner" } },
  { id: "style", name: { nl: "Styling", en: "Styling" } },
  { id: "treat", name: { nl: "Behandelingen", en: "Treatments" } },
  { id: "acc", name: { nl: "Accessoires", en: "Accessories" } },
];

export type Stock = "in" | "low" | "out";
export type Product = {
  slug: string;
  name: L;
  category: ProductCategory;
  stock: Stock;
  price: number | null; // null = [price] still to fill in
  options?: { length: string[]; colour: string[]; texture: L[] };
  description?: L;
};

const p = (slug: string, nl: string, en: string, category: ProductCategory, stock: Stock = "in"): Product => ({
  slug,
  name: { nl, en },
  category,
  stock,
  price: null,
});

export const products: Product[] = [
  {
    ...p("pre-stretched-braiding-hair", "Pre-stretched vlechthaar", "Pre-stretched braiding hair", "ext"),
    options: {
      length: ["16″", "20″", "26″", "30″"],
      colour: ["1", "1B", "2", "4", "27", "30", "613"],
      texture: [
        { nl: "Steil", en: "Straight" },
        { nl: "Yaki", en: "Yaki" },
        { nl: "Kinky", en: "Kinky" },
      ],
    },
    description: {
      nl: "[Pre-stretched haar scheelt tijd bij het vlechten en geeft mooie, gelijke punten. Licht en makkelijk om mee te werken. Mariam vult merk, materiaal en verzorgingstips aan.]",
      en: "[Pre-stretched hair saves time when braiding and gives neat, even ends. Lightweight and easy to work with. Mariam to add brand details, material and care tips.]",
    },
  },
  p("kinky-curly-crochet-hair", "Kinky curly crochet haar", "Kinky curly crochet hair", "ext"),
  p("faux-locs-crochet", "Faux locs (crochet)", "Faux locs (crochet)", "ext", "low"),
  p("human-hair-weave-bundle", "Human hair weave bundel", "Human hair weave bundle", "ext", "out"),
  p("moisturising-shampoo", "Hydraterende shampoo", "Moisturising shampoo", "wash"),
  p("leave-in-conditioner", "Leave-in conditioner", "Leave-in conditioner", "wash"),
  p("curl-defining-cream", "Krullencrème", "Curl defining cream", "style"),
  p("edge-control", "Edge control", "Edge control", "style", "low"),
  p("deep-conditioning-mask", "Intensief haarmasker", "Deep conditioning mask", "treat"),
  p("hair-scalp-oil", "Haar- & hoofdhuidolie", "Hair & scalp oil", "treat"),
  p("satin-bonnet", "Satijnen bonnet", "Satin bonnet", "acc"),
  p("wide-tooth-comb", "Grove kam", "Wide-tooth comb", "acc"),
];

export const colourSwatches: Record<string, string> = {
  "1": "#141210",
  "1B": "#2A211B",
  "2": "#3B2A20",
  "4": "#5A3A26",
  "27": "#B9783C",
  "30": "#8C4A23",
  "613": "#EBD3A0",
};

/** Services offered in the booking form (demo list; full list comes from the admin). */
export const bookingServices: { group: "women" | "men" | "girls" | "boys"; name: L; price: number; duration: L }[] = [
  { group: "women", name: { nl: "Knotless braids", en: "Knotless braids" }, price: 280, duration: { nl: "[X uur]", en: "[X hours]" } },
  { group: "women", name: { nl: "Vlechten met nephaar", en: "Box braids with extensions" }, price: 180, duration: { nl: "[X uur]", en: "[X hours]" } },
  { group: "women", name: { nl: "Cornrows (eigen haar)", en: "Cornrows (own hair)" }, price: 85, duration: { nl: "[X uur]", en: "[X hours]" } },
  { group: "women", name: { nl: "Knippen", en: "Cut" }, price: 42.5, duration: { nl: "[X min]", en: "[X min]" } },
  { group: "women", name: { nl: "Wassen", en: "Wash" }, price: 17.5, duration: { nl: "[X min]", en: "[X min]" } },
  { group: "men", name: { nl: "Knippen", en: "Cut" }, price: 32.5, duration: { nl: "[X min]", en: "[X min]" } },
  { group: "men", name: { nl: "Baard trimmen / model", en: "Beard trim / shape" }, price: 17.5, duration: { nl: "[X min]", en: "[X min]" } },
  { group: "men", name: { nl: "Contouren", en: "Line-up" }, price: 20, duration: { nl: "[X min]", en: "[X min]" } },
  { group: "girls", name: { nl: "Knippen t/m 10 jaar", en: "Cut up to age 10" }, price: 27.5, duration: { nl: "[X min]", en: "[X min]" } },
  { group: "girls", name: { nl: "Cornrows (eigen haar)", en: "Cornrows (own hair)" }, price: 75, duration: { nl: "[X uur]", en: "[X hours]" } },
  { group: "boys", name: { nl: "Knippen t/m 10 jaar", en: "Cut up to age 10" }, price: 20, duration: { nl: "[X min]", en: "[X min]" } },
  { group: "boys", name: { nl: "Cornrows (eigen haar)", en: "Cornrows (own hair)" }, price: 60, duration: { nl: "[X uur]", en: "[X hours]" } },
];

export function formatPrice(locale: "nl" | "en", value: number | null): string {
  if (value === null) return locale === "nl" ? "€[prijs]" : "€[price]";
  const s = value.toFixed(2);
  return "€" + (locale === "nl" ? s.replace(".", ",") : s);
}
