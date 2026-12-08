import type { ToolId } from '../business/productLinks';
import type { AgentItemKind, AgentRunCopy } from '../business/components/AgentMock';

export type { ToolId };

/**
 * The words on one product page (/products/* and /es/productos/*).
 *
 * Rules, pinned by evals/toolPages.test.js:
 *   - Every claim was seen working in the live app or is already on the site
 *     (business.crm / money / marketing / planning, the FAQ, the runs rules).
 *   - Nothing names a plan or a price for CRM or Money (decision D1 is open).
 *   - The example asks are NOT here: the page reads the seven-jobs asks
 *     (business.hats.items[].asks), which are the verified list.
 *   - English and Spanish have the same shape, and the FAQPage schema is built
 *     from the same `faq.items` the page shows.
 */
export type ToolPageCopy<M = unknown> = {
  meta: { title: string; description: string; ogAlt: string };
  hero: { tag: string; headline: string; highlight: string; sub: string };
  answer: { title: string; body: string };
  /**
   * The agent section: the Co-founder chat running one request in this product
   * (AgentMock). What the agent can do comes from the app code (see
   * business.agent in en.ts); the ask is the app's own suggested prompt where
   * there is one. Never "autonomous", never "approves every action".
   */
  agent: { tag: string; headline: string; highlight: string; sub: string; itemKind: AgentItemKind; run: AgentRunCopy };
  /** A look inside: more screens of the product, one tab each (ToolTour). Names and figures invented. */
  tour: { tag: string; headline: string; highlight: string; sub: string; views: { tab: string; title: string; desc: string }[]; mock: M };
  features: { tag: string; headline: string; highlight: string; sub: string; items: { title: string; desc: string }[] };
  how: { tag: string; headline: string; highlight: string; steps: { title: string; desc: string }[] };
  rules: { does: string[]; waits: string[]; never: string[] };
  faq: { items: { question: string; answer: string }[] };
  cta: { headline: string; highlight: string; sub: string };
};

/** Words every product page shares, per language. */
export type ToolPageUi = {
  lang: 'en' | 'es';
  ogLocale: string;
  home: string;
  homeHref: string;
  breadcrumb: string;
  products: string;
  primary: string;
  secondary: string;
  trust: string[];
  answerLabel: string;
  askLabel: string;
  askNote: string;
  /** The chat chrome in AgentMock: "Moil's plan", "You", "Ask anything". */
  chat: { head: string; you: string; composer: string };
  tourTabs: string;
  tourNote: string;
  rulesTag: string;
  rulesHeadline: string;
  rulesHighlight: string;
  rulesSub: string;
  doesTitle: string;
  doesBadge: string;
  waitsTitle: string;
  waitsBadge: string;
  neverTitle: string;
  neverBadge: string;
  relatedTag: string;
  relatedHeadline: string;
  relatedHighlight: string;
  relatedSub: string;
  relatedHub: string;
  relatedHubDesc: string;
  faqTag: string;
  faqHeadline: string;
  faqHighlight: string;
  faqMore: string;
  faqContact: string;
  faqContactHref: string;
  ctaSecondary: string;
  ctaSecondaryHref: string;
  stepLabel: string;
};

/* ---------- the tour pictures, one shape per product ---------- */

type Row = { title: string; sub: string; meta?: string };

export type CrmTourMock = {
  leads: {
    label: string; title: string; sub: string; query: string; filters: string[];
    head: { business: string; kind: string; city: string };
    rows: { business: string; kind: string; city: string }[];
    add: string; note: string;
  };
  sequence: {
    label: string; title: string; sub: string; status: string;
    stepsTitle: string; steps: Row[];
    statsTitle: string; stats: { label: string; value: string }[];
    approve: { title: string; note: string; action: string };
  };
  contact: {
    label: string; initials: string; name: string; role: string; email: string;
    activityTitle: string; activity: Row[];
    detailsTitle: string; details: { label: string; value: string }[]; stage: string;
  };
};

export type MoneyTourMock = {
  invoice: {
    label: string; number: string; sub: string; status: string; download: string; send: string;
    from: { label: string; name: string; lines: string[] }; to: { label: string; name: string; lines: string[] };
    head: { item: string; qty: string; rate: string; amount: string };
    lines: { item: string; qty: string; rate: string; amount: string }[];
    totalLabel: string; total: string; due: string;
    approve: { title: string; note: string };
  };
  quotes: {
    label: string; title: string; sub: string; newQuote: string; tabs: string[];
    head: { customer: string; number: string; status: string; amount: string };
    rows: { customer: string; initials: string; number: string; status: string; tone: string; amount: string }[];
  };
  books: {
    label: string; title: string; sub: string; importLabel: string;
    head: { date: string; description: string; category: string; amount: string };
    rows: { date: string; description: string; category: string; amount: string; incoming?: boolean }[];
    approve: { title: string; note: string; action: string };
  };
};

export type PlanTourMock = {
  market: {
    label: string; title: string; sub: string;
    personasTitle: string; personas: Row[];
    trendsTitle: string; trends: Row[];
    competitorsTitle: string;
    head: { name: string; strengths: string; pricing: string; share: string };
    competitors: { name: string; strengths: string; pricing: string; share: string }[];
  };
  financials: {
    label: string; title: string; sub: string;
    chartTitle: string; chartSub: string; bars: { label: string; value: number }[]; ticks: string[];
    startupTitle: string; startup: { label: string; value: string }[]; totalLabel: string; total: string;
    milestonesTitle: string; milestones: { label: string; text: string }[];
  };
};

export type Moil360TourMock = {
  post: {
    label: string; title: string; sub: string; edit: string; approve: string;
    business: string; place: string; headline: string; kicker: string; caption: string; tags: string;
    whyTitle: string; why: { label: string; value: string }[];
  };
  month: {
    label: string; title: string; sub: string; approve: string; weekdays: string[];
    /** Weekday of the 1st, 0 = Monday. */
    offset: number; days: number;
    posts: { day: number; title: string; tone: 'green' | 'orange' | 'blue' }[];
    legend: { label: string; tone: 'green' | 'orange' | 'blue' }[];
  };
  brand: {
    label: string; title: string; sub: string;
    logoTitle: string; initials: string; coloursTitle: string; colours: { hex: string; name: string }[];
    fontsTitle: string; fonts: { name: string; use: string }[];
    voiceTitle: string; voice: string; useTitle: string; use: string[]; avoidTitle: string; avoid: string[];
  };
};

export type ToolTourMocks = { crm: CrmTourMock; money: MoneyTourMock; businessPlan: PlanTourMock; moil360: Moil360TourMock };

export type ToolPagesTable = {
  ui: ToolPageUi;
  pages: { [K in ToolId]: ToolPageCopy<ToolTourMocks[K]> };
};
