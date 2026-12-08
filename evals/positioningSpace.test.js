#!/usr/bin/env node
'use strict';

/**
 * The positioning sections: "one place", "run by Moil, approved by you", "built
 * for owners like you".
 *   node --test evals/positioningSpace.test.js
 *
 * WHY THIS FILE EXISTS (2026-11-24). The space Moil can credibly own is not the
 * phrase "AI co-founder" (CoFounder.AI, Gusto, ZenBusiness and others use it)
 * and not "all-in-one" (every suite says it). It is ONE memory across the jobs
 * of a running business, work that actually gets done, and a hard promise that
 * nothing reaches a customer without the owner's tap, in English and Spanish.
 * That is a positioning that can be over-claimed in exactly the places this
 * site over-claimed before (a network it cannot publish to, a quantity the plan
 * does not enforce), so each part of it is pinned to something checkable:
 *
 *   - every "ask" a hat shows is a request Moil can complete, and a NEW ask has
 *     to be added to the registry below WITH its evidence, by a person;
 *   - the "never" list is the backend's own HUMAN_ONLY list (cross-checked
 *     against the live sibling when one is present, loudly skipped otherwise);
 *   - every statistic carries a primary-source link on an allowed host;
 *   - no gated network is described as a publishing target without a limit;
 *   - EN and ES ship the same structure.
 */

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const stripComments = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

/**
 * Evidence for every ask a hat may show. `proof` names where the capability is
 * implemented or documented (Business-plan-Staging unless a repo is named).
 * Adding an ask means adding a line here, which means finding its proof.
 */
const VERIFIED_ASKS = {
	'Size the market for custom cakes in my county.': 'service/plan/computedFirst.js (Census-based TAM/SAM/SOM)',
	'Turn my numbers into a 3-year plan I can take to a lender.': 'utils/financialEngine/project.js (36-month model); plan wizard',
	'Rewrite the pricing section of my plan, and keep the old version.': 'service/cofounder/agents/coach/planSection.js + section-history/restore',
	'Plan next month around our holiday orders.': 'service/moil360Assistant/registry/calendar.js (generate_strategy)',
	'Make a carousel from my own photos.': 'Moil360 carousels (Market Pro); registry/studio/images.js',
	'Schedule tomorrow’s post for 9am.': 'registry/publish.js (schedule/reschedule); Instagram + Facebook',
	'Add Maria as a contact and book her a call on Friday.': 'moil-crm-backend crm_create_contact + crm_schedule_appointment',
	'Who haven’t I heard from in 60 days? Draft a win-back email.': 'crm_find_stale_contacts + crm_draft_contact_email (send is a card)',
	'Share a booking link for Tuesday tastings.': 'crm_create_booking_link; public booking page',
	'Invoice Buda Cafe $480, due in 14 days.': 'crm_create_invoice (money agent)',
	'Make a quote for 3 hours of consulting at $85.': 'crm_create_quote (money agent, QA G2-03)',
	'Who owes me money, and how late are they?': 'money agent status / receivables summary',
	'Triage my inbox.': 'Cofounder mail triage action',
	'Every Monday at 8am, send me last week’s sales.': 'routines sales_recap',
	'What do I need to do today?': 'GET /plan/today (Today feed)',
	'Draft a job post for a part-time baker’s assistant.': 'hiring agent draft_job (Moil-codeStagingBackend)',
	'Who applied, and what did they say?': 'hiring agent list_candidates + candidate_summary',
	'Invite my bookkeeper to the workspace.': 'workspace agent invite_member (Market Pro teams)',
	'Pause everything while I am away.': 'Cofounder workspace pause (owner/admin setting)',
	'Show me what Moil did for me this week.': 'agent activity feed (GET /plan/activity)',
};

const ES_ASK_COUNT_MATCHES_EN = true;

function businessBlock(src, name) {
	const biz = src.slice(src.indexOf('\n  business: {'));
	const start = biz.indexOf(`    ${name}: {`);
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

const en = read('src/common/translations/en.ts');
const es = read('src/common/translations/es.ts');

/** Pull every single-quoted string out of a block, decoding \uXXXX. */
function strings(block) {
	return [...block.matchAll(/'((?:\\'|[^'\n])*)'/g)].map((m) =>
		m[1].replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16))).replace(/\\'/g, "'"),
	);
}

describe('the sections are on the page, in the right order', () => {
	const page = read('app/(en)/business/BusinessPageContent.tsx');
	it('renders hats, runs and built-for', () => {
		for (const tag of ['<HatsSection />', '<RunsSection />', '<BuiltForSection />']) {
			assert.ok(page.includes(tag), `BusinessPageContent is missing ${tag}`);
		}
	});
	it('says what Moil does before how it works, and builds trust before pricing', () => {
		const at = (s) => page.indexOf(s);
		assert.ok(at('id="what-is-moil"') < at('<HatsSection />'), 'hats come right after the direct answer');
		// "One conversation. Finished work." was removed 2026-11-30 (owner call): the
		// seven jobs carry the breadth now, so the page says it once.
		assert.ok(!page.includes('id="what-it-made"'), 'the old deliverables list is back');
		assert.ok(at('<HatsSection />') < at('<RunsSection />'), 'hats before the approval promise');
		// The tour used to start at #identity; since the 2026-12-02 redesign it starts at the CRM section.
		assert.ok(at('<CrmSection />') > 0, 'the product tour starts with CRM');
		assert.ok(at('<RunsSection />') < at('<CrmSection />'), 'both before the long product tour');
		assert.ok(at('<BuiltForSection />') < at('id="problem"'), 'built-for sits before the comparison and pricing');
	});
	it('keeps the investor locks: H1 unchanged and the hero still opens with the locked sentence', () => {
		const hero = businessBlock(en, 'hero');
		assert.match(hero, /Moil learns the business once, builds a brain that compounds, thinks with you, and does the work/);
	});
});

describe('every hat is real, and its asks have evidence', () => {
	const hats = businessBlock(en, 'hats');
	const names = [...hats.matchAll(/name: '([^']+)'/g)].map((m) => m[1]);
	it('shows seven hats', () => assert.equal(names.length, 7));
	it('every ask is in the verified registry', () => {
		const asks = [...hats.matchAll(/asks: \[([\s\S]*?)\n          \],/g)].flatMap((m) => strings(m[1]));
		assert.ok(asks.length >= 18, `parsed too few asks (${asks.length}); the reader is broken`);
		for (const ask of asks) {
			assert.ok(
				VERIFIED_ASKS[ask],
				`"${ask}" is shown as something Moil can do but has no evidence in VERIFIED_ASKS. Find the capability, then add it.`,
			);
		}
	});
	it('no registry line is stale', () => {
		const shown = new Set([...hats.matchAll(/asks: \[([\s\S]*?)\n          \],/g)].flatMap((m) => strings(m[1])));
		for (const ask of Object.keys(VERIFIED_ASKS)) {
			assert.ok(shown.has(ask), `VERIFIED_ASKS names an ask the page no longer shows: "${ask}"`);
		}
	});
	it('hiring is one hat of seven, never a headline pillar or a metric', () => {
		assert.doesNotMatch(hats, /Smart Hiring/i);
		assert.doesNotMatch(hats, /\b\d+\s?(days?|%)\b.*\bhire\b/i);
	});
});

describe('English and Spanish ship the same structure', () => {
	for (const name of ['hats', 'runs', 'builtFor']) {
		it(`business.${name}`, () => {
			const a = businessBlock(en, name);
			const b = businessBlock(es, name);
			// Same number of quoted strings = same number of items in every list.
			assert.equal(strings(a).length, strings(b).length, `${name}: EN and ES differ in length`);
		});
	}
	it('every hat has the same number of asks in both languages', () => {
		const count = (src) =>
			[...businessBlock(src, 'hats').matchAll(/asks: \[([\s\S]*?)\n          \],/g)].map((m) => strings(m[1]).length);
		assert.deepEqual(count(en), count(es));
		assert.ok(ES_ASK_COUNT_MATCHES_EN);
	});
});

describe('the approval promise is the backend’s promise', () => {
	const runs = businessBlock(en, 'runs');
	const never = strings(runs.slice(runs.indexOf('never: ['), runs.indexOf('footnote:')));
	it('lists exactly the actions no agent may take', () => {
		assert.deepEqual(never, [
			'Move your money',
			'Refund a payment',
			'Delete your data',
			'Change your password',
			'Sign a contract for you',
		]);
	});
	it('matches HUMAN_ONLY in the live backend when it is checked out', () => {
		const candidates = [process.env.MOIL_BE_REPO, 'Business-plan-Staging', 'business-plan-staging']
			.filter(Boolean)
			.map((n) => (path.isAbsolute(n) ? n : path.join(root, '..', n)));
		const dir = candidates.find((d) => fs.existsSync(path.join(d, 'service/tools/policyGate.js')));
		if (!dir) {
			console.log('  skip  backend sibling not checked out: HUMAN_ONLY NOT verified against live source (this is not a pass)');
			return;
		}
		const gate = fs.readFileSync(path.join(dir, 'service/tools/policyGate.js'), 'utf8');
		const live = [...gate.slice(gate.indexOf('const HUMAN_ONLY'), gate.indexOf(']);', gate.indexOf('const HUMAN_ONLY'))).matchAll(/'([a-z_]+)'/g)].map((m) => m[1]);
		assert.deepEqual(live, ['move_money', 'refund_payment', 'delete_data', 'change_password', 'sign_contract']);
	});
	it('says outbound messages wait for the owner', () => {
		const waits = strings(runs.slice(runs.indexOf('waits: ['), runs.indexOf('confirmTitle:'))).join(' ');
		for (const word of ['Emails', 'Posts', 'job candidates']) assert.match(waits, new RegExp(word));
	});
});

describe('statistics are sourced, primary and honest', () => {
	const built = businessBlock(en, 'builtFor');
	const hrefs = [...built.matchAll(/href: '([^']+)'/g)].map((m) => m[1]);
	it('every figure links to a primary source on an allowed host', () => {
		assert.ok(hrefs.length >= 2);
		for (const href of hrefs) {
			assert.match(href, /^https:\/\/(www\.census\.gov|www\.fedsmallbusiness\.org|www\.federalreserve\.gov|advocacy\.sba\.gov)\//, `unexpected source host: ${href}`);
		}
	});
	it('every figure carries its source name and a year', () => {
		const sources = [...built.matchAll(/source: '([^']+)'/g)].map((m) => m[1]);
		assert.equal(sources.length, hrefs.length);
		for (const s of sources) assert.match(s, /20\d\d/, `source "${s}" has no year`);
	});
	it('does not repeat the claims research flagged as weak or unsourced', () => {
		const all = stripComments(read('src/common/translations/en.ts') + read('src/common/translations/es.ts'));
		for (const weak of [/36% of (their|a|the) (week|time)/i, /62% of Hispanic/i, /14\.3 (tools|apps)/i, /underserved by software/i]) {
			assert.doesNotMatch(all, weak, `weak statistic is on the site: ${weak}`);
		}
	});
});

describe('no copy describes a gated network as a publishing target', () => {
	// TikTok and YouTube connect but do not publish (backend socialPlatforms
	// BASE_GATED). A line that makes a publishing claim and names one must carry
	// the limit in the same line.
	const GATED = /TikTok|YouTube/;
	const CLAIM = /(schedules? and publishes|scheduled and published|publishes to|programa y publica|se programa y se publica|publica en)/i;
	// A line about what OTHER tools publish to ("they publish to X, TikTok") is not a Moil claim.
	const LIMIT = /(not|cannot|nothing|yet|todav[ií]a|no |they publish|tambi[eé]n publican)/i;
	const walk = (dir, out = []) => {
		for (const e of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
			const rel = path.join(dir, e.name);
			if (e.isDirectory()) walk(rel, out);
			else if (/\.(ts|tsx)$/.test(e.name) && !rel.includes('legacy')) out.push(rel);
		}
		return out;
	};
	const files = [...walk('app'), ...walk('src'), 'public/llms.txt'].filter((f) => !f.endsWith('tierLimits.ts'));
	it('scans a real number of files', () => assert.ok(files.length > 50));
	for (const file of files) {
		it(file, () => {
			for (const line of stripComments(read(file)).split('\n')) {
				if (CLAIM.test(line) && GATED.test(line)) {
					assert.match(line, LIMIT, `${file} claims publishing to a gated network without the limit: ${line.trim().slice(0, 160)}`);
				}
			}
		});
	}
});

describe('no unsupported superlatives in the new sections', () => {
	it('never says first, only, best, 10x, AI-powered or autopilot as a claim', () => {
		for (const src of [en, es]) {
			for (const name of ['hats', 'runs', 'builtFor']) {
				const copy = strings(businessBlock(src, name)).join(' \n ');
				assert.doesNotMatch(copy, /\b(the first|the only|#1|best|10x|AI-powered|autopilot|piloto autom[aá]tico)\b/i, `${name} makes a superlative or autopilot claim`);
			}
		}
	});
	it('offers no landing pages as a deliverable', () => {
		for (const src of [en, es]) {
			const copy = strings(businessBlock(src, 'hats')).join(' ');
			assert.doesNotMatch(copy, /landing(\s|>)+pages?|p[aá]ginas? web/i);
		}
	});
});

describe('the Spanish copy has no stray characters', () => {
	it('has no lone-letter fragments or odd spaces in the new blocks', () => {
		for (const name of ['hats', 'runs', 'builtFor']) {
			const copy = strings(businessBlock(es, name)).join('\n');
			assert.doesNotMatch(copy, /\s[sS]\s/, `${name}: a lone "s" fragment, like "aprueba s tú"`);
			assert.doesNotMatch(copy, /[\u2000-\u200b]/, `${name}: an odd unicode space slipped in`);
			assert.doesNotMatch(copy, / {2,}/, `${name}: a double space`);
		}
	});
});
