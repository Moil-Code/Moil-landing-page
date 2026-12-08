import { ToolPage } from '../../../(en)/products/ToolPage';
import { ToolJsonLd, toolMetadata } from '../../../(en)/products/toolSeo';
import { TOOL_PAGES_ES } from '../toolPagesEs';

// Borrador: noindex hasta que `reviewed` sea true en src/common/es/esTwinPages.ts.
export const metadata = toolMetadata('money', 'es');

export default function MoneyProductoPage() {
  return (
    <>
      <ToolJsonLd tool="money" lang="es" />
      <ToolPage tool="money" copy={TOOL_PAGES_ES.pages.money} ui={TOOL_PAGES_ES.ui} />
    </>
  );
}
