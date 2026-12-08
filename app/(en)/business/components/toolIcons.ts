import type { LucideIcon } from 'lucide-react';
import { FileText, Sparkles, TrendingUp, Users } from 'lucide-react';
import type { ToolId } from '../productLinks';

/** One icon per product page, matching the app's sidebar (CRM, Money, Business plan, Moil 360). */
export const TOOL_ICONS: Record<ToolId, LucideIcon> = {
  crm: Users,
  money: TrendingUp,
  businessPlan: FileText,
  moil360: Sparkles,
};

/**
 * Each product as a small picture: the top of its hero mock (CrmMock,
 * MoneyMock, PlanMock, Moil360Mock) on its product page, captured at 2x in light
 * and dark, in English and in Spanish, and saved as 720px WebP in
 * public/navigation (2026-12-02): product-<slug>[-es]-<theme>.webp. Used by the
 * Products menu and the "works with the rest" cards. Re-capture all sixteen
 * when a hero mock changes (DESIGN.md, "Product pictures").
 */
const THUMB_SLUG: Record<ToolId, string> = { crm: 'crm', money: 'money', businessPlan: 'business-plan', moil360: 'moil-360' };
export const toolThumb = (id: ToolId, theme: 'light' | 'dark', lang: 'en' | 'es' = 'en') =>
  `/navigation/product-${THUMB_SLUG[id]}${lang === 'es' ? '-es' : ''}-${theme}.webp`;
