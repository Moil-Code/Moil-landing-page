import { ToolPage } from '../../../(en)/products/ToolPage';
import { ToolJsonLd, toolMetadata } from '../../../(en)/products/toolSeo';
import { TOOL_PAGES_ES } from '../toolPagesEs';

// Borrador: noindex hasta que `reviewed` sea true en src/common/es/esTwinPages.ts.
export const metadata = toolMetadata('businessPlan', 'es');

export default function BusinessPlanProductoPage() {
  return (
    <>
      <ToolJsonLd tool="businessPlan" lang="es" />
      <ToolPage tool="businessPlan" copy={TOOL_PAGES_ES.pages.businessPlan} ui={TOOL_PAGES_ES.ui} />
    </>
  );
}
