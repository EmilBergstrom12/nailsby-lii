// All redigerbara värden för NailsBy.Lii samlade på ett ställe.
// Lisa byter ut TODO-värdena innan deploy.

export const SITE = {
  name: "NailsBy.Lii",
  tagline: "Unika naglar med perfektion i varje detalj",
  description:
    "Nagelsalong i Ängelholm — NailsBy.Lii drivs av Lisa Tran, certifierad nagelterapeut. Gelénaglar, förlängning, nail art, ombré, french och gellack. Boka enkelt via DM eller SMS.",
  url: "https://nailsbylii.se",
  locale: "sv-SE",
  ownerName: "Lisa Tran",
  ownerTitle: "Certifierad nagelterapeut",
  city: "Ängelholm",
  priceRange: "$$",
};

// Orter där kunder kommer ifrån — används i BeautySalon-schemats
// `areaServed` för lokal SEO. Lägg gärna till fler orter Lisa
// betjänar.
export const AREAS_SERVED: ReadonlyArray<string> = [
  "Ängelholm",
  "Munka-Ljungby",
  "Vejbystrand",
  "Strövelstorp",
  "Hjärnarp",
  "Ödåkra",
  "Höganäs",
  "Båstad",
  "Helsingborg",
];

// Söktermer som ska kunna ranka högt. Främst för meta keywords och
// internt minne av vad copy ska täcka.
export const SEARCH_KEYWORDS: ReadonlyArray<string> = [
  "nagelsalong Ängelholm",
  "naglar Ängelholm",
  "göra naglar Ängelholm",
  "nagelterapeut Ängelholm",
  "nagelteknolog Ängelholm",
  "boka naglar Ängelholm",
  "gelénaglar Ängelholm",
  "nagelförlängning Ängelholm",
  "nail art Ängelholm",
  "nageldesign Ängelholm",
  "gellack Ängelholm",
  "ombre naglar Ängelholm",
  "french naglar Ängelholm",
  "manikyr Ängelholm",
  "Lisa Tran nagelterapeut",
  "NailsBy.Lii",
  "Nails By Lii",
  "nagelsalong Munka-Ljungby",
  "nagelsalong Vejbystrand",
  "nagelsalong Båstad",
  "nagelsalong nordvästra Skåne",
];

export const CONTACT = {
  phone: "+46736383004",
  phoneDisplay: "073-638 30 04",
  email: null as string | null,
};

export const SOCIAL = {
  instagram: "nailsby.lii",
  tiktok: null as string | null,
};

export const ADDRESS = {
  street: "Norra Sockerbruksgatan 1",
  postalCode: "262 63",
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
