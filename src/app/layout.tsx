import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://reformadeoficinas.com"),
  title: {
    default:
      "FORMA Studio — Reforma de Oficinas Corporativas Llave en Mano en España",
    template: "%s | FORMA Studio",
  },
  description:
    "Estudio especializado en reforma integral de oficinas corporativas de 100 a 5.000 m². Diseño, ejecución y garantía post-obra en Madrid, Barcelona, Valencia y toda España. Más de 120.000 m² reformados.",
  keywords: [
    "reforma oficinas Madrid",
    "reforma oficinas Barcelona",
    "reforma oficinas corporativas",
    "reforma integral oficinas",
    "diseño oficinas corporativas",
    "reforma llave en mano oficinas",
    "interiorismo oficinas",
    "proyecto reforma oficina",
    "empresa reforma oficinas España",
    "reforma despacho profesional",
    "oficinas coworking reforma",
    "reforma espacios de trabajo",
  ],
  authors: [{ name: "FORMA Studio", url: "https://reformadeoficinas.com" }],
  creator: "FORMA Studio",
  publisher: "FORMA Studio",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://reformadeoficinas.com",
    siteName: "FORMA Studio",
    title: "FORMA Studio — Reforma de Oficinas Corporativas Llave en Mano",
    description:
      "Estudio especializado en reforma integral de oficinas corporativas. Más de 47 proyectos completados y 120.000 m² reformados en España.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "FORMA Studio — Reforma de oficinas corporativas premium en España",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FORMA Studio — Reforma de Oficinas Corporativas",
    description:
      "Reformas de oficinas llave en mano de 100 a 5.000 m². Diseño, ejecución y garantía.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://reformadeoficinas.com",
    languages: {
      "es-ES": "https://reformadeoficinas.com",
    },
  },
  category: "business",
  verification: {
    google: "GOOGLE_SITE_VERIFICATION_CODE",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://reformadeoficinas.com/#organization",
      name: "FORMA Studio",
      url: "https://reformadeoficinas.com",
      logo: {
        "@type": "ImageObject",
        url: "https://reformadeoficinas.com/logo.png",
        width: 200,
        height: 60,
      },
      description:
        "Estudio especializado en reforma integral de oficinas corporativas llave en mano en España.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Madrid",
        addressRegion: "Madrid",
        addressCountry: "ES",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+34-919-934-658",
        contactType: "sales",
        availableLanguage: ["Spanish", "English"],
      },
      sameAs: [
        "https://www.linkedin.com/company/formastudio",
        "https://www.instagram.com/reformadeoficinas",
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "47",
        bestRating: "5",
      },
      areaServed: [
        { "@type": "City", name: "Madrid" },
        { "@type": "City", name: "Barcelona" },
        { "@type": "City", name: "Valencia" },
        { "@type": "City", name: "Sevilla" },
        { "@type": "City", name: "Bilbao" },
        { "@type": "City", name: "Zaragoza" },
        { "@type": "City", name: "Málaga" },
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://reformadeoficinas.com/#website",
      url: "https://reformadeoficinas.com",
      name: "FORMA Studio",
      publisher: { "@id": "https://reformadeoficinas.com/#organization" },
      inLanguage: "es-ES",
    },
    {
      "@type": "WebPage",
      "@id": "https://reformadeoficinas.com/#webpage",
      url: "https://reformadeoficinas.com",
      name: "FORMA Studio — Reforma de Oficinas Corporativas Llave en Mano",
      isPartOf: { "@id": "https://reformadeoficinas.com/#website" },
      about: { "@id": "https://reformadeoficinas.com/#organization" },
      description:
        "Estudio especializado en reforma integral de oficinas corporativas de 100 a 5.000 m².",
      inLanguage: "es-ES",
    },
    {
      "@type": "Service",
      serviceType: "Reforma de Oficinas Corporativas",
      provider: { "@id": "https://reformadeoficinas.com/#organization" },
      areaServed: { "@type": "Country", name: "España" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Servicios de reforma de oficinas",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Reforma integral llave en mano",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Diseño de espacios de trabajo",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Instalaciones técnicas",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Mobiliario y equipamiento",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Gestión de licencias y permisos",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Mantenimiento post-obra",
            },
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "¿Cuánto tarda una reforma de oficinas?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "El plazo depende del alcance. Una reforma de 200-300 m² se completa en 6-8 semanas. Proyectos de 500 a 1.000 m² requieren 10-14 semanas. Garantizamos plazos por contrato.",
          },
        },
        {
          "@type": "Question",
          name: "¿Podemos seguir trabajando durante la reforma?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sí, planificamos la obra por fases para minimizar la interrupción. Si el proyecto requiere desalojo temporal, coordinamos alternativas y logística.",
          },
        },
        {
          "@type": "Question",
          name: "¿Qué incluye el precio llave en mano?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Todo: diseño, proyecto técnico, permisos, obra civil, instalaciones, acabados, mobiliario y limpieza final. El precio presupuestado es el precio final.",
          },
        },
        {
          "@type": "Question",
          name: "¿Gestionáis los permisos y licencias?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sí, nos encargamos de toda la tramitación: licencias de obra, certificados técnicos y permisos de actividad.",
          },
        },
        {
          "@type": "Question",
          name: "¿Trabajáis en toda España?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Operamos en Madrid, Barcelona, Valencia, Sevilla, Bilbao, Zaragoza y Málaga. Para otras ubicaciones, consúltanos.",
          },
        },
        {
          "@type": "Question",
          name: "¿Qué garantías ofrecéis?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "2 años de garantía post-obra sobre todos los trabajos, incluyendo defectos de ejecución, instalaciones y acabados. Con seguro de responsabilidad civil.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" dir="ltr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#0D0D0D" />
        <meta name="geo.region" content="ES" />
        <meta name="geo.placename" content="Madrid" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased overflow-x-hidden">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
