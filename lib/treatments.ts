// TODO Lisa: justera priser och tider efter din egen prislista.

export type Treatment = {
  slug: string;
  name: string;
  description: string;
  priceFrom: number;
  durationMin: number;
  featured?: boolean;
};

export const TREATMENTS: Treatment[] = [
  {
    slug: "gelenaglar",
    name: "Gelénaglar",
    description:
      "Hållbara, eleganta gelénaglar formade och polerade för en perfekt finish som håller veckor.",
    priceFrom: 550,
    durationMin: 90,
    featured: true,
  },
  {
    slug: "forlangning",
    name: "Förlängning",
    description:
      "Skräddarsydd förlängning med tips eller form — välj längd och böjning som passar dina händer.",
    priceFrom: 700,
    durationMin: 120,
    featured: true,
  },
  {
    slug: "ombre-french",
    name: "Ombre & French",
    description:
      "Mjuk ombre eller klassisk french med modern twist — diskret, tidlös och alltid lyxig.",
    priceFrom: 650,
    durationMin: 105,
  },
  {
    slug: "nail-art",
    name: "Nail Art",
    description:
      "Unika designer med chrome, stenar, foliedetaljer eller handmålad konst — helt skräddarsytt.",
    priceFrom: 750,
    durationMin: 120,
    featured: true,
  },
  {
    slug: "aterbesok",
    name: "Återbesök",
    description:
      "Fyllning och fräsch finish på dina befintliga naglar inom fyra veckor.",
    priceFrom: 450,
    durationMin: 75,
  },
  {
    slug: "manikyr",
    name: "Manikyr",
    description:
      "Vårdande manikyr med formning, nagelband, massage och färg eller polish.",
    priceFrom: 400,
    durationMin: 60,
  },
];
