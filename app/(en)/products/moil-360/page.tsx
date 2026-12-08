import { ToolPage } from '../ToolPage';
import { ToolJsonLd, toolMetadata } from '../toolSeo';
import { TOOL_PAGES_EN } from '../toolPagesEn';

export const metadata = toolMetadata('moil360', 'en');

export default function Moil360ProductPage() {
  return (
    <>
      <ToolJsonLd tool="moil360" lang="en" />
      <ToolPage tool="moil360" copy={TOOL_PAGES_EN.pages.moil360} ui={TOOL_PAGES_EN.ui} />
    </>
  );
}
