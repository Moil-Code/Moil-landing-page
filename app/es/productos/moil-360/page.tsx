import { ToolPage } from '../../../(en)/products/ToolPage';
import { ToolJsonLd, toolMetadata } from '../../../(en)/products/toolSeo';
import { TOOL_PAGES_ES } from '../toolPagesEs';

// Borrador: noindex hasta que `reviewed` sea true en src/common/es/esTwinPages.ts.
export const metadata = toolMetadata('moil360', 'es');

export default function Moil360ProductoPage() {
  return (
    <>
      <ToolJsonLd tool="moil360" lang="es" />
      <ToolPage tool="moil360" copy={TOOL_PAGES_ES.pages.moil360} ui={TOOL_PAGES_ES.ui} />
    </>
  );
}
