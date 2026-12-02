'use client';

import { useId, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
	ArrowDownLeft,
	ArrowUpRight,
	BarChart3,
	Briefcase,
	CalendarDays,
	Download,
	FileText,
	LayoutDashboard,
	Lightbulb,
	Mail,
	MapPin,
	Plus,
	Search,
	Send,
	Sparkles,
	Target,
	TrendingUp,
	Upload,
	Users,
} from 'lucide-react';
import { useLanguageContext } from '../../../src/common/components/I18nProvider';
import { chromeOf, coreNav, crmNav, moneyNav, PlanDocMock } from '../business/components/ProductSections';
import {
	ApprovalBar,
	Avatar,
	BarChart,
	Card,
	MockButton,
	MockHead,
	MockList,
	MockTable,
	MockTabs,
	MockWindow,
	Tag,
	type MockNavItem,
	type Tone,
} from '../business/components/venture/VentureUI';
import type { CrmTourMock, Moil360TourMock, MoneyTourMock, PlanTourMock, ToolId, ToolPageCopy } from './toolPageTypes';

/**
 * "A look inside": more screens of one product, a tab each, under the agent
 * section of /products/*. Same rules as every mock (VentureUI.tsx): a picture
 * of the live app's look, role="img" with one label, spans for buttons, and
 * every name and figure invented. The words come from toolPagesEn/Es.ts; the
 * app chrome (sidebars) from the translation table, so the twin pages read
 * their own language.
 */

type Tour = ToolPageCopy['tour'];

/* ------------------------------------------------------------------ */
/* CRM                                                                 */
/* ------------------------------------------------------------------ */

function CrmLeads({ m }: { m: CrmTourMock['leads'] }) {
	const { t } = useLanguageContext();
	const a = t.business.appChrome;
	return (
		<MockWindow float label={m.label} crumb={a.crm} app={a.crm} chrome={chromeOf(a)} nav={crmNav(t.business.crm.mock.nav, 'contacts')}>
			<MockHead title={m.title} sub={m.sub} actions={<MockButton icon={Sparkles}>{a.askMoil}</MockButton>} />
			<div className="vx-search">
				<span className="vx-search__field">
					<Search aria-hidden="true" />
					<span>{m.query}</span>
				</span>
				{m.filters.map((f) => (
					<span key={f} className="vx-search__chip">
						<MapPin aria-hidden="true" />
						{f}
					</span>
				))}
			</div>
			<Card flush>
				<MockTable
					cols="minmax(0,1.5fr) minmax(0,1.1fr) minmax(0,0.9fr) auto"
					colsSm="minmax(0,1fr) auto"
					head={[
						{ content: m.head.business },
						{ content: m.head.kind, optional: true },
						{ content: m.head.city, optional: true },
						{ content: '' },
					]}
					rows={m.rows.map((r) => [
						{ content: <><Avatar initials={initials(r.business)} />{r.business}</>, kind: 'strong' },
						{ content: r.kind, kind: 'muted', optional: true },
						{ content: r.city, kind: 'muted', optional: true },
						{ content: <MockButton icon={Plus}>{m.add}</MockButton> },
					])}
				/>
			</Card>
			<p className="vx-footnote">{m.note}</p>
		</MockWindow>
	);
}

function CrmSequence({ m }: { m: CrmTourMock['sequence'] }) {
	const { t } = useLanguageContext();
	const a = t.business.appChrome;
	return (
		<MockWindow float label={m.label} crumb={a.crm} app={a.crm} chrome={chromeOf(a)} nav={crmNav(t.business.crm.mock.nav, 'followUps')}>
			<MockHead title={m.title} sub={m.sub} actions={<Tag tone="green" dot>{m.status}</Tag>} />
			<div className="vx-grid vx-grid--money">
				<Card title={m.stepsTitle}>
					<MockList items={m.steps.map((s) => ({ icon: Mail, title: s.title, sub: s.sub, meta: s.meta }))} />
				</Card>
				<Card title={m.statsTitle}>
					<div className="vx-kv">
						{m.stats.map((s) => (
							<FragmentKV key={s.label} label={s.label} value={<span className="vx-num">{s.value}</span>} />
						))}
					</div>
				</Card>
			</div>
			<ApprovalBar title={m.approve.title} note={m.approve.note} actions={<MockButton primary>{m.approve.action}</MockButton>} />
		</MockWindow>
	);
}

function CrmContact({ m }: { m: CrmTourMock['contact'] }) {
	const { t } = useLanguageContext();
	const a = t.business.appChrome;
	return (
		<MockWindow float label={m.label} crumb={a.crm} app={a.crm} chrome={chromeOf(a)} nav={crmNav(t.business.crm.mock.nav, 'contacts')}>
			<div className="vx-person">
				<span className="vx-person__avatar">{m.initials}</span>
				<div className="vx-person__name">
					<strong>{m.name}</strong>
					<span>{m.role}</span>
				</div>
				<span className="vx-head__actions">
					<MockButton icon={Sparkles}>{a.askMoil}</MockButton>
					<MockButton icon={Mail} primary>{m.email}</MockButton>
				</span>
			</div>
			<div className="vx-grid vx-grid--money">
				<Card title={m.activityTitle}>
					<MockList items={m.activity.map((s, i) => ({ icon: [FileText, CalendarDays, Mail, Search][i % 4], title: s.title, sub: s.sub, meta: s.meta }))} />
				</Card>
				<Card title={m.detailsTitle}>
					<div className="vx-kv">
						{m.details.map((d) => (
							<FragmentKV key={d.label} label={d.label} value={d.value} />
						))}
						<FragmentKV label={t.business.crm.mock.nav.pipeline} value={<Tag tone="green" dot>{m.stage}</Tag>} />
					</div>
				</Card>
			</div>
		</MockWindow>
	);
}

/* ------------------------------------------------------------------ */
/* Money                                                               */
/* ------------------------------------------------------------------ */

function MoneyInvoice({ m }: { m: MoneyTourMock['invoice'] }) {
	const { t } = useLanguageContext();
	const a = t.business.appChrome;
	return (
		<MockWindow float label={m.label} crumb={a.money} app={a.money} chrome={chromeOf(a)} nav={moneyNav(t.business.money.mock.nav, 'invoices')}>
			<MockHead
				title={m.number}
				sub={m.sub}
				actions={<><MockButton icon={Download}>{m.download}</MockButton><MockButton icon={Send} primary>{m.send}</MockButton></>}
			/>
			<div className="vx-paper">
				<div className="vx-paper__parties">
					{[m.from, m.to].map((p) => (
						<div key={p.label}>
							<span className="vx-paper__label">{p.label}</span>
							<strong>{p.name}</strong>
							{p.lines.map((l) => <span key={l}>{l}</span>)}
						</div>
					))}
					<Tag dot>{m.status}</Tag>
				</div>
				<MockTable
					cols="minmax(0,2fr) minmax(0,0.5fr) minmax(0,0.8fr) minmax(0,0.8fr)"
					colsSm="minmax(0,1fr) auto"
					head={[
						{ content: m.head.item },
						{ content: m.head.qty, kind: 'num', optional: true },
						{ content: m.head.rate, kind: 'num', optional: true },
						{ content: m.head.amount, kind: 'num' },
					]}
					rows={m.lines.map((l) => [
						{ content: l.item, kind: 'strong' },
						{ content: l.qty, kind: 'num', optional: true },
						{ content: l.rate, kind: 'num', optional: true },
						{ content: l.amount, kind: 'num' },
					])}
				/>
				<div className="vx-paper__total">
					<span>{m.due}</span>
					<span>
						{m.totalLabel} <strong className="vx-num">{m.total}</strong>
					</span>
				</div>
			</div>
			<ApprovalBar title={m.approve.title} note={m.approve.note} actions={<MockButton icon={Send} primary>{m.send}</MockButton>} />
		</MockWindow>
	);
}

function MoneyQuotes({ m }: { m: MoneyTourMock['quotes'] }) {
	const { t } = useLanguageContext();
	const a = t.business.appChrome;
	return (
		<MockWindow float label={m.label} crumb={a.money} app={a.money} chrome={chromeOf(a)} nav={moneyNav(t.business.money.mock.nav, 'quotes')}>
			<MockHead title={m.title} sub={m.sub} actions={<><MockButton icon={Sparkles}>{a.askMoil}</MockButton><MockButton icon={Plus} primary>{m.newQuote}</MockButton></>} />
			<div className="vx-toolbar">
				<MockTabs items={m.tabs} />
			</div>
			<Card flush>
				<MockTable
					cols="minmax(0,1.7fr) minmax(0,0.8fr) auto minmax(0,0.8fr)"
					colsSm="minmax(0,1fr) auto auto"
					head={[
						{ content: m.head.customer },
						{ content: m.head.number, optional: true },
						{ content: m.head.status },
						{ content: m.head.amount, kind: 'num' },
					]}
					rows={m.rows.map((r) => [
						{ content: <><Avatar initials={r.initials} />{r.customer}</>, kind: 'strong' },
						{ content: r.number, kind: 'muted', optional: true },
						{ content: <Tag tone={r.tone as Tone} dot={r.tone !== 'neutral'}>{r.status}</Tag> },
						{ content: r.amount, kind: 'num' },
					])}
				/>
			</Card>
		</MockWindow>
	);
}

function MoneyBooks({ m }: { m: MoneyTourMock['books'] }) {
	const { t } = useLanguageContext();
	const a = t.business.appChrome;
	return (
		<MockWindow float label={m.label} crumb={a.money} app={a.money} chrome={chromeOf(a)} nav={moneyNav(t.business.money.mock.nav, 'transactions')}>
			<MockHead title={m.title} sub={m.sub} actions={<MockButton icon={Upload}>{m.importLabel}</MockButton>} />
			<Card flush>
				<MockTable
					cols="minmax(0,0.6fr) minmax(0,1.6fr) minmax(0,0.9fr) minmax(0,0.8fr)"
					colsSm="minmax(0,1fr) auto"
					head={[
						{ content: m.head.date, optional: true },
						{ content: m.head.description },
						{ content: m.head.category, optional: true },
						{ content: m.head.amount, kind: 'num' },
					]}
					rows={m.rows.map((r) => [
						{ content: r.date, kind: 'muted', optional: true },
						{
							content: (
								<>
									<span className={r.incoming ? 'vx-flowicon vx-flowicon--in' : 'vx-flowicon'} aria-hidden="true">
										{r.incoming ? <ArrowDownLeft /> : <ArrowUpRight />}
									</span>
									{r.description}
								</>
							),
							kind: 'strong',
						},
						{ content: <Tag tone={r.incoming ? 'green' : 'neutral'}>{r.category}</Tag>, optional: true },
						{ content: r.amount, kind: 'num' },
					])}
				/>
			</Card>
			<ApprovalBar title={m.approve.title} note={m.approve.note} actions={<MockButton primary>{m.approve.action}</MockButton>} />
		</MockWindow>
	);
}

/* ------------------------------------------------------------------ */
/* Business plan                                                       */
/* ------------------------------------------------------------------ */

function usePlanNav(active: 'market' | 'financials'): { nav: MockNavItem[]; back: string; business: string } {
	const { t } = useLanguageContext();
	const e = t.business.planning.example;
	return {
		back: e.back,
		business: e.business,
		nav: [
			{ group: e.navGroup },
			{ label: e.nav.overview, icon: LayoutDashboard },
			{ label: e.nav.model, icon: Briefcase },
			{ label: e.nav.market, icon: Users, active: active === 'market' },
			{ label: e.nav.competition, icon: Target },
			{ label: e.nav.financials, icon: TrendingUp, active: active === 'financials' },
		],
	};
}

function PlanMarket({ m }: { m: PlanTourMock['market'] }) {
	const { t } = useLanguageContext();
	const a = t.business.appChrome;
	const plan = usePlanNav('market');
	return (
		<MockWindow float label={m.label} crumb={a.businessPlan} app={plan.business} chrome={{ back: plan.back, jumpTo: a.jumpTo }} nav={plan.nav}>
			<MockHead title={m.title} sub={m.sub} actions={<MockButton icon={Sparkles}>{a.askMoil}</MockButton>} />
			<div className="vx-grid vx-grid--money">
				<Card title={m.personasTitle}>
					<MockList items={m.personas.map((p) => ({ icon: Users, title: p.title, sub: p.sub }))} />
				</Card>
				<Card title={m.trendsTitle}>
					<MockList items={m.trends.map((p) => ({ icon: Lightbulb, title: p.title, sub: p.sub }))} />
				</Card>
			</div>
			<Card title={m.competitorsTitle} flush>
				<MockTable
					cols="minmax(0,1.1fr) minmax(0,1.6fr) minmax(0,0.6fr) auto"
					colsSm="minmax(0,1fr) auto"
					head={[
						{ content: m.head.name },
						{ content: m.head.strengths, optional: true },
						{ content: m.head.pricing, optional: true },
						{ content: m.head.share },
					]}
					rows={m.competitors.map((c) => [
						{ content: c.name, kind: 'strong' },
						{ content: c.strengths, kind: 'muted', optional: true },
						{ content: c.pricing, kind: 'muted', optional: true },
						{ content: <Tag tone="purple">{c.share}</Tag> },
					])}
				/>
			</Card>
		</MockWindow>
	);
}

function PlanFinancials({ m }: { m: PlanTourMock['financials'] }) {
	const { t } = useLanguageContext();
	const a = t.business.appChrome;
	const plan = usePlanNav('financials');
	return (
		<MockWindow float label={m.label} crumb={a.businessPlan} app={plan.business} chrome={{ back: plan.back, jumpTo: a.jumpTo }} nav={plan.nav}>
			<MockHead title={m.title} sub={m.sub} actions={<MockButton icon={Sparkles}>{a.askMoil}</MockButton>} />
			<div className="vx-grid vx-grid--money">
				<Card title={m.chartTitle} sub={m.chartSub}>
					<BarChart data={m.bars} max={800} ticks={m.ticks} highlight={m.bars.length - 1} accent="brand" height={150} />
				</Card>
				<Card title={m.startupTitle}>
					<div className="vx-kv">
						{m.startup.map((s) => (
							<FragmentKV key={s.label} label={s.label} value={<span className="vx-num">{s.value}</span>} />
						))}
						<FragmentKV label={<strong>{m.totalLabel}</strong>} value={<strong className="vx-num">{m.total}</strong>} />
					</div>
				</Card>
			</div>
			<Card title={m.milestonesTitle}>
				<ol className="vx-steps4">
					{m.milestones.map((s) => (
						<li key={s.label}>
							<span>{s.label}</span>
							<strong>{s.text}</strong>
						</li>
					))}
				</ol>
			</Card>
		</MockWindow>
	);
}

/* ------------------------------------------------------------------ */
/* Moil 360                                                            */
/* ------------------------------------------------------------------ */

function M360Post({ m }: { m: Moil360TourMock['post'] }) {
	const { t } = useLanguageContext();
	const a = t.business.appChrome;
	return (
		<MockWindow float label={m.label} crumb={a.moil360} nav={coreNav(a, 'moil360')}>
			<MockHead title={m.title} sub={m.sub} actions={<><MockButton>{m.edit}</MockButton><MockButton primary>{m.approve}</MockButton></>} />
			<div className="vx-grid vx-grid--post">
				<div className="vx-post">
					<div className="vx-post__head">
						<span className="vx-post__logo">{initials(m.business)}</span>
						<span>
							<strong>{m.business}</strong>
							<small>{m.place}</small>
						</span>
					</div>
					<div className="vx-post__art">
						<span className="vx-post__kicker">{m.kicker}</span>
						<span className="vx-post__headline">{m.headline}</span>
						<span className="vx-post__dots" aria-hidden="true"><i /><i /><i /></span>
					</div>
					<p className="vx-post__caption">{m.caption}</p>
					<p className="vx-post__tags">{m.tags}</p>
				</div>
				<Card title={m.whyTitle}>
					<div className="vx-kv">
						{m.why.map((w) => (
							<FragmentKV key={w.label} label={w.label} value={w.value} />
						))}
					</div>
				</Card>
			</div>
		</MockWindow>
	);
}

function M360Month({ m }: { m: Moil360TourMock['month'] }) {
	const { t } = useLanguageContext();
	const a = t.business.appChrome;
	const byDay = new Map(m.posts.map((p) => [p.day, p]));
	const cells: ReactNode[] = [];
	for (let i = 0; i < m.offset; i++) cells.push(<span key={`e${i}`} className="vx-cal__day vx-cal__day--empty" />);
	for (let d = 1; d <= m.days; d++) {
		const post = byDay.get(d);
		cells.push(
			<span key={d} className="vx-cal__day">
				<span className="vx-cal__num">{d}</span>
				{post && (
					<span className={`vx-cal__post vx-cal__post--${post.tone}`}>
						<span className="vx-cal__title">{post.title}</span>
					</span>
				)}
			</span>,
		);
	}
	// Fill the last week, so the grid ends on a full row.
	for (let i = 0; (m.offset + m.days + i) % 7 !== 0; i++) cells.push(<span key={`t${i}`} className="vx-cal__day vx-cal__day--empty" />);
	return (
		<MockWindow float label={m.label} crumb={a.moil360} nav={coreNav(a, 'moil360')}>
			<MockHead title={m.title} sub={m.sub} actions={<MockButton primary>{m.approve}</MockButton>} />
			<div className="vx-cal">
				{m.weekdays.map((w) => (
					<span key={w} className="vx-cal__wd">{w}</span>
				))}
				{cells}
			</div>
			<div className="vx-cal__legend">
				{m.legend.map((l) => (
					<Tag key={l.label} tone={l.tone} dot>{l.label}</Tag>
				))}
			</div>
		</MockWindow>
	);
}

function M360Brand({ m }: { m: Moil360TourMock['brand'] }) {
	const { t } = useLanguageContext();
	const a = t.business.appChrome;
	const nav = coreNav(a, 'moil360').map((item) => ('label' in item ? { ...item, active: item.label === a.brandDna } : item));
	return (
		<MockWindow float label={m.label} crumb={a.brandDna} nav={nav}>
			<MockHead title={m.title} sub={m.sub} actions={<MockButton icon={Sparkles}>{a.askMoil}</MockButton>} />
			<div className="vx-grid vx-grid--3">
				<Card title={m.logoTitle}>
					<div className="vx-dna__logo">{m.initials}</div>
					<div className="vx-dna__swatches" aria-hidden="true">
						{m.colours.map((c) => (
							<span key={c.hex}>
								<i style={{ background: c.hex } as CSSProperties} />
								<small>{c.name}</small>
							</span>
						))}
					</div>
				</Card>
				<Card title={m.fontsTitle}>
					<div className="vx-dna__fonts">
						{m.fonts.map((f, i) => (
							<span key={f.name} className={i === 1 ? 'vx-dna__font vx-dna__font--serif' : 'vx-dna__font'}>
								<b>Aa</b>
								<span>
									<strong>{f.name}</strong>
									<small>{f.use}</small>
								</span>
							</span>
						))}
					</div>
				</Card>
				<Card title={m.voiceTitle}>
					<p className="vx-doc__text">{m.voice}</p>
					<div className="vx-kv vx-kv--stack">
						<FragmentKV label={m.useTitle} value={<span className="vx-tags">{m.use.map((w) => <Tag key={w} tone="green">{w}</Tag>)}</span>} />
						<FragmentKV label={m.avoidTitle} value={<span className="vx-tags">{m.avoid.map((w) => <Tag key={w} tone="red">{w}</Tag>)}</span>} />
					</div>
				</Card>
			</div>
		</MockWindow>
	);
}

/* ------------------------------------------------------------------ */

function FragmentKV({ label, value }: { label: ReactNode; value: ReactNode }) {
	return (
		<>
			<span className="vx-kv__label">{label}</span>
			<span className="vx-kv__value">{value}</span>
		</>
	);
}

function initials(name: string) {
	return name
		.split(/\s+/)
		.filter((w) => /^[A-Za-zÁÉÍÓÚÑáéíóúñ]/.test(w))
		.slice(0, 2)
		.map((w) => w[0]!.toUpperCase())
		.join('');
}

const TAB_ICONS: Record<ToolId, LucideIcon[]> = {
	crm: [Search, Mail, Users],
	money: [FileText, BarChart3, ArrowDownLeft],
	businessPlan: [LayoutDashboard, Users, TrendingUp],
	moil360: [Send, CalendarDays, Sparkles],
};

function views(tool: ToolId, mock: unknown): ReactNode[] {
	if (tool === 'crm') {
		const m = mock as CrmTourMock;
		return [<CrmLeads key="a" m={m.leads} />, <CrmSequence key="b" m={m.sequence} />, <CrmContact key="c" m={m.contact} />];
	}
	if (tool === 'money') {
		const m = mock as MoneyTourMock;
		return [<MoneyInvoice key="a" m={m.invoice} />, <MoneyQuotes key="b" m={m.quotes} />, <MoneyBooks key="c" m={m.books} />];
	}
	if (tool === 'businessPlan') {
		const m = mock as PlanTourMock;
		return [<PlanDocMock key="a" />, <PlanMarket key="b" m={m.market} />, <PlanFinancials key="c" m={m.financials} />];
	}
	const m = mock as Moil360TourMock;
	return [<M360Post key="a" m={m.post} />, <M360Month key="b" m={m.month} />, <M360Brand key="c" m={m.brand} />];
}

/**
 * The tabs and the picture. Every view is in the HTML (the inactive ones are
 * `hidden`), so switching is instant and nothing loads late.
 */
export function ToolTour({ tool, tour, tabsLabel }: { tool: ToolId; tour: Tour; tabsLabel: string }) {
	const [active, setActive] = useState(0);
	const base = useId();
	const panels = views(tool, tour.mock);
	const icons = TAB_ICONS[tool];
	const current = tour.views[active];
	return (
		<div className="tp-tour">
			<div className="tp-tour__tabs" role="tablist" aria-label={tabsLabel}>
				{tour.views.map((v, i) => {
					const TabIcon = icons[i % icons.length];
					return (
						<button
							key={v.tab}
							type="button"
							role="tab"
							id={`${base}-tab-${i}`}
							aria-selected={i === active}
							aria-controls={`${base}-panel-${i}`}
							tabIndex={i === active ? 0 : -1}
							className={i === active ? 'tp-tour__tab tp-tour__tab--active' : 'tp-tour__tab'}
							onClick={() => setActive(i)}
							onKeyDown={(e) => {
								if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
								e.preventDefault();
								const next = (i + (e.key === 'ArrowRight' ? 1 : tour.views.length - 1)) % tour.views.length;
								setActive(next);
								document.getElementById(`${base}-tab-${next}`)?.focus();
							}}
						>
							<TabIcon size={16} aria-hidden="true" />
							{v.tab}
						</button>
					);
				})}
			</div>
			<div className="tp-tour__stage">
				{panels.map((panel, i) => (
					<div key={i} role="tabpanel" id={`${base}-panel-${i}`} aria-labelledby={`${base}-tab-${i}`} hidden={i !== active} className="tp-tour__panel">
						{panel}
					</div>
				))}
			</div>
			<div className="tp-tour__caption" aria-live="polite">
				<h3>{current.title}</h3>
				<p>{current.desc}</p>
			</div>
		</div>
	);
}
