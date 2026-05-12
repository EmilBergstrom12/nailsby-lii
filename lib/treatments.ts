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
    slug: "forlangning",
    name: "Förlängning / Nytt set",
    description:
      "Skräddarsytt nytt set med förlängning — välj längd, form och böjning som passar dina händer.",
    priceFrom: 600,
    durationMin: 75,
    featured: true,
  },
  {
    slug: "gelenaglar",
    name: "Gelénaglar / Påfyllning",
    description:
      "Påfyllning av befintliga gelénaglar — perfekt finish som håller veckor framåt.",
    priceFrom: 550,
    durationMin: 60,
    featured: true,
  },
  {
    slug: "ombre-french",
    name: "Ombre & French",
    description:
      "Mjuk ombre eller klassisk french med modern twist — diskret, tidlös och alltid lyxig.",
    priceFrom: 650,
    durationMin: 75,
  },
  {
    slug: "nail-art",
    name: "Nail art / Design",
    description:
      "Unika designer med chrome, stenar, foliedetaljer eller handmålad konst — helt skräddarsytt.",
    priceFrom: 700,
    durationMin: 90,
    featured: true,
  },
  {
    slug: "gellack",
    name: "Gellack",
    description:
      "Vårdande gellack på dina naturliga naglar — slitstark färg med hög glans.",
    priceFrom: 450,
    durationMin: 45,
  },
];
