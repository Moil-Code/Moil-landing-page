'use client';

import type { CSSProperties } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
	AlertCircle,
	ArrowRight,
	BarChart3,
	Brain,
	Briefcase,
	Building2,
	CalendarDays,
	Check,
	CircleDollarSign,
	Clock,
	CreditCard,
	Download,
	FileText,
	FolderOpen,
	GraduationCap,
	History,
	Home,
	Inbox,
	LayoutDashboard,
	LayoutGrid,
	List,
	Lock,
	Palette,
	Mail,
	MessagesSquare,
	Plus,
	Receipt,
	Repeat,
	Search,
	Send,
	Sparkles,
	Target,
	TrendingUp,
	Upload,
	Users,
	Wallet,
} from 'lucide-react';
import { useLanguageContext } from '../../../../src/common/components/I18nProvider';
import { appendLangToUrl } from '../utils/appendLangToUrl';
import { getRegisterUrl } from '../preview/previewClient';
import { PRODUCT_ANCHORS, toolHref } from '../productLinks';
import {
	ApprovalBar,
	Avatar,
	BarChart,
	Card,
	KanbanBoard,
	MockButton,
	MockHead,
	MockList,
	MockTable,
	MockTabs,
	MockWindow,
	StatTile,
	Tag,
	type KanbanColumnData,
	type MockChrome,
	type MockNavItem,
	type Tone,
} from './venture/VentureUI';

/**
 * Redesign steps 2 and 4 (docs/LANDING_DASHBOARD_REDESIGN_STRATEGY.md): the
 * product sections. CRM, Money and the brain were new in step 2; Moil 360 and
 * Plan & research replaced the old Capabilities section in step 4.
 *
 * Copy: business.crm / money / brain / marketing / planning. Every claim there was
 * seen working in the live app; the eval evals/productSections.test.js keeps
 * the banned words out and the EN/ES shapes equal.
 *
 * Each product picture is a MockWindow (role="img" with one label), drawn with
 * the Venture layer in venture.css, never a screenshot of a real workspace.
 */

function Header({
	tag,
	headline,
	highlight,
	sub,
	id,
	more,
}: {
	tag: string;
	headline: string;
	highlight: string;
	sub: string;
	id: string;
	/** The product's own page (/products/*), linked under the sub line. */
	more?: { href: string; label: string };
}) {
	return (
		<header className="positioning__header">
			<div className="section-tag rv">{tag}</div>
			<h2 id={id} className="section-headline rv">
				{headline} <span className="business-accent-text">{highlight}</span>
			</h2>
			<p className="positioning__sub rv d1">{sub}</p>
			{more && (
				<a className="vx-more rv d1" href={more.href}>
					{more.label}
					<ArrowRight size={16} aria-hidden="true" />
				</a>
			)}
		</header>
	);
}

function Points({ items, icons }: { items: { title: string; desc: string }[]; icons: LucideIcon[] }) {
	return (
		<ul className="vx-points">
			{items.map((p, i) => {
				const Icon = icons[i % icons.length];
				return (
					<li key={p.title} className="vx-point rv">
						<span className="vx-point__icon" aria-hidden="true"><Icon size={18} /></span>
						<h3 className="vx-point__title">{p.title}</h3>
						<p className="vx-point__desc">{p.desc}</p>
					</li>
				);
			})}
		</ul>
	);
}

function SignupCta({ label, slot }: { label: string; slot: string }) {
	const { lang } = useLanguageContext();
	return (
		<a href={appendLangToUrl(getRegisterUrl(), lang)} className="vx-cta" data-signup-cta={slot}>
			{label}
		</a>
	);
}

/** The main Moil sidebar (Home, Co-founder, …), as the app draws it. */
type AppChrome = ReturnType<typeof useLanguageContext>['t']['business']['appChrome'];
export function coreNav(a: AppChrome, active: 'knows' | 'moil360' | 'businessPlan' | 'cofounder'): MockNavItem[] {
	return [
		{ label: a.home, icon: Home },
		{ label: a.cofounder, icon: MessagesSquare, active: active === 'cofounder' },
		{ label: a.knows, icon: Brain, active: active === 'knows' },
		{ label: a.did, icon: History },
		{ group: a.runBusiness },
		{ label: a.businessPlan, icon: FileText, active: active === 'businessPlan' },
		{ label: a.crm, icon: Users },
		{ label: a.money, icon: TrendingUp },
		{ label: a.routines, icon: Repeat },
		{ group: a.marketing },
		{ label: a.moil360, icon: Sparkles, active: active === 'moil360' },
		{ label: a.brandDna, icon: Palette },
		{ label: a.library, icon: FolderOpen },
	];
}
export const chromeOf = (a: AppChrome): MockChrome => ({ back: a.back, jumpTo: a.jumpTo });

/** The CRM's own sidebar, as the app draws it. Shared by CrmMock and the /products/crm tour. */
type CrmNavLabels = ReturnType<typeof useLanguageContext>['t']['business']['crm']['mock']['nav'];
export function crmNav(n: CrmNavLabels, active: 'deals' | 'contacts' | 'followUps'): MockNavItem[] {
	return [
		{ label: n.overview, icon: LayoutDashboard },
		{ label: n.analytics, icon: BarChart3 },
		{ group: n.people },
		{ label: n.contacts, icon: Users, active: active === 'contacts' },
		{ label: n.companies, icon: Building2 },
		{ group: n.pipeline },
		{ label: n.deals, icon: Briefcase, active: active === 'deals' },
		{ group: n.work },
		{ label: n.appointments, icon: CalendarDays },
		{ label: n.inbox, icon: Inbox },
		{ group: n.outreach },
		{ label: n.followUps, icon: Repeat, active: active === 'followUps' },
	];
}

/** Money's own sidebar, as the app draws it. Shared by MoneyMock and the /products/money tour. */
type MoneyNavLabels = ReturnType<typeof useLanguageContext>['t']['business']['money']['mock']['nav'];
export function moneyNav(n: MoneyNavLabels, active: 'overview' | 'invoices' | 'quotes' | 'transactions'): MockNavItem[] {
	return [
		{ label: n.overview, icon: LayoutDashboard, active: active === 'overview' },
		{ group: n.getPaid },
		{ label: n.invoices, icon: Receipt, active: active === 'invoices' },
		{ label: n.quotes, icon: FileText, active: active === 'quotes' },
		{ label: n.subscriptions, icon: Repeat },
		{ group: n.spend },
		{ label: n.bills, icon: Wallet },
		{ group: n.books },
		{ label: n.transactions, icon: CircleDollarSign, active: active === 'transactions' },
		{ label: n.reports, icon: BarChart3 },
	];
}

/* ------------------------------------------------------------------ */

/**
 * The CRM picture: the Deals board as the app draws it. Shared by the /business
 * CRM section and /products/crm, so the two can never show different products.
 */
export function CrmMock() {
	const { t } = useLanguageContext();
	const m = t.business.crm.mock;
	const a = t.business.appChrome;
	const columns: KanbanColumnData[] = m.columns.map((col) => ({
		name: col.name,
		tone: col.tone as Tone,
		count: col.count,
		sum: col.sum,
		cards: col.cards.map((card) => ({
			title: card.title,
			value: card.value,
			meta: card.meta,
			// The app's deal cards carry no tags and nothing is tilted: title,
			// value, a note and the owner. card.tags stays in the copy for now.
			owner: { initials: card.owner, tone: card.ownerTone as Tone },
		})),
	}));
	return (
		<MockWindow
			float
			label={m.label}
			crumb={m.crumb}
			app={a.crm}
			chrome={chromeOf(a)}
			nav={crmNav(m.nav, 'deals')}
		>
			<MockHead
				title={m.title}
				sub={m.sub}
				actions={<><MockButton icon={Sparkles}>{a.askMoil}</MockButton><MockButton>{m.stages}</MockButton><MockButton icon={Plus} primary>{m.newDeal}</MockButton></>}
			/>
			<div className="vx-toolbar">
				<MockTabs items={m.tabs} icons={[LayoutGrid, List]} />
				<span className="vx-muted vx-toolbar__sum">
					{m.open} <strong className="vx-num">{m.openValue}</strong> · {m.weighted} <strong className="vx-num">{m.weightedValue}</strong>
				</span>
			</div>
			<KanbanBoard columns={columns} />
		</MockWindow>
	);
}

export function CrmSection() {
	const { t, lang } = useLanguageContext();
	const c = t.business.crm;
	return (
		<section id={PRODUCT_ANCHORS.crm} className="vx-section" aria-labelledby="crm-heading">
			<div className="vx-section__inner">
				<Header id="crm-heading" tag={c.tag} headline={c.headline} highlight={c.headlineHighlight} sub={c.sub} more={{ href: toolHref('crm', lang), label: c.more }} />
				<div className="vx-section__visual rv d1">
					<CrmMock />
				</div>
				<Points items={c.points} icons={[Briefcase, Search, Repeat, CalendarDays, Inbox]} />
				<div className="vx-section__foot rv">
					<p className="vx-section__note">{c.footnote}</p>
					<SignupCta label={c.cta} slot="crm" />
				</div>
			</div>
		</section>
	);
}

/* ------------------------------------------------------------------ */

const MONEY_IN = [1850, 2400, 3100, 2650, 3900, 3300, 2800, 4150, 3600, 4400, 4980, 3915];
const MONEY_STAT_ICONS: LucideIcon[] = [Clock, AlertCircle, CircleDollarSign, Repeat];

/** The Money overview picture. Shared by the /business section and /products/money. */
export function MoneyMock() {
	const { t } = useLanguageContext();
	const m = t.business.money.mock;
	const a = t.business.appChrome;
	return (
		<MockWindow
			float
			label={m.label}
			crumb={m.crumb}
			app={a.money}
			chrome={chromeOf(a)}
			nav={moneyNav(m.nav, 'overview')}
		>
			<MockHead
				title={m.title}
				sub={m.sub}
				actions={<><MockButton icon={Sparkles}>{a.askMoil}</MockButton><MockButton icon={Upload}>{m.importStatement}</MockButton></>}
			/>
			<div className="vx-grid vx-grid--stats">
				{m.stats.map((s, i) => (
					<StatTile
						key={s.label}
						icon={MONEY_STAT_ICONS[i % MONEY_STAT_ICONS.length]}
						label={s.label}
						value={s.value}
						note={s.note || undefined}
						trend={s.trend ? { value: s.trend, dir: 'up' } : undefined}
					/>
				))}
			</div>
			<div className="vx-grid vx-grid--money">
				<Card title={m.chartTitle} sub={m.chartSub}>
					<BarChart
						data={m.months.map((label, i) => ({ label, short: m.monthsShort[i], value: MONEY_IN[i] }))}
						max={6000}
						ticks={['$6k', '$4.5k', '$3k', '$1.5k', '$0']}
						highlight={10}
						tip={{ label: m.tipLabel, value: m.tipValue }}
					/>
				</Card>
				<Card title={m.invoicesTitle} link={m.viewAll} flush>
					<MockTable
						cols="minmax(0,1.6fr) minmax(0,1fr) auto auto"
						colsSm="minmax(0,1fr) auto auto"
						head={[
							{ content: m.head.customer },
							{ content: m.head.due, optional: true },
							{ content: m.head.status },
							{ content: m.head.amount, kind: 'num' },
						]}
						rows={m.rows.map((r) => [
							{ content: <><Avatar initials={r.initials} tone={r.tone as Tone} />{r.customer}</>, kind: 'strong' },
							{ content: r.due, kind: 'muted', optional: true },
							{ content: <Tag tone={r.statusTone as Tone} dot={r.statusTone !== 'neutral'}>{r.status}</Tag> },
							{ content: r.amount, kind: 'num' },
						])}
					/>
				</Card>
			</div>
		</MockWindow>
	);
}

export function MoneySection() {
	const { t, lang } = useLanguageContext();
	const c = t.business.money;
	return (
		<section id={PRODUCT_ANCHORS.money} className="vx-section vx-section--alt" aria-labelledby="money-heading">
			<div className="vx-section__inner">
				<Header id="money-heading" tag={c.tag} headline={c.headline} highlight={c.headlineHighlight} sub={c.sub} more={{ href: toolHref('money', lang), label: c.more }} />
				<div className="vx-section__visual rv d1">
					<MoneyMock />
				</div>
				<Points items={c.points} icons={[Receipt, CreditCard, Wallet, Download]} />
				<div className="vx-rule rv">
					<span className="vx-rule__icon" aria-hidden="true"><Lock size={18} /></span>
					<p>
						<strong>{c.rule}</strong> {c.ruleNote}
					</p>
					<SignupCta label={c.cta} slot="money" />
				</div>
			</div>
		</section>
	);
}

/* ------------------------------------------------------------------ */

export function BrainSection() {
	const { t } = useLanguageContext();
	const c = t.business.brain;
	const m = c.mock;
	const a = t.business.appChrome;
	return (
		<section id="brain" className="vx-section" aria-labelledby="brain-heading">
			<div className="vx-section__inner">
				<Header id="brain-heading" tag={c.tag} headline={c.headline} highlight={c.headlineHighlight} sub={c.sub} />
				<div className="vx-section__visual rv d1">
					<MockWindow float label={m.label} crumb={a.home} nav={coreNav(a, 'knows')}>
						<div className="vx-grid vx-grid--2">
							<Card title={m.knowsTitle} sub={m.knowsSub}>
								<MockList
									items={m.facts.map((f) => ({ icon: Brain, title: f.title, sub: f.sub, meta: <Tag tone="purple">{f.source}</Tag> }))}
								/>
							</Card>
							<Card title={m.didTitle} link={m.didLink}>
								<MockList
									items={m.did.map((d, i) => ({ icon: [Mail, Receipt, Send][i % 3], title: d.title, sub: d.sub, meta: d.meta }))}
								/>
							</Card>
						</div>
						<ApprovalBar title={m.routineTitle} note={m.routineNote} actions={<MockButton primary>{m.routineAction}</MockButton>} />
					</MockWindow>
				</div>
				<Points items={c.panels} icons={[Brain, History, Repeat]} />
				<div className="vx-section__foot vx-section__foot--end rv">
					<SignupCta label={c.cta} slot="brain" />
				</div>
			</div>
		</section>
	);
}

/* ------------------------------------------------------------------ */

/** Brand swatches in the Brand DNA card. Invented brand, not a customer's. */
const BRAND_SWATCHES = ['#1F3A5F', '#E07A3F', '#F4EDE2', '#2E2E2E'];

/** The Moil 360 week picture. Shared by the /business section and /products/moil-360. */
export function Moil360Mock() {
	const { t } = useLanguageContext();
	const m = t.business.marketing.mock;
	const a = t.business.appChrome;
	return (
		<MockWindow float label={m.label} crumb={a.moil360} nav={coreNav(a, 'moil360')}>
			<MockHead title={m.title} sub={m.sub} actions={<MockButton icon={Check} primary>{m.approveAll}</MockButton>} />
			<div className="vx-grid vx-grid--money">
				<Card flush>
					<MockTable
						cols="56px minmax(0,1fr) auto auto"
						colsSm="44px minmax(0,1fr) auto"
						head={[]}
						rows={m.days.map((d) => [
							{ content: d.day, kind: 'muted' },
							{ content: <span className="vx-trunc">{d.topic}</span>, kind: d.status ? 'strong' : 'muted' },
							{ content: d.type, kind: 'muted', optional: true },
							{ content: d.status ? <Tag tone={d.tone as Tone} dot>{d.status}</Tag> : '' },
						])}
					/>
				</Card>
				<Card title={m.brandTitle} sub={m.brandSub}>
					<div className="vx-brand">
						<span className="vx-brand__label">{m.colours}</span>
						<span className="vx-swatches">
							{BRAND_SWATCHES.map((hex) => <i key={hex} style={{ background: hex }} />)}
						</span>
						<span className="vx-brand__label">{m.fonts}</span>
						<span className="vx-brand__value">{m.fontsValue}</span>
						<span className="vx-brand__label">{m.voice}</span>
						<span className="vx-brand__value">{m.voiceValue}</span>
					</div>
				</Card>
			</div>
		</MockWindow>
	);
}

export function Moil360Section() {
	const { t, lang } = useLanguageContext();
	const c = t.business.marketing;
	return (
		<section id={PRODUCT_ANCHORS.moil360} className="vx-section vx-section--alt" aria-labelledby="moil360-heading">
			<div className="vx-section__inner">
				<Header id="moil360-heading" tag={c.tag} headline={c.headline} highlight={c.headlineHighlight} sub={c.sub} more={{ href: toolHref('moil360', lang), label: c.more }} />
				<div className="vx-section__visual rv d1">
					<Moil360Mock />
				</div>
				<Points items={c.points} icons={[Palette, CalendarDays, Send, FolderOpen]} />
				<div className="vx-section__foot vx-section__foot--end rv">
					<SignupCta label={c.cta} slot="moil360" />
				</div>
			</div>
		</section>
	);
}

/* ------------------------------------------------------------------ */

/**
 * The Business plans picture, drawn from the live page (employer-beta,
 * /employer/business-plan, 2026-12-02): a plan card saved as a version with
 * its research, the actions to view the insights and download the plan, and
 * the sections the plan covers. The business is invented.
 */
export function PlanMock() {
	const { t } = useLanguageContext();
	const m = t.business.planning.mock;
	const a = t.business.appChrome;
	return (
		<MockWindow float label={m.label} crumb={a.businessPlan} nav={coreNav(a, 'businessPlan')}>
			<MockHead title={m.title} sub={m.sub} actions={<MockButton icon={Plus} primary>{m.create}</MockButton>} />
			<div className="vx-grid vx-grid--money">
				<Card title={m.researchTitle} sub={m.researchSub}>
					<div className="vx-plan">
						<div className="vx-plan__biz">
							<Avatar initials={m.initials} tone="purple" />
							<div className="vx-plan__name">
								<strong>{m.business}</strong>
								<span className="vx-muted">{m.kind}</span>
							</div>
							<span className="vx-plan__tags">
								<Tag>{m.version}</Tag>
								<Tag tone="green" dot>{m.current}</Tag>
							</span>
						</div>
						<MockList
							items={m.insights.map((ins, i) => ({
								icon: [TrendingUp, Users, Search, BarChart3][i % 4],
								title: ins.title,
								sub: ins.sub,
							}))}
						/>
						<div className="vx-plan__actions">
							<MockButton icon={Sparkles}>{m.viewInsights}</MockButton>
							<MockButton icon={Download} primary>{m.download}</MockButton>
						</div>
					</div>
				</Card>
				<Card title={m.sectionsTitle} sub={m.sectionsSub}>
					<ul className="vx-checks">
						{m.sections.map((sec) => (
							<li key={sec}>
								<span className="vx-checks__mark" aria-hidden="true"><Check size={12} strokeWidth={3} /></span>
								{sec}
							</li>
						))}
					</ul>
				</Card>
			</div>
		</MockWindow>
	);
}

/**
 * An example business plan, as Moil shows it once it is written: the plan's
 * own sidebar (the sections of the app's Market Insights pages: overview,
 * model, market, competition, financials), the overview with an executive
 * summary, market size and three years of projections, and the download
 * button. The business and every figure are invented. Shared by the /business
 * plan section and /products/business-plan.
 */
export function PlanDocMock() {
	const { t } = useLanguageContext();
	const m = t.business.planning.example;
	const a = t.business.appChrome;
	return (
		<MockWindow
			float
			label={m.label}
			crumb={a.businessPlan}
			app={m.business}
			chrome={{ back: m.back, jumpTo: a.jumpTo }}
			nav={[
				{ group: m.navGroup },
				{ label: m.nav.overview, icon: LayoutDashboard, active: true },
				{ label: m.nav.model, icon: Briefcase },
				{ label: m.nav.market, icon: Users },
				{ label: m.nav.competition, icon: Target },
				{ label: m.nav.financials, icon: TrendingUp },
			]}
		>
			<MockHead
				title={m.title}
				sub={m.sub}
				actions={<><MockButton icon={Sparkles}>{a.askMoil}</MockButton><MockButton icon={Download} primary>{m.download}</MockButton></>}
			/>
			<div className="vx-doc">
				<div className="vx-doc__facts">
					{m.facts.map((f) => (
						<div key={f.label} className="vx-doc__fact">
							<span>{f.label}</span>
							<strong>{f.value}</strong>
						</div>
					))}
				</div>
				<div className="vx-grid vx-grid--money">
					<Card title={m.summaryTitle} sub={m.summarySub}>
						<p className="vx-doc__text">{m.summary}</p>
						<div className="vx-tags">
							<Tag>{m.version}</Tag>
							<Tag tone="green" dot>{m.current}</Tag>
						</div>
					</Card>
					<Card title={m.marketTitle} sub={m.marketSub}>
						<ul className="vx-funnel">
							{m.market.map((row, i) => (
								<li key={row.label} className="vx-funnel__row" style={{ '--vx-w': `${[100, 66, 36][i] ?? 30}%` } as CSSProperties}>
									<span className="vx-funnel__bar">
										<b>{row.label}</b>
										<span className="vx-num">{row.value}</span>
									</span>
									<span className="vx-funnel__note">{row.note}</span>
								</li>
							))}
						</ul>
					</Card>
				</div>
				<Card title={m.projectionsTitle} sub={m.projectionsSub} flush>
					<MockTable
						cols="minmax(0,1.3fr) repeat(3, minmax(0,1fr))"
						head={[{ content: '' }, ...m.years.map((y) => ({ content: y, kind: 'num' as const }))]}
						rows={m.rows.map((r) => [
							{ content: r.label, kind: 'strong' as const },
							...r.values.map((v) => ({ content: v, kind: 'num' as const })),
						])}
					/>
				</Card>
			</div>
		</MockWindow>
	);
}

export function PlanSection() {
	const { t, lang } = useLanguageContext();
	const c = t.business.planning;
	return (
		<section id={PRODUCT_ANCHORS.businessPlan} className="vx-section" aria-labelledby="plan-heading">
			<div className="vx-section__inner">
				<Header id="plan-heading" tag={c.tag} headline={c.headline} highlight={c.headlineHighlight} sub={c.sub} more={{ href: toolHref('businessPlan', lang), label: c.more }} />
				<div className="vx-section__visual rv d1">
					<PlanDocMock />
					<p className="vx-section__caption">{c.example.caption}</p>
				</div>
				<Points items={c.points} icons={[Search, FileText, GraduationCap]} />
				<div className="vx-section__foot vx-section__foot--end rv">
					<SignupCta label={c.cta} slot="plan" />
				</div>
			</div>
		</section>
	);
}
