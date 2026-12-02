'use strict';

/**
 * Where each Moil product lives on the marketing site.
 *
 * ── THE DEFECT ──────────────────────────────────────────────────────
 * QA 2026-09-11: the product menu sent people to the wrong place. Two
 * of the three entries were wrong and both were wrong silently — a link
 * that scrolls somewhere plausible does not look broken, it looks like
 * the product is thin.
 *
 *   Business Plan  -> /business          the page you are already on
 *   Moil360        -> /business#pricing  the PRICING table, not the
 *                                        product
 *
 * So somebody who clicked "Moil360" to find out what Moil360 is landed
 * on a price list for something they had not been shown yet.
 *
 * ── ONE VOCABULARY, BECAUSE THERE WERE TWO COPIES ───────────────────
 * The same three entries were written out twice — the desktop dropdown
 * in `components/BusinessNav.tsx` and the mobile menu in
 * `BusinessPageContent.tsx` — which is why the same wrong href had to be
 * fixed in two places and why the next edit would have fixed only one.
 * Both read this now.
 *
 * ── AN ANCHOR IS A CLAIM ABOUT THE PAGE ─────────────────────────────
 * `#product-moil360` is only better than `#pricing` if the id exists.
 * `evals/productNavTargets.test.js` resolves every in-page href against
 * the ids actually rendered, so a link pointing at nothing fails there
 * rather than on a visitor's screen — which is the shape of this whole
 * defect and the only part of it a person could not see.
 *
 * Pure data. No I/O, no React.
 */

/**
 * The anchor ids this file promises the /business page renders.
 * Named as PRODUCTS rather than as sections: `#pricing` and
 * `#capabilities` describe where a thing happens to sit today, and a
 * product link should survive the page being rearranged.
 */
const PRODUCT_ANCHORS = {
	crm: 'crm',
	money: 'money',
	businessPlan: 'product-business-plan',
	moil360: 'product-moil360',
};

/**
 * The product pages (2026-12-02). Each tool Moil sells has its own page, in
 * English and Spanish, and the top bar, the mobile menu, both footers and the
 * sitemap all read this list, so a page cannot be linked from one place and
 * missing from another.
 *
 * They live at /products/*, NOT under /business: app/(en)/business/layout.tsx
 * emits /business's own FAQPage, Article, HowTo and WebPage schema for every
 * route beneath it, so a tool page there would advertise content it does not
 * show. The Spanish twins are drafts (noindex) until a native speaker reviews
 * them: src/common/es/esTwinPages.ts.
 */
const TOOL_PAGES = [
	{
		id: 'crm',
		en: '/products/crm',
		es: '/es/productos/crm',
		label: { en: 'CRM', es: 'CRM' },
		blurb: { en: 'Customers, deals, follow-ups and bookings', es: 'Clientes, oportunidades, seguimientos y citas' },
	},
	{
		id: 'money',
		en: '/products/money',
		es: '/es/productos/dinero',
		label: { en: 'Money', es: 'Dinero' },
		blurb: { en: 'Quotes, invoices, bills and who owes you', es: 'Cotizaciones, facturas, gastos y qui\u00e9n te debe' },
	},
	{
		id: 'businessPlan',
		en: '/products/business-plan',
		es: '/es/productos/plan-de-negocio',
		label: { en: 'Business plan', es: 'Plan de negocio' },
		blurb: { en: 'Market research and a plan for your lender', es: 'Investigaci\u00f3n de mercado y un plan para tu banco' },
	},
	{
		id: 'moil360',
		en: '/products/moil-360',
		es: '/es/productos/moil-360',
		label: { en: 'Moil 360', es: 'Moil 360' },
		blurb: { en: 'A week of posts in your voice', es: 'Una semana de publicaciones con tu voz' },
	},
];

/**
 * @param {string} id
 * @param {'en' | 'es'} [lang]
 * @returns {string}
 */
function toolHref(id, lang = 'en') {
	const found = TOOL_PAGES.find((p) => p.id === id);
	if (!found) return lang === 'es' ? '/es/business' : '/business';
	return lang === 'es' ? found.es : found.en;
}

/**
 * The product menu, in the order it is shown.
 *
 * `label` is the visible text; the nav dropdown carries its own copy and
 * imagery and reads only `id` and `href`, so the two cannot disagree
 * about WHERE a product is while still differing about how it is
 * described. The four tools go to their own pages now; the /business
 * sections keep their ids (PRODUCT_ANCHORS) and link onward to them.
 */
const PRODUCT_LINKS = [
	...TOOL_PAGES.map((p) => ({ id: p.id, label: p.label.en, href: p.en })),
	{
		// A different page, not an anchor — and that is why it was the one
		// entry that was already right.
		id: 'hiring',
		label: 'Hiring',
		href: '/candidate',
	},
];

/**
 * @param {string} id
 * @returns {string}
 */
function productHref(id) {
	const found = PRODUCT_LINKS.find((p) => p.id === id);
	return found ? found.href : '/business';
}

module.exports = { PRODUCT_ANCHORS, PRODUCT_LINKS, TOOL_PAGES, productHref, toolHref };
