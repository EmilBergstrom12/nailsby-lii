# NailsBy.Lii

Marknadsföringssida för **NailsBy.Lii** — nagelsalong i Ängelholm driven av Lisa Tran.

Byggd med Next.js 16 (App Router), TypeScript, Tailwind v4 och Framer Motion. Hela sajten är en pragmatisk one-pager utan backend — bokning sker via Instagram DM, SMS eller telefon.

## Kom igång

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # produktionsbygge
npm start            # kör produktionsbygget lokalt
```

## Vad Lisa behöver fylla i innan deploy

Allt redigerbart innehåll ligger samlat i `lib/`. Sök efter kommentaren `TODO Lisa` för att hitta varje punkt.

### 1. `lib/config.ts`
- `CONTACT.phone` — riktigt telefonnummer i E.164-format (`+46…`)
- `CONTACT.phoneDisplay` — samma nummer formaterat med mellanslag
- `CONTACT.email`
- `SOCIAL.instagram` / `SOCIAL.tiktok` — användarnamn utan `@`
- `ADDRESS.postalCode` — bekräfta postnumret
- `ADDRESS.lat` / `ADDRESS.lng` — exakta koordinater (slå upp på maps.google.com)
- `OPENING_HOURS` — justera öppettider eller sätt `"closed"` för stängda dagar
- `SITE.url` — slutgiltig domän

### 2. `lib/treatments.ts`
Behandlingar, priser och tider. Sätt `featured: true` på max tre behandlingar du vill lyfta som "populära".

### 3. `lib/reviews.ts`
Riktiga kundrecensioner. Be om kundens samtycke innan du lägger upp namn.

### 4. `lib/gallery.ts`
Lägg in riktiga bilder i `public/images/gallery/` och peka ut dem i `lib/gallery.ts`:

```ts
{ id: "1", alt: "Beskrivning", aspect: "portrait", src: "/images/gallery/nail-1.jpg" }
```

När `src` är satt visas bilden istället för chrome-gradienten. Ta bort `gradient`-fältet när du har en riktig bild.

### 5. (Valfritt) Riktig karta
Sektionen "Hitta hit" visar en stilren placeholder som länkar till Google Maps. Om du vill ha en interaktiv karta, byt ut innehållet i `components/sections/Contact.tsx` mot en `<iframe>` från [Google Maps Embed](https://developers.google.com/maps/documentation/embed/get-started).

## Filstruktur

```
app/
  layout.tsx          # fonts, metadata, JSON-LD-injektion
  page.tsx            # one-page komposition
  globals.css         # Tailwind v4 + design tokens (@theme) + utilities
  opengraph-image.tsx # auto-genererad OG-bild (1200x630)
  robots.ts
  sitemap.ts
components/
  Nav.tsx, Footer.tsx
  sections/           # Hero, About, Treatments, Gallery, Reviews, Booking, Contact
  ui/                 # ChromeText, ShimmerButton, GlowCard, StarRating, SectionHeading
lib/
  config.ts           # ALLA redigerbara värden (TODO-markerade)
  treatments.ts
  reviews.ts
  gallery.ts
  jsonld.ts           # BeautySalon schema för SEO
public/
  images/             # Lägg riktiga bilder här
```

## Designspråk

- **Palett** — bone/porcelain bakgrund, nude-toner, chrome/silver-detaljer, mjuk rosa accent (definierat i `app/globals.css` under `@theme`)
- **Typografi** — Cormorant Garamond (rubriker, ibland kursiv) + Inter (brödtext)
- **Animationer** — Framer Motion för entry/scroll, ren CSS för hover, subtil shimmer på CTA-knappar
- **Mobile-first** — testad i smala viewports innan desktop-finputs

## Deploy

Enklast på [Vercel](https://vercel.com). Logga in, importera repot, klart. Glöm inte att sätta `SITE.url` till din riktiga domän i `lib/config.ts` så att JSON-LD och sitemap blir rätt.

## SEO-checklista

- [x] Svensk `lang="sv"` på `<html>`
- [x] `metadata` med titel, beskrivning, Open Graph och canonical
- [x] Auto-genererad OG-bild (1200x630)
- [x] BeautySalon JSON-LD med adress, öppettider, behandlingar
- [x] `robots.txt` och `sitemap.xml`
- [ ] Verifiera i [Rich Results Test](https://search.google.com/test/rich-results) efter deploy
- [ ] Anmäl till Google Search Console
- [ ] Lägg upp på Google Business Profile (separat steg utanför sajten)
