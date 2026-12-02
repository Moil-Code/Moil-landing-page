#!/usr/bin/env node
'use strict';

/**
 * The product pages: /products/{crm,money,business-plan,moil-360} and their
 * Spanish twins under /es/productos.
 *   node --test evals/toolPages.test.js
 *
 * WHY (2026-12-02). The owner asked for a page per product, linked from the
 * top bar and the footer. The risks are the ones this site has fallen into
 * before:
 *   - a page that one menu links to and another forgets (the product menu was
 *     written out twice in 2026-09 and drifted), so every surface reads ONE
 *     list, TOOL_PAGES in app/(en)/business/productLinks.js;
 *   - a page under /business inheriting /business's FAQPage, Article and
 *     HowTo schema, i.e. advertising content it does not show;
 *   - a Spanish draft that gets indexed before a native speaker reads it;
 *   - copy that claims more than the product does, or names a plan for CRM
 *     or Money while decision D1 is open;
 *   - an FAQPage schema that drifts from the questions on the page.
 */

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const ts = require('typescript');
const { routeFile } = require('./lib/routeFile');

const root = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const stripComments = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

/** Evaluate a TS data module (type-only imports are erased by the transpile). */
function loadTs(rel) {
	const out = ts.transpileModule(read(rel), {
		compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
	}).outputText;
	const mod = { exports: {} };
	new Function('module', 'exports', 'require', out)(mod, mod.exports, require);
	return mod.exports;
}

const { TOOL_PAGES, PRODUCT_LINKS, toolHref } = require('../app/(en)/business/productLinks');
const { TOOL_PAGES_EN } = loadTs('app/(en)/products/toolPagesEn.ts');
const { TOOL_PAGES_ES } = loadTs('app/es/productos/toolPagesEs.ts');
const IDS = ['crm', 'money', 'businessPlan', 'moil360'];

/** Every string in a value, depth first. */
const strings = (v) => (typeof v === 'string' ? [v] : Array.isArray(v) ? v.flatMap(strings) : v && typeof v === 'object' ? Object.values(v).flatMap(strings) : []);
/** The shape of a value: keys, array lengths and leaf types, not the words. */
const skeleton = (v) =>
	Array.isArray(v) ? `[${v.map(skeleton).join(',')}]` : v && typeof v === 'object' ? `{${Object.keys(v).map((k) => `${k}:${skeleton(v[k])}`).join(',')}}` : typeof v;

describe('one list of product pages, and every page exists', () => {
	it('TOOL_PAGES names the four products, in order', () => {
		assert.deepEqual(TOOL_PAGES.map((p) => p.id), IDS);
	});
	for (const tool of TOOL_PAGES) {
		it(`${tool.id}: ${tool.en} and ${tool.es} are real pages`, () => {
			assert.ok(routeFile(root, tool.en), `${tool.en} has no page.tsx`);
			assert.ok(routeFile(root, tool.es), `${tool.es} has no page.tsx`);
			assert.match(tool.en, /^\/products\/[a-z0-9-]+$/);
			assert.match(tool.es, /^\/es\/productos\/[a-z0-9-]+$/);
		});
	}
	it('the pages live outside /business, so they do not inherit its schema', () => {
		// app/(en)/business/layout.tsx emits the /business FAQPage, Article,
		// HowTo and WebPage for every route beneath it.
		for (const tool of TOOL_PAGES) {
			assert.ok(!tool.en.startsWith('/business'), `${tool.en} would inherit /business's JSON-LD`);
			assert.ok(!tool.es.startsWith('/es/business'), `${tool.es} would inherit /es/business's JSON-LD`);
		}
		assert.ok(!fs.existsSync(path.join(root, 'app/(en)/business/crm')), 'a product page is back under /business');
	});
	it('toolHref answers in both languages and falls back rather than throwing', () => {
		for (const tool of TOOL_PAGES) {
			assert.equal(toolHref(tool.id, 'en'), tool.en);
			assert.equal(toolHref(tool.id, 'es'), tool.es);
		}
		assert.equal(toolHref('nope', 'es'), '/es/business');
	});
	it('the product menu opens the pages, not the /business anchors', () => {
		for (const tool of TOOL_PAGES) {
			assert.equal(PRODUCT_LINKS.find((p) => p.id === tool.id).href, tool.en);
		}
	});
});

describe('the top bar, the mobile menu and both footers read the list', () => {
	const surfaces = {
		'top bar': 'app/(en)/business/components/BusinessNav.tsx',
		'mobile menu': 'app/(en)/business/components/BusinessMobileMenu.tsx',
		'business footer': 'app/(en)/business/components/BusinessFooter.tsx',
	};
	for (const [name, file] of Object.entries(surfaces)) {
		it(`the ${name} maps TOOL_PAGES to each page in the visitor's language`, () => {
			const code = stripComments(read(file));
			assert.match(code, /TOOL_PAGES\.map\(/, `${name} does not list the product pages`);
			assert.match(code, /toolHref\(tool\.id, lang\)/, `${name} does not localise the product links`);
		});
	}
	it('the site footer lists them too, and hides itself on /products (the pages ship their own footer)', () => {
		const code = stripComments(read('src/common/components/SiteFooter.tsx'));
		assert.match(code, /TOOL_PAGES\.map\(/);
		assert.match(code, /OWN_FOOTER_PREFIXES = \[[^\]]*'\/products'/);
	});
	it('no page re-types a product href', () => {
		for (const file of [...Object.values(surfaces), 'src/common/components/BrandPageChrome.tsx', 'app/(en)/business/BusinessPageContent.tsx']) {
			const code = stripComments(read(file));
			for (const tool of TOOL_PAGES) {
				assert.ok(!code.includes(`'${tool.en}'`) && !code.includes(`'${tool.es}'`), `${file} hand-writes ${tool.en}`);
			}
			assert.doesNotMatch(code, /label: 'Moil360', href: '\/business#pricing'/, `${file} still sends Moil360 to the price list`);
		}
	});
	it('each /business product section links to its page', () => {
		const sections = stripComments(read('app/(en)/business/components/ProductSections.tsx'));
		for (const id of IDS) assert.ok(sections.includes(`toolHref('${id}', lang)`), `the ${id} section has no link to its page`);
	});
});

describe('English and Spanish: twins, drafts, same shape', () => {
	const twins = read('src/common/i18n/localeRoutes.ts');
	const esTwins = read('src/common/es/esTwinPages.ts');
	for (const tool of TOOL_PAGES) {
		it(`${tool.id}: the language toggle pairs ${tool.en} with ${tool.es}`, () => {
			assert.ok(twins.includes(`{ en: '${tool.en}', es: '${tool.es}' }`), 'missing from LOCALE_TWINS');
		});
		it(`${tool.id}: the Spanish page is a registered draft until reviewed`, () => {
			const m = esTwins.match(new RegExp(`\\{ path: '${tool.es}', en: '${tool.en}', reviewed: (true|false) \\}`));
			assert.ok(m, `${tool.es} is not in ES_TWIN_PAGES`);
		});
	}
	it('every page builds its metadata through toolMetadata (noindex and hreflang from the one flag)', () => {
		for (const tool of TOOL_PAGES) {
			const en = read(path.relative(root, routeFile(root, tool.en)));
			const es = read(path.relative(root, routeFile(root, tool.es)));
			assert.match(en, new RegExp(`toolMetadata\\('${tool.id}', 'en'\\)`));
			assert.match(es, new RegExp(`toolMetadata\\('${tool.id}', 'es'\\)`));
			assert.match(en, new RegExp(`<ToolJsonLd tool="${tool.id}" lang="en" />`));
			assert.match(es, new RegExp(`<ToolJsonLd tool="${tool.id}" lang="es" />`));
		}
		const seo = stripComments(read('app/(en)/products/toolSeo.tsx'));
		assert.match(seo, /robots: esTwinRobots\(reg\.es\)/);
		assert.match(seo, /esTwinAlternates\(baseURL1, reg\.en\)/);
	});
	it('the sitemap lists the English pages from the same list', () => {
		const sitemap = stripComments(read('app/sitemap.ts'));
		assert.match(sitemap, /TOOL_PAGES\.map\(\(tool\) => \(\{/);
		assert.match(sitemap, /esTwinAlternatesFor\(tool\.en\)/);
	});
	it('each layout holds its page to one language (the body copy is server-rendered, so the chrome must match it)', () => {
		// Found on 2026-12-02: a leftover tlang=es put Spanish menus and mocks
		// around the English page copy on /products/crm.
		assert.match(stripComments(read('app/(en)/products/layout.tsx')), /<EnglishI18nProvider initialLang="en">/);
		assert.match(stripComments(read('app/es/productos/layout.tsx')), /<SpanishI18nProvider>/);
	});
	it('the shared words have the same shape in both languages', () => {
		assert.equal(skeleton(TOOL_PAGES_ES.ui), skeleton(TOOL_PAGES_EN.ui));
		assert.equal(TOOL_PAGES_EN.ui.lang, 'en');
		assert.equal(TOOL_PAGES_ES.ui.lang, 'es');
		assert.equal(TOOL_PAGES_ES.ui.homeHref, '/es/business');
	});
	for (const id of IDS) {
		it(`${id}: same shape in English and Spanish, and the Spanish is Spanish`, () => {
			assert.equal(skeleton(TOOL_PAGES_ES.pages[id]), skeleton(TOOL_PAGES_EN.pages[id]));
			const english = new Set(strings(TOOL_PAGES_EN.pages[id]).filter((s) => s.split(' ').length >= 4));
			for (const s of strings(TOOL_PAGES_ES.pages[id])) assert.ok(!english.has(s), `es still has the English line: ${s}`);
		});
	}
});

describe('the copy only claims what the product does', () => {
	const pages = (src) => IDS.map((id) => [id, src.pages[id]]);
	it('answers real questions: 8 or more per page, each a question', () => {
		for (const src of [TOOL_PAGES_EN, TOOL_PAGES_ES]) {
			for (const [id, page] of pages(src)) {
				assert.ok(page.faq.items.length >= 8, `${id} has ${page.faq.items.length} questions`);
				for (const q of page.faq.items) assert.match(q.question, /\?$/, `${id}: "${q.question}" is not a question`);
				assert.equal(new Set(page.faq.items.map((q) => q.question)).size, page.faq.items.length, `${id} repeats a question`);
			}
		}
	});
	it('never says first, only, best, 10x, AI-powered or autopilot', () => {
		for (const src of [TOOL_PAGES_EN, TOOL_PAGES_ES]) {
			const copy = strings(src).join(' \n ');
			assert.doesNotMatch(copy, /\b(the first|the only|#1|best|10x|AI-powered|autopilot|piloto autom[aá]tico|el [uú]nico|la [uú]nica|el mejor)\b/i);
		}
	});
	it('does not say which plan includes CRM or Money until the owner decides (D1)', () => {
		for (const src of [TOOL_PAGES_EN, TOOL_PAGES_ES]) {
			for (const id of ['crm', 'money']) {
				assert.doesNotMatch(strings(src.pages[id]).join(' \n '), /Market Pro|Professional|Profesional|\$25|\$75|\/mo\b|per month/, `${id} names a plan or price before D1 is settled`);
			}
			assert.doesNotMatch(strings(src.ui).join(' \n '), /Market Pro|Professional|Profesional|\$25|\$75/, 'the shared words name a plan');
		}
	});
	it('keeps the money promise: Moil never moves your money', () => {
		assert.match(strings(TOOL_PAGES_EN.pages.money).join(' '), /never moves your money/);
		assert.match(strings(TOOL_PAGES_ES.pages.money).join(' '), /nunca mueve tu dinero/);
		assert.ok(TOOL_PAGES_EN.pages.money.rules.never.includes('Move your money'));
	});
	it('every "never" is one the product actually blocks (the runs rule list)', () => {
		const en = read('src/common/translations/en.ts');
		const never = en.slice(en.indexOf('      never: ['), en.indexOf('],', en.indexOf('      never: [')));
		for (const id of IDS) {
			for (const item of TOOL_PAGES_EN.pages[id].rules.never) assert.ok(never.includes(`'${item}'`), `${id}: "${item}" is not in business.runs.never`);
		}
	});
	it('the example asks are the seven-jobs asks (the verified list), not a copy', () => {
		const page = stripComments(read('app/(en)/products/ToolPage.tsx'));
		assert.match(page, /t\.business\.hats\.items\[HAT_INDEX\[tool\]\]/);
		assert.match(page, /const HAT_INDEX: Record<ToolId, number> = \{ businessPlan: 0, moil360: 1, crm: 2, money: 3 \}/);
		// The index still points at the right job in both languages.
		for (const [file, lang] of [['src/common/translations/en.ts', 'en'], ['src/common/translations/es.ts', 'es']]) {
			const src = read(file);
			const tools = [...src.slice(src.indexOf('    hats: {'), src.indexOf('    runs: {')).matchAll(/\n {10}tool: '([^']+)'/g)].map((m) => m[1]);
			const index = { businessPlan: 0, moil360: 1, crm: 2, money: 3 };
			for (const tool of TOOL_PAGES) assert.equal(tools[index[tool.id]], tool.label[lang], `hats[${index[tool.id]}] is not ${tool.label[lang]} in ${lang}`);
		}
	});
});

describe('the page itself', () => {
	const page = stripComments(read('app/(en)/products/ToolPage.tsx'));
	const seo = stripComments(read('app/(en)/products/toolSeo.tsx'));
	it('has exactly one h1, and no second <main> (RootDocument owns it)', () => {
		assert.equal((page.match(/<h1\b/g) || []).length, 1);
		assert.doesNotMatch(page, /<main\b/);
	});
	it('reuses the /business product pictures rather than drawing new ones', () => {
		assert.match(page, /import \{ CrmMock, Moil360Mock, MoneyMock, PlanMock \} from '\.\.\/business\/components\/ProductSections'/);
		assert.doesNotMatch(page, /<MockWindow\b/);
	});
	it('the FAQPage schema is built from the questions the page shows', () => {
		assert.match(seo, /faqJsonLd\(copy\.faq\.items\)/);
		assert.match(page, /copy\.faq\.items\.map\(/);
	});
	it('sells no price in its schema while D1 is open (no Offer, no SoftwareApplication)', () => {
		assert.doesNotMatch(seo, /'@type': '(Offer|SoftwareApplication|Product)'/);
	});
	it('every sign-up link is tagged for the signup event', () => {
		const ctas = page.match(/<a href=\{signup\}[^>]*>/g) || [];
		assert.equal(ctas.length, 2);
		for (const a of ctas) assert.match(a, /data-signup-cta=\{`product-\$\{tool\}-(hero|footer)`\}/);
	});
	it('its styles stay on its own pages', () => {
		const css = stripComments(read('app/(en)/products/products.css'));
		const selectors = [...css.matchAll(/(^|\})\s*([^{}@]+)\{/g)].map((m) => m[2].trim()).filter((s) => s && !/^(from|to|\d+%)$/.test(s));
		assert.ok(selectors.length > 40, `only ${selectors.length} selectors parsed`);
		for (const group of selectors) {
			for (const sel of group.split(',').map((s) => s.trim())) {
				assert.match(sel, /\.tp-page\b/, `products.css rule "${sel}" is not scoped to .tp-page`);
			}
		}
	});
});

/**
 * WHY (owner, 2026-12-02): every section is LINEAR (a centred header, then one
 * wide picture or row, never two columns side by side), the FAQ included; the
 * product is shown as much as possible; and the agent is the headline feature.
 */
describe('the page is linear, shows the product, and leads with the agent', () => {
	const page = stripComments(read('app/(en)/products/ToolPage.tsx'));
	const tour = stripComments(read('app/(en)/products/ToolTour.tsx'));
	const css = stripComments(read('app/(en)/products/products.css'));
	it('runs hero, in short, the agent, a look inside, features, how, the rest, questions, in that order', () => {
		const order = ['className="tp-hero"', 'className="tp-answer"', 'id="agent"', 'id="inside"', 'id="features"', 'id="how"', 'id="more"', 'id="faq"', 'className="tp-cta"'];
		for (let i = 0; i < order.length; i++) {
			assert.ok(page.indexOf(order[i]) > 0, `ToolPage is missing ${order[i]}`);
			if (i) assert.ok(page.indexOf(order[i - 1]) < page.indexOf(order[i]), `${order[i - 1]} should come before ${order[i]}`);
		}
		assert.match(page, /href="#agent"/, 'the hero\'s second button should open the agent section');
	});
	it('no two-column section is left: no FAQ aside, no side-by-side "how" or ask card', () => {
		// Class names only: "tp-how" is still the heading id of the how section.
		assert.doesNotMatch(page, /className="[^"]*\b(tp-faq__aside|tp-how|tp-ask)(?![\w-])/);
		assert.doesNotMatch(css, /tp-faq__aside|\.tp-how\b|\.tp-ask\b/, 'products.css still styles a removed two-column layout');
	});
	it('every page has the agent doing its work, three more screens, and a picture for each related page', () => {
		for (const [lang, table] of [['en', TOOL_PAGES_EN], ['es', TOOL_PAGES_ES]]) {
			for (const id of IDS) {
				const p = table.pages[id];
				assert.ok(p.agent.run.steps.some((s) => s.waiting), `${lang} ${id}: the agent run has no step waiting for the owner`);
				assert.ok(p.agent.run.card.items.length >= 2, `${lang} ${id}: the approval card is empty`);
				assert.equal(p.tour.views.length, 3, `${lang} ${id}: the tour should have three screens`);
				assert.ok(['mail', 'doc', 'post'].includes(p.agent.itemKind));
			}
		}
		assert.match(page, /<ToolTour tool=\{tool\} tour=\{copy\.tour\}/);
		assert.match(page, /toolThumb\(p\.id, 'light', lang\)/);
		assert.match(page, /toolThumb\(p\.id, 'dark', lang\)/);
	});
	it('the tour is real tabs: a tablist, aria-selected, every screen in the HTML', () => {
		assert.match(tour, /role="tablist"/);
		assert.match(tour, /role="tab"/);
		assert.match(tour, /aria-selected=\{i === active\}/);
		assert.match(tour, /role="tabpanel"/);
		// Hidden, not unmounted: a crawler and a reader with no JS get every screen.
		assert.match(tour, /hidden=\{i !== active\}/);
		assert.doesNotMatch(tour, /\{i === active && /);
	});
	it('every tour screen is a labelled picture', () => {
		const windows = tour.match(/<MockWindow\b[^>]*>/g) || [];
		assert.ok(windows.length >= 11, `only ${windows.length} tour windows found`);
		for (const w of windows) assert.match(w, /label=\{m\.label\}/);
		for (const [lang, table] of [['en', TOOL_PAGES_EN], ['es', TOOL_PAGES_ES]]) {
			for (const id of IDS) {
				const mock = table.pages[id].tour.mock;
				for (const [key, view] of Object.entries(mock)) {
					assert.ok(view.label && view.label.length > 40, `${lang} ${id}.tour.mock.${key} has no real label`);
				}
			}
		}
	});
	it('the tour names are invented, and the page says so', () => {
		assert.match(page, /ui\.tourNote/);
		assert.match(TOOL_PAGES_EN.ui.tourNote, /made up/);
	});
});
