// Vanliga frågor — visas både på sajten och som FAQPage-schema för
// Googles rich snippets. Håll svaren konkreta och kompletta (Googles
// FAQ-snippets klipper inte mitt i en mening).

export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQ: FaqItem[] = [
  {
    question: "Var ligger nagelsalongen NailsBy.Lii?",
    answer:
      "Salongen ligger på Norra Sockerbruksgatan 1 i centrala Ängelholm — kort gångavstånd från Ängelholms station och med gratisparkering inom kvarteret. Hit kommer kunder från hela nordvästra Skåne, bland annat Munka-Ljungby, Vejbystrand, Båstad och Höganäs.",
  },
  {
    question: "Hur bokar jag tid?",
    answer:
      "Smidigast bokar du via DM på Instagram (@nailsby.lii) eller SMS till 073-638 30 04. Jag svarar oftast samma dag och hjälper dig hitta en tid som passar.",
  },
  {
    question: "Vad kostar gelénaglar i Ängelholm?",
    answer:
      "Påfyllning av gelénaglar börjar på 550 kr (ca 1 timme). Nytt set med förlängning börjar på 600 kr (ca 1 timme 15 minuter). Slutpriset beror på längd, form och eventuell design — vi går igenom det vid bokning.",
  },
  {
    question: "Hur länge håller gelénaglar?",
    answer:
      "Med en korrekt påfyllning håller gelénaglar normalt i 3–4 veckor innan de behöver en fräsch finish. För bästa resultat och hållbarhet rekommenderar jag påfyllning ungefär var fjärde vecka.",
  },
  {
    question: "Vad är skillnaden mellan gellack och gelénaglar?",
    answer:
      "Gellack lägger jag på dina naturliga naglar — det fungerar som en slitstark, högblank färg som håller i veckor. Gelénaglar byggs däremot upp i ett gel-material som är starkare, formbart och perfekt om du vill ha längre eller mer detaljerade naglar.",
  },
  {
    question: "Tar ni emot drop-in?",
    answer:
      "För att hinna ge dig den tid och uppmärksamhet din design förtjänar tar jag bara emot förbokade tider. Skicka en DM eller ett SMS så hittar vi en lucka åt dig.",
  },
];
