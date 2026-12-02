import { ToolPage } from '../ToolPage';
import { ToolJsonLd, toolMetadata } from '../toolSeo';
import { TOOL_PAGES_EN } from '../toolPagesEn';

export const metadata = toolMetadata('money', 'en');

export default function MoneyProductPage() {
  return (
    <>
      <ToolJsonLd tool="money" lang="en" />
      <ToolPage tool="money" copy={TOOL_PAGES_EN.pages.money} ui={TOOL_PAGES_EN.ui} />
    </>
  );
}
