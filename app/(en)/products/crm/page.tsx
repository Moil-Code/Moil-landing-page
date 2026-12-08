import { ToolPage } from '../ToolPage';
import { ToolJsonLd, toolMetadata } from '../toolSeo';
import { TOOL_PAGES_EN } from '../toolPagesEn';

export const metadata = toolMetadata('crm', 'en');

export default function CrmProductPage() {
  return (
    <>
      <ToolJsonLd tool="crm" lang="en" />
      <ToolPage tool="crm" copy={TOOL_PAGES_EN.pages.crm} ui={TOOL_PAGES_EN.ui} />
    </>
  );
}
