#!/usr/bin/env node
'use strict';

/**
 * The product sections: CRM, Money and the brain (redesign step 2).
 *   node --test evals/productSections.test.js
 *
 * WHY (2026-12-02). Until this redesign the page sold research, plans and
 * Moil 360, while the product's own menu leads with CRM and Money, and the nav
 * still called the CRM "COMING SOON". These sections show the live product as
 * mock UI (the Venture layer, app/(en)/business/venture.css), so the risks are
 * the ones this site has fallen into before: a claim the product does not
 * support, a Spanish page that silently drifts from the English one, a
 * "picture" of a button that can be clicked, and a dev page reaching the web.
 * Plan: docs/LANDING_DASHBOARD_REDESIGN_STRATEGY.md.
 */

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const stripComments = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

/** Split a selector list on its top-level commas only, so `.vx-page :is(a, b)` stays one selector. */
function topLevelSelectors(group) {
	const out = [];
	let depth = 0;
	let cur = '';
	for (const ch of group) {
		if (ch === '(') depth++;
		if (ch === ')') depth--;
		if (ch === ',' && depth === 0) {
			out.push(cur.trim());
			cur = '';
		} else cur += ch;
	}
	out.push(cur.trim());
	return out.filter(Boolean);
}

function businessBlock(src, name) {
	const biz = src.slice(src.indexOf('\n  business: {'));
	const start = biz.indexOf(`\n    ${name}: {`);
	assert.ok(start > 0, `missing business.${name}`);
	let depth = 0;
	for (let i = biz.indexOf('{', start); i < biz.length; i++) {
		if (biz[i] === '{') depth++;
		if (biz[i] === '}') {
			depth--;
			if (depth === 0) return biz.slice(start, i + 1);
		}
	}
	assert.fail(`unterminated business.${name}`);
}

const strings = (block) =>
	[...block.matchAll(/'((?:\\'|[^'\n])*)'/g)].map((m) =>
		m[1].replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16))).replace(/\\'/g, "'"),
	);

/** The block with every string blanked: keys, nesting, numbers and array lengths only. */
const skeleton = (block) =>
	stripComments(block)
		.replace(/'(?:\\'|[^'\n])*'/g, "''")
		.replace(/\s+/g, '');

const en = read('src/common/translations/en.ts');
const es = read('src/common/translations/es.ts');
const SECTIONS = ['crm', 'money', 'brain', 'marketing', 'planning', 'appChrome', 'agent'];

describe('the product sections are on the page', () => {
	const page = read('app/(en)/business/BusinessPageContent.tsx');
	const at = (s) => page.indexOf(s);
	const ORDER = ['<RunsSection />', '<CrmSection />', '<MoneySection />', '<BrainSection />', '<Moil360Section />', '<PlanSection />', 'id="bilingual"'];
	it('renders CRM, Money, the brain, Moil 360 and plan & research, in that order, after Runs and before the bilingual lab', () => {
		for (const tag of ORDER) assert.ok(at(tag) > 0, `BusinessPageContent is missing ${tag}`);
		for (let i = 1; i < ORDER.length; i++) {
			assert.ok(at(ORDER[i - 1]) < at(ORDER[i]), `${ORDER[i - 1]} should come before ${ORDER[i]}`);
		}
	});
	it('the demo video comes right after the hero, before anything else (owner, 2026-12-02)', () => {
		const code = page.replace(/\{\/\*[\s\S]*?\*\/\}/g, '');
		const afterHero = code.slice(code.indexOf('<HeroSection'));
		const tags = afterHero.match(/<(?:[A-Z]\w*Section|section)\b[^>]*>/g) || [];
		assert.match(tags[0] || '', /^<HeroSection\b/);
		assert.match(tags[1] || '', /^<DemoVideoSection\b/, `after the hero comes ${tags[1]}`);
		assert.equal((page.match(/<DemoVideoSection\b/g) || []).length, 1, 'the demo renders once');
	});
	it('the cut sections stay cut (step 4): ticker, identity, capabilities, journey, price strip', () => {
		for (const gone of ['ticker-track', 'id="identity"', 'id="capabilities"', 'id="journey"', 'id="stats"']) {
			assert.ok(at(gone) === -1, `${gone} is back on the page`);
		}
	});
	it('no link anywhere still points at a cut section', () => {
		const files = [
			'app/(en)/business/components/BusinessFooter.tsx',
			'app/(en)/business/components/BusinessMobileMenu.tsx',
			'app/(en)/business/components/BusinessNav.tsx',
			'app/(en)/business/pricing/BusinessPricingPageContent.tsx',
			'app/(en)/business/free-trial/TrialPage.tsx',
			'src/candidate/components/landing/footer.tsx',
		];
		for (const f of files) {
			assert.doesNotMatch(stripComments(read(f)), /#(capabilities|journey|identity|stats)\b/, `${f} links to a section that was cut`);
		}
	});
	it('gives each product the anchor the product menu links to', () => {
		const sections = read('app/(en)/business/components/ProductSections.tsx');
		for (const key of ['crm', 'money', 'moil360', 'businessPlan']) {
			assert.ok(sections.includes(`id={PRODUCT_ANCHORS.${key}}`), `no section carries #${key}`);
		}
		// The menu now opens each product's own page (/products/*); the sections
		// keep their anchors and link onward to those pages.
		const links = require('../app/(en)/business/productLinks.js');
		assert.equal(links.productHref('crm'), '/products/crm');
		assert.equal(links.productHref('money'), '/products/money');
		for (const key of ['crm', 'money', 'moil360', 'businessPlan']) {
			assert.ok(sections.includes(`more={{ href: toolHref('${key}', lang)`), `the ${key} section does not link to its page`);
		}
	});
});

describe('English and Spanish ship the same sections', () => {
	for (const name of SECTIONS) {
		it(`business.${name} has the same shape in en and es`, () => {
			assert.equal(skeleton(businessBlock(es, name)), skeleton(businessBlock(en, name)), `business.${name} differs in structure between en.ts and es.ts`);
		});
	}
	it('the Spanish copy is actually Spanish (no English sentence left behind)', () => {
		const english = new Set(SECTIONS.flatMap((n) => strings(businessBlock(en, n))).filter((s) => s.split(' ').length >= 4));
		for (const name of SECTIONS) {
			for (const s of strings(businessBlock(es, name))) {
				assert.ok(!english.has(s), `business.${name} in es.ts still has the English line: ${s}`);
			}
		}
	});
});

describe('the copy only claims what the product does', () => {
	it('never says first, only, best, 10x, AI-powered or autopilot', () => {
		for (const src of [en, es]) {
			for (const name of SECTIONS) {
				const copy = strings(businessBlock(src, name)).join(' \n ');
				assert.doesNotMatch(copy, /\b(the first|the only|#1|best|10x|AI-powered|autopilot|piloto autom[aá]tico|el [uú]nico|la [uú]nica|el mejor)\b/i, `${name} makes a superlative or autopilot claim`);
			}
		}
	});
	it('does not say which plan includes CRM or Money until the owner decides (D1)', () => {
		for (const src of [en, es]) {
			for (const name of SECTIONS) {
				const copy = strings(businessBlock(src, name)).join(' \n ');
				assert.doesNotMatch(copy, /Market Pro|Professional|Profesional|\$25|\$75/, `${name} names a plan or price before D1 is settled`);
			}
		}
	});
	it('keeps the money promise: Moil never moves your money', () => {
		assert.match(strings(businessBlock(en, 'money')).join(' '), /never moves your money/);
		assert.match(strings(businessBlock(es, 'money')).join(' '), /nunca mueve tu dinero/);
	});
	it('the nav no longer calls a live product "coming soon"', () => {
		const nav = stripComments(read('app/(en)/business/components/BusinessNav.tsx'));
		assert.doesNotMatch(nav, /COMING SOON|on its way|upcoming Moil CRM/i);
		assert.doesNotMatch(nav, /crm-coming-soon/, 'the old CRM teaser picture is back in the menu');
	});
});

describe('a mock is a picture, not a control', () => {
	const ui = stripComments(read('app/(en)/business/components/venture/VentureUI.tsx'));
	const sections = stripComments(read('app/(en)/business/components/ProductSections.tsx'));
	it('VentureUI renders no buttons, inputs, links or handlers', () => {
		assert.doesNotMatch(ui, /<(button|input|select|textarea|a)\b/);
		assert.doesNotMatch(ui, /\bon[A-Z][a-zA-Z]+=/);
		assert.doesNotMatch(ui, /^['"]use client['"]/m);
	});
	it('every mock window has one accessible name', () => {
		assert.match(ui, /role="img"/);
		assert.match(ui, /aria-label=\{label\}/);
		const windows = sections.match(/<MockWindow\b[^>]*>/g) || [];
		// CRM, Money, the brain, Moil 360, Business plans (PlanMock) and the
		// example plan under the plan section (PlanDocMock).
		assert.equal(windows.length, 6);
		for (const w of windows) assert.match(w, /label=\{m\.label\}/);
	});
	it('the call to action follows DESIGN.md: orange, white bold text >= 15px, >= 49px tall', () => {
		const css = read('app/(en)/business/venture.css');
		const rule = css.slice(css.indexOf('.vx-cta {'), css.indexOf('}', css.indexOf('.vx-cta {')));
		assert.match(rule, /background: var\(--vx-action\)/);
		assert.match(rule, /color: #FFFFFF/);
		assert.match(rule, /font-weight: 700/);
		assert.match(rule, /font-size: 15px/);
		assert.match(rule, /min-height: 49px/);
		assert.match(css, /--vx-action: #FF6633/);
		for (const slot of ['crm', 'money', 'brain', 'moil360', 'plan']) assert.match(sections, new RegExp(`slot="${slot}"`));
	});
});

describe('the UI kit workbench never ships', () => {
	it('404s in production and is noindex', () => {
		const page = read('app/(en)/business/ui-kit/page.tsx');
		assert.match(page, /if \(process\.env\.NODE_ENV === 'production'\) notFound\(\);/);
		assert.match(page, /robots: \{ index: false, follow: false \}/);
	});
	it('is excluded from page dates (and so from the sitemap)', () => {
		assert.match(read('scripts/page-dates.mjs'), /'\/business\/ui-kit'/);
	});
});

describe('the restyle stays on /business (redesign step 3)', () => {
	const css = read('app/(en)/business/venture.css');
	const marker = css.indexOf('RESTYLE (redesign');
	const restyle = marker > 0 ? css.slice(css.lastIndexOf('/*', marker)) : '';
	it('the page root carries vx-page, the scope every restyle rule hangs off', () => {
		assert.match(read('app/(en)/business/BusinessPageContent.tsx'), /<div className="vx-page">/);
	});
	it('every restyle rule is scoped to .vx-page or the slider markup layer (business.css is shared by 23 layouts)', () => {
		assert.ok(marker > 0 && restyle.length > 200, 'found the restyle block');
		const selectors = stripComments(restyle)
			.replace(/@media[^{]*\{/g, '')
			.match(/[^{}]+(?=\{)/g)
			.map((s) => s.trim())
			.filter(Boolean);
		assert.ok(selectors.length > 10);
		for (const group of selectors) {
			for (const sel of topLevelSelectors(group)) {
				assert.match(sel, /\.vx-page\b|^\.bislider__layer--markup/, `unscoped restyle selector: ${sel}`);
			}
		}
	});
	it('splits selector lists on top-level commas only (canary for the scan above)', () => {
		assert.deepEqual(topLevelSelectors('.vx-page :is(.a, .b), .c'), ['.vx-page :is(.a, .b)', '.c']);
	});
	it('keeps Moil colours: no grey accent words, no neutral override of the brand tokens (owner, 2026-12-02)', () => {
		const rules = stripComments(restyle);
		assert.doesNotMatch(rules, /\.business-accent-text[^{]*\{[^}]*color:\s*var\(--vx-text/, 'accent words were turned grey again');
		assert.doesNotMatch(rules, /\.vx-page\s*\{[^}]*--(orange|purple|bg|surface)\s*:/, 'the restyle overrides a Moil brand or surface token');
	});
});

describe('the mocks look like the live Moil app, not the Figma kit', () => {
	const ui = stripComments(read('app/(en)/business/components/venture/VentureUI.tsx'));
	const css = read('app/(en)/business/venture.css');
	it('the window carries the app top bar: Moil logo, PRO pill, crumb', () => {
		assert.match(ui, /className="vx-window__logo"/);
		assert.match(ui, /className="vx-window__plan"/);
		assert.match(ui, /className="vx-window__crumb"/);
	});
	it('the sidebar has the app header: back to Moil, app title, Jump to', () => {
		assert.match(ui, /vx-window__back/);
		assert.match(ui, /vx-window__jump/);
	});
	it('uses the app tokens: orange active item, purple primary, 4px corners', () => {
		assert.match(css, /--vx-active: #FF6633/);
		assert.match(css, /--vx-brand: #5843BD/);
		assert.match(css, /--vx-radius: 4px/);
	});
});

describe('the bilingual slider shows the same mock in both languages', () => {
	const mock = read('app/(en)/business/components/bilingualMock.tsx');
	it('is wired into the slider in place of the old screenshots', () => {
		const page = read('app/(en)/business/BusinessPageContent.tsx');
		assert.match(page, /before=\{<BilingualMoneyMock lang="en" \/>\}/);
		assert.match(page, /after=\{<BilingualMoneyMock lang="es" \/>\}/);
		assert.doesNotMatch(page, /english_(dark|ligh)_|spanish_(dark|ligh)_/);
	});
	it('imports neither translation table (a client module may not import both)', () => {
		assert.doesNotMatch(mock, /translations\/(en|es)/);
	});
	it('en and es have the same shape, so the wipe lines up', () => {
		const block = (lang) => {
			const at = mock.indexOf(`\n\t${lang}: {`);
			assert.ok(at > 0, `found COPY.${lang}`);
			let depth = 0;
			for (let i = mock.indexOf('{', at); i < mock.length; i++) {
				if (mock[i] === '{') depth++;
				if (mock[i] === '}' && --depth === 0) return mock.slice(at, i + 1);
			}
			return assert.fail('unterminated');
		};
		const shape = (b) => b.replace(/'(?:\\'|[^'\n])*'/g, "''").replace(/^\s*\w+: \{/, '').replace(/\s+/g, '');
		assert.equal(shape(block('es')), shape(block('en')));
		const amounts = (b) => (b.match(/\$[\d,]+/g) || []).join(' ');
		assert.equal(amounts(block('es')), amounts(block('en')), 'the two languages show the same numbers');
	});
	it('each layer is labelled and marked with its language', () => {
		assert.match(mock, /<div lang=\{lang\}>/);
		assert.match(mock, /<MockWindow label=\{c\.label\}/);
	});
});

describe('one place and run by Moil use the kit patterns (2026-12-02)', () => {
	const src = read('app/(en)/business/components/PositioningSections.tsx');
	const code = stripComments(src);
	const slice = (from, to) => {
		const a = code.indexOf(from);
		const b = code.indexOf(to, a + 1);
		assert.ok(a > 0 && b > a, `found ${from}`);
		return code.slice(a, b);
	};
	const hats = slice('export function HatsSection', 'export function RunsSection');
	const runs = slice('export function RunsSection', 'export function BuiltForSection');
	const css = read('app/(en)/business/venture.css');

	it('one place is a directory beside a profile card, and every job and ask stays in the HTML', () => {
		assert.match(hats, /className="vx-team rv d1"/);
		assert.match(hats, /role="tablist"/);
		assert.match(hats, /role="tab"/);
		assert.match(hats, /role="tabpanel"/);
		assert.match(hats, /hidden=\{index !== active\}/, 'inactive panels are hidden, not unmounted');
		assert.match(hats, /hat\.asks\.map/);
	});
	it('the composer, the enter keys and the approve buttons are pictures, not controls', () => {
		assert.match(hats, /className="vx-team__composer" aria-hidden="true"/);
		assert.match(hats, /className="vx-team__enter" aria-hidden="true"/);
		assert.match(runs, /className="vx-flow__actions" aria-hidden="true"/);
		assert.doesNotMatch(runs, /<(button|input|textarea|select)\b/);
		assert.equal((hats.match(/<button\b/g) || []).length, 1, 'the only button is the job tab');
	});
	it('each job names the Moil tool that does it, from the app menu', () => {
		const TOOLS = {
			en: ['Business plan', 'Moil 360', 'CRM', 'Money', 'Inbox & routines', 'Hiring', 'Team'],
			es: ['Plan de negocio', 'Moil 360', 'CRM', 'Dinero', 'Mensajes y rutinas', 'Contratación', 'Equipo'],
		};
		for (const [lang, src2] of [['en', en], ['es', es]]) {
			const block = businessBlock(src2, 'hats');
			const tools = [...block.matchAll(/^ {10}tool: '([^']+)'/gm)].map((m) => m[1]);
			assert.deepEqual(tools, TOOLS[lang], `business.hats tools in ${lang}`);
		}
		assert.match(hats, /\{hat\.tool\}/);
	});
	it('the old one-place and run-by-Moil styles are gone (no dead CSS in the shared sheet)', () => {
		assert.doesNotMatch(read('app/(en)/business/business.css'), /\.(hats|runs)__/);
		assert.doesNotMatch(css, /\.(hats|runs)__/);
		assert.doesNotMatch(code, /className="(hats|runs)__/);
	});
	it('page buttons are the kit button: 4px corners, the ringed orange primary, bold 15px+ white text', () => {
		const restyle = css.slice(css.indexOf('RESTYLE (redesign'));
		assert.match(restyle, /\.nav-cta\) \{\n\tgap: 8px;\n\tborder-radius: 4px;/);
		const primary = restyle.slice(restyle.indexOf('.vx-cta, .nav-cta, .preview-submit) {'));
		assert.match(primary, /^[^}]*background: var\(--vx-action\);/);
		assert.match(primary, /^[^}]*color: #FFFFFF;/);
		assert.match(primary, /^[^}]*font-weight: 700;/);
		assert.match(primary, /^[^}]*0 0 0 1px #E2521C/);
		assert.match(restyle, /\.vx-cta\) \{\n\tmin-height: 50px;\n\tpadding: 0 18px;\n\tfont-size: 16px;/);
	});
	it('cards and fields follow the kit corners: 4px, with 8px only on large frames', () => {
		assert.match(css, /--vx-page-radius: 4px;/);
		assert.match(css, /--vx-page-radius-sm: 8px;/);
		assert.match(css, /\.vx-team \{[^}]*border-radius: 8px;/);
		assert.match(css, /\.vx-flow__rule \{[^}]*border-radius: 4px;/);
	});
});

/* ------------------------------------------------------------------ */
/* The agent, the example plan and the Products menu (2026-12-02)      */
/* ------------------------------------------------------------------ */

/**
 * WHY (owner, 2026-12-02): "everything is agentic ... this is one of the things
 * that make us stand out, and these are the things we need to clamor about",
 * "let's see an example of a business plan", and the Products dropdown should
 * be "bigger, wider, more explanatory", with pictures. The risks are the usual
 * ones: an agent claim the product does not back (the app's own docs forbid
 * "autonomous" and "approves every action"), a picture that loads on every page
 * for a menu nobody opened, and a Spanish menu showing English screens.
 */
describe('the agent is on /business and on every product page', () => {
	const page = read('app/(en)/business/BusinessPageContent.tsx');
	const section = stripComments(read('app/(en)/business/components/AgentSection.tsx'));
	const mock = stripComments(read('app/(en)/business/components/AgentMock.tsx'));
	const toolPage = stripComments(read('app/(en)/products/ToolPage.tsx'));
	it('the agent section comes right after "What is Moil?" and before the seven jobs', () => {
		const at = (s) => page.indexOf(s);
		assert.ok(at('<AgentSection />') > 0, 'BusinessPageContent does not render the agent section');
		assert.ok(at('id="what-is-moil"') < at('<AgentSection />'), 'the agent section should follow "What is Moil?"');
		assert.ok(at('<AgentSection />') < at('<HatsSection />'), 'the agent section should come before the seven jobs');
		assert.match(section, /id="agent"/, 'the /business#agent anchor the menu links to is gone');
	});
	it('one chat picture, shared: /business and the product pages both render AgentMock', () => {
		assert.match(section, /<AgentMock\b/);
		assert.match(toolPage, /<AgentMock\b/);
		assert.match(toolPage, /id="agent"/);
		assert.match(mock, /label=\{run\.label\}/, 'the chat window has no accessible name');
	});
	it('says what the app says: what goes out to people waits for a tap, never "autonomous"', () => {
		const files = [
			businessBlock(en, 'agent'),
			businessBlock(es, 'agent'),
			read('app/(en)/products/toolPagesEn.ts'),
			read('app/es/productos/toolPagesEs.ts'),
			stripComments(read('app/(en)/business/components/BusinessNav.tsx')),
		];
		for (const f of files) {
			assert.doesNotMatch(f, /autonom|approves? every action|aprueba cada acci/i);
			assert.doesNotMatch(f, /\b(autopilot|10x|AI-powered)\b/i);
		}
		assert.match(strings(businessBlock(en, 'agent')).join(' '), /wait for your tap/);
		assert.match(strings(businessBlock(en, 'agent')).join(' '), /never moves your money/);
		assert.match(strings(businessBlock(es, 'agent')).join(' '), /nunca mueve tu dinero/);
	});
	it('the plan section shows an example plan (PlanDocMock), with a caption', () => {
		const sections = stripComments(read('app/(en)/business/components/ProductSections.tsx'));
		const plan = sections.slice(sections.indexOf('function PlanSection'));
		assert.match(plan, /<PlanDocMock \/>/);
		assert.match(plan, /c\.example\.caption/);
	});
});

describe('the Products menu is wide, shows each product, and names the agent', () => {
	const nav = stripComments(read('app/(en)/business/components/BusinessNav.tsx'));
	const menu = nav.slice(nav.indexOf('function ProductsMegaMenu'), nav.indexOf('function NavMegaMenu'));
	it('found the menu (canary for the checks below)', () => {
		assert.ok(menu.length > 500, 'ProductsMegaMenu was not found');
	});
	it('one card per product page, each with its picture in the visitor\'s language and theme', () => {
		assert.match(menu, /TOOL_PAGES\.map\(/);
		assert.match(menu, /toolThumb\(tool\.id, 'light', lang\)/);
		assert.match(menu, /toolThumb\(tool\.id, 'dark', lang\)/);
		assert.match(menu, /alt=""/, 'the pictures are decoration; the card text is the link name');
	});
	it('renders the pictures only once the visitor reaches for the bar', () => {
		assert.match(menu, /\{primed && \(/);
		assert.match(nav, /onMouseEnter=\{\(\) => setProductsPrimed\(true\)\}/);
		assert.match(nav, /onFocus=\{\(\) => setProductsPrimed\(true\)\}/);
	});
	it('links to the agent section in both languages', () => {
		assert.match(nav, /agentHref: '\/business#agent'/);
		assert.match(nav, /agentHref: '\/es\/business#agent'/);
	});
	it('every picture exists: 4 products x light and dark x English and Spanish', () => {
		for (const slug of ['crm', 'money', 'business-plan', 'moil-360']) {
			for (const lang of ['', '-es']) {
				for (const theme of ['light', 'dark']) {
					const file = `public/navigation/product-${slug}${lang}-${theme}.webp`;
					assert.ok(fs.existsSync(path.join(root, file)), `${file} is missing`);
				}
			}
		}
	});
	it('the example asks are the verified seven-jobs asks', () => {
		for (const lang of ['en', 'es']) {
			const src = lang === 'en' ? en : es;
			const verified = strings(businessBlock(src, 'hats'));
			const block = nav.slice(nav.indexOf(`  ${lang}: {`, nav.indexOf('const PRODUCTS_MENU')));
			const asks = [...block.slice(0, block.indexOf('agentTitle')).matchAll(/ask: '((?:\\'|[^'\n])*)'/g)].map((m) =>
				m[1].replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16))).replace(/\\'/g, "'"),
			);
			assert.equal(asks.length, 4, `${lang}: expected one ask per product`);
			for (const ask of asks) assert.ok(verified.includes(ask), `${lang}: "${ask}" is not one of the verified asks`);
		}
	});
});
