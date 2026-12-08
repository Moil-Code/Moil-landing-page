import { ToolPage } from '../../../(en)/products/ToolPage';
import { ToolJsonLd, toolMetadata } from '../../../(en)/products/toolSeo';
import { TOOL_PAGES_ES } from '../toolPagesEs';

// Borrador: noindex hasta que `reviewed` sea true en src/common/es/esTwinPages.ts.
export const metadata = toolMetadata('crm', 'es');

export default function CrmProductoPage() {
  return (
    <>
      <ToolJsonLd tool="crm" lang="es" />
      <ToolPage tool="crm" copy={TOOL_PAGES_ES.pages.crm} ui={TOOL_PAGES_ES.ui} />
    </>
  );
}
