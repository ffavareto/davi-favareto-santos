import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { Lora, Manrope } from "next/font/google";
import "./globals.css";

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-title",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const BASE_URL = "https://galinheirododavi.com.br";
const IMAGEM_PRINCIPAL = `${BASE_URL}/images/galinheiro-social.jpg`;

const description =
  "Produção familiar de ovos recolhidos diariamente. Peça pente com 30 ovos, assinatura ou atacado com entrega combinada em Jundiaí e Louveira.";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Galinheiro do Davi | Ovos em Jundiaí e Louveira",
    template: "%s | Galinheiro do Davi",
  },
  description,
  authors: [{ name: "Galinheiro do Davi" }],
  creator: "Galinheiro do Davi",
  category: "Alimentos",
  openGraph: {
    title: "Galinheiro do Davi | Produção familiar perto de você",
    description,
    type: "website",
    locale: "pt_BR",
    url: BASE_URL,
    siteName: "Galinheiro do Davi",
    images: [
      {
        url: IMAGEM_PRINCIPAL,
        width: 1200,
        height: 630,
        alt: "Galinhas na produção familiar do Galinheiro do Davi",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Galinheiro do Davi | Produção familiar perto de você",
    description,
    images: [IMAGEM_PRINCIPAL],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: BASE_URL,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5efe5",
  colorScheme: "light",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${BASE_URL}/#organization`,
  name: "Galinheiro do Davi",
  description,
  url: BASE_URL,
  telephone: "+55-11-95650-6867",
  image: IMAGEM_PRINCIPAL,
  areaServed: [
    { "@type": "City", name: "Jundiaí" },
    { "@type": "City", name: "Louveira" },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+55-11-95650-6867",
    contactType: "sales",
    availableLanguage: "Portuguese",
  },
  makesOffer: [
    {
      "@type": "Offer",
      price: 18,
      priceCurrency: "BRL",
      itemOffered: {
        "@type": "Product",
        name: "Pente com 30 ovos",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Product",
        name: "Assinatura semanal ou quinzenal de ovos",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Product",
        name: "Fornecimento de ovos para comércios",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${lora.variable} ${manrope.variable}`}>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />

        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
