// Galleribilder från Lisa. Alla bilder är kvadratiska (~1000×1000).
// För att lägga till fler: dra in filen i public/images/gallery/ och
// lägg till en ny rad här. Ordningen i den här arrayen styr ordningen
// på sajten.

export type GalleryItem = {
  id: string;
  alt: string;
  aspect: "portrait" | "square" | "landscape" | "tall";
  src?: string;
  /** CSS gradient som används när src saknas. */
  gradient?: string;
  /** Etikett som visas centrerat över bilden (chip eller hover). */
  label?: string;
};

export const GALLERY: GalleryItem[] = [
  {
    id: "01",
    src: "/images/gallery/01.png",
    alt: "Mandelformade naglar i mjuk pastell-ombré",
    aspect: "square",
    label: "Pastel Ombré",
  },
  {
    id: "02",
    src: "/images/gallery/02.png",
    alt: "Mandelformade naglar i lavender shimmer",
    aspect: "square",
    label: "Lavender Shimmer",
  },
  {
    id: "03",
    src: "/images/gallery/03.png",
    alt: "Matta mocca-naglar med subtila hjärtdetaljer och en vit accentnagel",
    aspect: "square",
    label: "Mocha Hearts",
  },
  {
    id: "04",
    src: "/images/gallery/04.png",
    alt: "Långa naglar i djupblå glans med glitter på accentnaglar",
    aspect: "square",
    label: "Midnight Glitter",
  },
  {
    id: "05",
    src: "/images/gallery/05.png",
    alt: "Korta mandelformade nude-naglar med naturlig finish",
    aspect: "square",
    label: "Soft Nude",
  },
  {
    id: "06",
    src: "/images/gallery/06.png",
    alt: "Mandelformade naglar med gul french och vita blomdetaljer",
    aspect: "square",
    label: "Sunshine French",
  },
  {
    id: "07",
    src: "/images/gallery/07.png",
    alt: "Stilettformade pärlemornaglar med kristaller",
    aspect: "square",
    label: "Pearl Crystals",
  },
  {
    id: "08",
    src: "/images/gallery/08.png",
    alt: "Stilettformade rosa naglar med små hjärtdetaljer",
    aspect: "square",
    label: "Pink Stiletto",
  },
  {
    id: "09",
    src: "/images/gallery/09.png",
    alt: "Glansiga lila naglar med stenar på accentnaglar",
    aspect: "square",
    label: "Purple Glamour",
  },
  {
    id: "10",
    src: "/images/gallery/10.png",
    alt: "Mandelformade ljusblå naglar med vit accent och glitter",
    aspect: "square",
    label: "Ocean Accent",
  },
  {
    id: "11",
    src: "/images/gallery/11.png",
    alt: "Mandelformade dusty mauve-naglar med kristaller på accentnaglar",
    aspect: "square",
    label: "Mauve Crystals",
  },
  {
    id: "12",
    src: "/images/gallery/12.png",
    alt: "Vita mandelformade naglar med små svarta hjärtmotiv",
    aspect: "square",
    label: "Sweetheart",
  },
];
