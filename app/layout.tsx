import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { SEARCH_KEYWORDS, SITE } from "@/lib/config";
import { faqJsonLd, localBusinessJsonLd } from "@/lib/jsonld";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const seoTitle = `${SITE.name} — Nagelsalong & nagelterapeut i ${SITE.city}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: seoTitle,
    template: `%s · ${SITE.name} — Nagelsalong i ${SITE.city}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.ownerName }],
  creator: SITE.ownerName,
  publisher: SITE.name,
  keywords: [...SEARCH_KEYWORDS],
  category: "beauty",
  openGraph: {
    type: "website",
    locale: "sv_SE",
    url: SITE.url,
    title: seoTitle,
    description: SITE.description,
    siteName: SITE.name,
  },
  twitter: {
    card: "summary_large_image",
    title: seoTitle,
    description: SITE.description,
  },
  alternates: {
    canonical: SITE.url,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF7F2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="sv"
      className={`${display.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqJsonLd()),
          }}
        />
      </body>
    </html>
  );
}
