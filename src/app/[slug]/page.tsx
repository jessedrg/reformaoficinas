import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllSlugs, getPageBySlug, getAllPages } from "@/data/seo-pages";
import SeoPageClient from "./SeoPageClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getPageBySlug(slug);
  if (!page) return {};

  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: {
      canonical: `https://reformadeoficinas.com/${page.slug}`,
    },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: `https://reformadeoficinas.com/${page.slug}`,
      siteName: "FORMA Studio",
      locale: "es_ES",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: page.metaTitle,
      description: page.metaDescription,
    },
  };
}

export default async function SeoPage({ params }: Props) {
  const { slug } = await params;
  const page = getPageBySlug(slug);
  if (!page) notFound();

  const allPages = getAllPages();
  const related = page.relatedSlugs
    .map((s) => allPages.find((p) => p.slug === s))
    .filter(Boolean) as typeof allPages;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: page.metaTitle,
    description: page.metaDescription,
    url: `https://reformadeoficinas.com/${page.slug}`,
    isPartOf: { "@id": "https://reformadeoficinas.com/#website" },
    about: { "@id": "https://reformadeoficinas.com/#organization" },
    inLanguage: "es-ES",
    mainEntity: {
      "@type": "Service",
      name: page.title,
      provider: { "@id": "https://reformadeoficinas.com/#organization" },
      ...(page.city && {
        areaServed: { "@type": "City", name: page.city },
      }),
      description: page.metaDescription,
    },
    ...(page.faqs.length > 0 && {
      mainEntityOfPage: {
        "@type": "FAQPage",
        mainEntity: page.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SeoPageClient page={page} related={related} />
    </>
  );
}
