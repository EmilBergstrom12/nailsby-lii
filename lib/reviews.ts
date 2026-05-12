// TODO Lisa: byt mot riktiga citat (med kundens samtycke). Behåll 4–6 stycken.

export type Review = {
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  quote: string;
  treatment?: string;
};

export const REVIEWS: Review[] = [
  {
    name: "Amanda",
    rating: 5,
    quote:
      "Bästa naglarna jag någonsin haft. Lisa är så noggrann och designen blev exakt som jag drömt om.",
    treatment: "Nail Art",
  },
  {
    name: "Sofia",
    rating: 5,
    quote:
      "Lugnt och lyxigt — känns mer som en spa-stund än ett vanligt salongsbesök. Kommer tillbaka varje månad.",
    treatment: "Gelénaglar",
  },
  {
    name: "Elin",
    rating: 5,
    quote:
      "Otroligt snyggt resultat och naglarna håller och håller. Får så många komplimanger!",
    treatment: "Förlängning",
  },
  {
    name: "Mia",
    rating: 5,
    quote:
      "Lisa lyssnar och föreslår alltid något ännu finare än det jag tänkt. Värd varenda krona.",
    treatment: "Ombre & French",
  },
];
