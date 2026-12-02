'use client';

import { SpanishI18nProvider } from '../../../src/common/components/SpanishI18nProvider';
import { ProductShell } from '../../(en)/products/ProductShell';
import '../../(en)/business/business.css';
import '../../(en)/business/venture.css';
import '../../(en)/products/products.css';

/** /es/productos/*: the Spanish product pages, same shell as /products, forced to Spanish. */
export default function ProductosLayout({ children }: { children: React.ReactNode }) {
  return (
    <SpanishI18nProvider>
      <ProductShell>{children}</ProductShell>
    </SpanishI18nProvider>
  );
}
