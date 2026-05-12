// All redigerbara värden för NailsBy.Lii samlade på ett ställe.
// Lisa byter ut TODO-värdena innan deploy.

export const SITE = {
  name: "NailsBy.Lii",
  tagline: "Unika naglar med perfektion i varje detalj",
  description:
    "Certifierad nagelterapeut i Ängelholm. Skräddarsydda nageldesigner, gelénaglar, förlängning, nail art och återbesök — bokas enkelt via DM eller SMS.",
  url: "https://nailsbylii.se", // TODO bekräfta slutgiltig domän
  locale: "sv-SE",
  ownerName: "Lisa Tran",
  ownerTitle: "Certifierad nagelterapeut",
  city: "Ängelholm",
  priceRange: "$$",
};

export const CONTACT = {
  // TODO Lisa: fyll i ditt riktiga nummer i E.164-format (utan mellanslag)
  phone: "+46700000000",
  // Visningsformat för knappar/skyltar
  phoneDisplay: "+46 70 000 00 00",
  // TODO Lisa: din epost
  email: "hej@nailsbylii.se",
};

export const SOCIAL = {
  // TODO Lisa: bekräfta exakt Instagram-handle (utan @)
  instagram: "nailsby.lii",
  // TODO Lisa: TikTok-handle om du har en (utan @), annars sätt null
  tiktok: "nailsby.lii",
};

export const ADDRESS = {
  street: "Norra Sockerbruksgatan 1",
  postalCode: "262 31", // TODO Lisa: bekräfta postnummer
  city: "Ängelholm",
  country: "SE",
  // TODO Lisa: koordinater för korrekt karta (slå upp på maps.google.com)
  lat: 56.2428,
  lng: 12.8624,
};

// Öppettider — 24h-format. Sätt "closed" för stängda dagar.
// TODO Lisa: justera till dina riktiga tider.
export const OPENING_HOURS: ReadonlyArray<{
  day: string;
  short: string;
  schemaDay: string;
  hours: string | "closed";
}> = [
  { day: "Måndag", short: "Mån", schemaDay: "Monday", hours: "10:00–18:00" },
  { day: "Tisdag", short: "Tis", schemaDay: "Tuesday", hours: "10:00–18:00" },
  { day: "Onsdag", short: "Ons", schemaDay: "Wednesday", hours: "10:00–18:00" },
  { day: "Torsdag", short: "Tor", schemaDay: "Thursday", hours: "10:00–19:00" },
  { day: "Fredag", short: "Fre", schemaDay: "Friday", hours: "10:00–18:00" },
  { day: "Lördag", short: "Lör", schemaDay: "Saturday", hours: "10:00–15:00" },
  { day: "Söndag", short: "Sön", schemaDay: "Sunday", hours: "closed" },
];

// Hjälpare för bokningslänkar
const SMS_TEMPLATE =
  "Hej Lisa! Jag vill gärna boka tid hos NailsBy.Lii. Önskar behandling: ";

export const dmHref = () => `https://ig.me/m/${SOCIAL.instagram}`;
export const smsHref = (body: string = SMS_TEMPLATE) =>
  `sms:${CONTACT.phone}?&body=${encodeURIComponent(body)}`;
export const telHref = () => `tel:${CONTACT.phone}`;
export const instagramHref = () => `https://instagram.com/${SOCIAL.instagram}`;
export const tiktokHref = () =>
  SOCIAL.tiktok ? `https://tiktok.com/@${SOCIAL.tiktok}` : null;
export const mapsHref = () =>
  `https://maps.google.com/?q=${encodeURIComponent(
    `${ADDRESS.street}, ${ADDRESS.postalCode} ${ADDRESS.city}`,
  )}`;
