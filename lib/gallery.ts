// Gallerislots. Varje slot kan antingen visa en riktig bild (sätt `src`)
// eller en chrome/nude-gradient som placeholder (utelämna `src`).
// TODO Lisa: ladda upp bilder till /public/images/gallery/ och pekar ut
// dem här. Ta bort `gradient` när `src` är satt.

export type GalleryItem = {
  id: string;
  alt: string;
  aspect: "portrait" | "square" | "landscape" | "tall";
  src?: string;
  /** CSS gradient som används när src saknas. */
  gradient?: string;
  /** Etikett som visas centrerat över placeholdern. */
  label?: string;
};

export const GALLERY: GalleryItem[] = [
  {
    id: "1",
    alt: "Chrome french naglar",
    aspect: "portrait",
    gradient:
      "conic-gradient(from 200deg at 30% 30%, #efeff3, #c8c8cf, #ffffff, #9a9aa3, #efeff3)",
    label: "Chrome French",
  },
  {
    id: "2",
    alt: "Soft nude ombre naglar",
    aspect: "square",
    gradient: "linear-gradient(135deg, #f6dcde 0%, #f3e7dc 50%, #e0c9b5 100%)",
    label: "Nude Ombre",
  },
  {
    id: "3",
    alt: "Glansiga rosa naglar",
    aspect: "tall",
    gradient: "linear-gradient(160deg, #e8b4b8 0%, #c98a8e 100%)",
    label: "Glossy Rose",
  },
  {
    id: "4",
    alt: "Klassisk french med twist",
    aspect: "landscape",
    gradient: "linear-gradient(180deg, #ffffff 0%, #f3e7dc 100%)",
    label: "Modern French",
  },
  {
    id: "5",
    alt: "Förlängning med chrome-tipp",
    aspect: "portrait",
    gradient:
      "linear-gradient(135deg, #c8c8cf 0%, #efeff3 35%, #f6dcde 75%, #e8b4b8 100%)",
    label: "Chrome Tip",
  },
  {
    id: "6",
    alt: "Pearl shimmer naglar",
    aspect: "square",
    gradient:
      "conic-gradient(from 45deg at 50% 50%, #faf2ea, #f6dcde, #efeff3, #ead4c2, #faf2ea)",
    label: "Pearl Shimmer",
  },
  {
    id: "7",
    alt: "Glitter accent",
    aspect: "tall",
    gradient:
      "radial-gradient(circle at 30% 20%, #f3e7dc, #b89b86 60%, #5b4c52 100%)",
    label: "Mocha Glow",
  },
  {
    id: "8",
    alt: "Soft nude med stenar",
    aspect: "landscape",
    gradient: "linear-gradient(120deg, #e0c9b5 0%, #cdb29c 100%)",
    label: "Crystals",
  },
  {
    id: "9",
    alt: "Vita brudnaglar",
    aspect: "portrait",
    gradient: "linear-gradient(180deg, #ffffff 0%, #efeff3 100%)",
    label: "Bridal",
  },
  {
    id: "10",
    alt: "Ombre i rosé",
    aspect: "square",
    gradient: "linear-gradient(135deg, #e8b4b8 0%, #faf2ea 100%)",
    label: "Rosé Ombre",
  },
  {
    id: "11",
    alt: "Chrome silver mirror",
    aspect: "tall",
    gradient:
      "linear-gradient(135deg, #ffffff 0%, #c8c8cf 40%, #6e6e78 70%, #ffffff 100%)",
    label: "Silver Mirror",
  },
  {
    id: "12",
    alt: "Hand-painted detalj",
    aspect: "landscape",
    gradient: "linear-gradient(180deg, #faf2ea 0%, #e8b4b8 100%)",
    label: "Hand-Painted",
  },
];
