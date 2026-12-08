import { ToolPage } from '../ToolPage';
import { ToolJsonLd, toolMetadata } from '../toolSeo';
import { TOOL_PAGES_EN } from '../toolPagesEn';

export const metadata = toolMetadata('businessPlan', 'en');

export default function BusinessPlanProductPage() {
  return (
    <>
      <ToolJsonLd tool="businessPlan" lang="en" />
      <ToolPage tool="businessPlan" copy={TOOL_PAGES_EN.pages.businessPlan} ui={TOOL_PAGES_EN.ui} />
    </>
  );
}
