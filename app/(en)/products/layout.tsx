'use client';

import { EnglishI18nProvider } from '../../../src/common/components/EnglishI18nProvider';
import { ProductShell } from './ProductShell';
import '../business/business.css';
import '../business/venture.css';
import './products.css';

/**
 * /products/*: one page per product, outside /business so they do not inherit its schema.
 * The page copy is server-rendered English, so the chrome is held to English too: a
 * leftover tlang=es must not render Spanish menus and mocks around English text.
 * The language toggle navigates to the /es/productos twin (LOCALE_TWINS).
 */
export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return (
    <EnglishI18nProvider initialLang="en">
      <ProductShell>{children}</ProductShell>
    </EnglishI18nProvider>
  );
}
