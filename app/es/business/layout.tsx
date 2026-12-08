import type { Metadata } from 'next';
import '../../(en)/business/business.css';
import '../../(en)/business/venture.css';
import { baseURL1 } from '../../../src/common/constants/baseUrl';
import { es } from '../../../src/common/translations/es';
import { faqJsonLd } from '../../../src/common/utils/faqJsonLd';
import { META_ES, pricingCopy } from '../../../src/common/seo/pricingCopy';
import pageDates from '../../../src/common/seo/pageDates.json';
import { jsonLd } from '~~/src/common/seo/jsonLd';

export const metadata: Metadata = {
  title: {
    absolute: 'El socio que trabaja el negocio contigo | Moil',
  },
  description: META_ES,
  keywords: [
    'calendario de contenidos para redes sociales',
    'contenido para redes sociales negocio pequeno',
    'que publicar en redes sociales para mi negocio',
    'ideas de contenido para negocios pequenos',
    'marketing para pequenos negocios',
    'plan de marketing para mi negocio',
    'programa para redes sociales en espanol',
    'herramientas de IA para pequenos negocios',
    'plan de negocios con IA',
    'investigacion de mercado con IA',
    'software de marketing en espanol',
    'IA para emprendedores latinos',
  ],
  openGraph: {
    title: 'El socio que trabaja el negocio contigo | Moil',
    description: META_ES,
    url: `${baseURL1}/es/business`,
    locale: 'es_US',
    images: [
      {
        url: '/og-business-es.jpg',
        width: 1200,
        height: 630,
        alt: 'Moil — El socio que trabaja el negocio contigo',
      },
    ],
  },
  twitter: {
    title: 'El socio que trabaja el negocio contigo | Moil',
    description: META_ES,
  },
  alternates: {
    canonical: `${baseURL1}/es/business`,
    languages: {
      'en': `${baseURL1}/business`,
      'es': `${baseURL1}/es/business`,
      'x-default': `${baseURL1}/business`,
    },
  },
};

export default function BusinessEsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Article — the Spanish document's own E-E-A-T block. It used to be
          absent (only the English layout carried one), so the Spanish page had
          no dateModified at all. Same date source as the sitemap. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: 'Moil es el socio de IA para dueños de negocio',
            description: pricingCopy.es.meta,
            url: `${baseURL1}/es/business`,
            inLanguage: 'es',
            datePublished: '2025-01-15',
            dateModified: pageDates['/es/business'],
            image: `${baseURL1}/og-business-es.jpg`,
            author: { '@type': 'Organization', name: 'Moil Enterprise Inc.', url: baseURL1 },
            publisher: {
              '@type': 'Organization',
              name: 'Moil Enterprise Inc.',
              url: baseURL1,
              logo: { '@type': 'ImageObject', url: `${baseURL1}/moil-512.png`, width: 512, height: 512 },
            },
          }),
        }}
      />
      {/* hreflang pairing — Speakable + Breadcrumb live on the English layout;
          this Spanish surface needs locale-specific metadata + the alternates above. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Inicio', item: baseURL1 },
              { '@type': 'ListItem', position: 2, name: 'Para Negocios', item: `${baseURL1}/es/business` },
            ],
          }),
        }}
      />
      {/* Spanish FAQPage, generated from the Spanish translation array so the
          structured data matches what a Spanish visitor actually reads. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(faqJsonLd(es.business.faq.items)),
        }}
      />
      {children}
    </>
  );
}
