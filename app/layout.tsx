import { Metadata } from 'next';
import { Rye, Nunito } from 'next/font/google';
import './globals.css';

const rye = Rye({
  subsets: ['latin'],
  weight: '400',
  variable: '--fonte-rye',
  display: 'swap',
});

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--fonte-nunito',
  display: 'swap',
});

const BASE_URL = 'https://galinheirododavi.com.br';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Galinheiro do Davi | Ovos Caipiras Frescos em Jundiaí',
    template: '%s | Galinheiro do Davi',
  },
  description:
    'Compre ovos caipiras frescos direto do produtor em Jundiaí. Criação livre de gaiola, sem hormônios, colhidos semanalmente e entregues na sua porta. Peça pelo WhatsApp.',
  keywords: [
    'ovos caipiras',
    'ovos frescos Jundiaí',
    'ovos caipiras Jundiaí',
    'ovos livres de gaiola',
    'ovos naturais',
    'comprar ovos Jundiaí',
    'ovos direto do produtor',
    'galinheiro do Davi',
    'ovos sem hormônios',
    'ovos caipiras SP',
  ],
  authors: [{ name: 'Galinheiro do Davi' }],
  creator: 'Galinheiro do Davi',
  openGraph: {
    title: 'Galinheiro do Davi | Ovos Caipiras Frescos em Jundiaí',
    description:
      'Ovos caipiras frescos, criados soltos e sem gaiola. Colhidos toda semana e entregues em Jundiaí e região. Peça agora pelo WhatsApp.',
    type: 'website',
    locale: 'pt_BR',
    url: BASE_URL,
    siteName: 'Galinheiro do Davi',
    images: [
      {
        url: 'https://github.com/ffavareto/images/blob/main/IMG_0165.JPEG?raw=true',
        width: 1200,
        height: 630,
        alt: 'Galinhas caipiras do Galinheiro do Davi em Jundiaí',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Galinheiro do Davi | Ovos Caipiras Frescos em Jundiaí',
    description:
      'Ovos caipiras frescos direto do produtor. Criação livre, sem hormônios. Entrega em Jundiaí e região.',
    images: ['https://github.com/ffavareto/images/blob/main/IMG_0165.JPEG?raw=true'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: BASE_URL,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': BASE_URL,
  name: 'Galinheiro do Davi',
  description:
    'Produtor de ovos caipiras frescos em Jundiaí. Criação livre de gaiola, sem hormônios, com entrega semanal na região.',
  url: BASE_URL,
  telephone: '+55-11-95650-6867',
  image: 'https://github.com/ffavareto/images/blob/main/IMG_0165.JPEG?raw=true',
  priceRange: 'R$',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Jundiaí',
    addressRegion: 'SP',
    addressCountry: 'BR',
  },
  areaServed: {
    '@type': 'AdministrativeArea',
    name: 'Jundiaí e região, SP',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+55-11-95650-6867',
    contactType: 'sales',
    availableLanguage: 'Portuguese',
    contactOption: 'TollFree',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Ovos Caipiras',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Product',
          name: 'Pente de ovos caipiras',
          description: 'Pente com 30 ovos caipiras frescos tamanho extra.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Product',
          name: 'Assinatura de ovos caipiras',
          description: 'Entrega semanal ou quinzenal de ovos caipiras com frete grátis na região.',
        },
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={`${rye.variable} ${nunito.variable}`}>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
