import type { Metadata } from 'next';
import { baseURL1 } from '../../../src/common/constants/baseUrl';
import { esTwinAlternates, esTwinRobots } from '../../../src/common/es/esTwinPages';
import { jsonLd } from '../../../src/common/seo/jsonLd';
import { faqJsonLd } from '../../../src/common/utils/faqJsonLd';
import { TOOL_PAGES } from '../business/productLinks';
import { TOOL_PAGES_ES } from '../../es/productos/toolPagesEs';
import { TOOL_PAGES_EN } from './toolPagesEn';
import type { ToolId } from './toolPageTypes';

/**
 * Metadata and structured data for one product page, server-side.
 *
 * - English pages are indexable; their hreflang to the Spanish twin turns on
 *   only when that twin is `reviewed` (esTwinAlternates), and the Spanish page
 *   is noindex until then (esTwinRobots). One flag drives all three.
 * - The FAQPage is built from the same `faq.items` the page renders.
 * - No Offer or SoftwareApplication: those need a price, and which plan
 *   includes CRM and Money is still undecided (D1).
 */
const OG_IMAGE = '/og-business.jpg';

function pageOf(tool: ToolId, lang: 'en' | 'es') {
  const table = lang === 'en' ? TOOL_PAGES_EN : TOOL_PAGES_ES;
  const reg = TOOL_PAGES.find((p) => p.id === tool);
  if (!reg) throw new Error(`toolSeo: ${tool} is not in TOOL_PAGES`);
  const path = lang === 'en' ? reg.en : reg.es;
  return { reg, path, url: `${baseURL1}${path}`, copy: table.pages[tool], ui: table.ui };
}

export function toolMetadata(tool: ToolId, lang: 'en' | 'es'): Metadata {
  const { reg, url, copy, ui } = pageOf(tool, lang);
  const languages = esTwinAlternates(baseURL1, reg.en);
  return {
    title: { absolute: copy.meta.title },
    description: copy.meta.description,
    ...(lang === 'es' ? { robots: esTwinRobots(reg.es) } : {}),
    alternates: { canonical: url, ...(languages ?? {}) },
    openGraph: {
      title: copy.meta.title,
      description: copy.meta.description,
      url,
      siteName: 'Moil',
      type: 'website',
      locale: ui.ogLocale,
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: copy.meta.ogAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: copy.meta.title,
      description: copy.meta.description,
      images: [OG_IMAGE],
    },
  };
}

export function ToolJsonLd({ tool, lang }: { tool: ToolId; lang: 'en' | 'es' }) {
  const { reg, url, copy, ui } = pageOf(tool, lang);
  const name = `${copy.hero.headline} ${copy.hero.highlight}`;
  const blocks = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name,
      description: copy.meta.description,
      url,
      inLanguage: lang,
      about: { '@type': 'Thing', name: `Moil ${reg.label[lang]}` },
      isPartOf: { '@type': 'WebSite', name: 'Moil', url: baseURL1 },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: ui.home, item: `${baseURL1}${ui.homeHref}` },
        { '@type': 'ListItem', position: 2, name: reg.label[lang], item: url },
      ],
    },
    faqJsonLd(copy.faq.items),
  ];
  return (
    <>
      {blocks.map((block) => (
        <script key={block['@type'] as string} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(block) }} />
      ))}
    </>
  );
}
