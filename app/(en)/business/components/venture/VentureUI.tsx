/**
 * Mock product UI for the /business redesign: a picture of the Moil app.
 *
 * These render the Moil app (CRM, Money, Home, Moil 360) in HTML so it stays
 * sharp, follows light/dark, and can be translated. They copy the LIVE APP's
 * look (employer-beta, 2026-12-02): Inter, black text, 4px corners, a grey
 * sidebar whose current item is orange, black-outlined buttons with a purple
 * primary, purple charts, and the top bar with the Moil logo, PRO and an
 * orange breadcrumb. Layout patterns only came from the Figma kit; colours and
 * type are Moil's. Styles: ../../venture.css.
 *
 * Rules:
 * - Server components only. No state, no handlers: nothing here is a control.
 *   Buttons inside a mock are spans (`MockButton`), never <button>.
 * - `MockWindow` is the single accessible name for a whole mock (role="img" +
 *   aria-label), so a screen reader hears one description, not 60 cells.
 * - Names, amounts and companies in mocks are invented. Never copy a real
 *   workspace's contacts, inbox, facts or invoices onto the site.
 */
import type { CSSProperties, ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { ArrowLeft, Bell, ChevronRight, Moon, Plus, Search, TrendingDown, TrendingUp } from 'lucide-react';

export type Tone = 'neutral' | 'orange' | 'blue' | 'green' | 'purple' | 'red';

const toneClass = (base: string, tone: Tone = 'neutral') =>
	tone === 'neutral' ? base : `${base} ${base}--${tone}`;

/** The logo the app shows top left (same file as the site nav). */
const MOIL_LOGO = 'https://res.cloudinary.com/drlcisipo/image/upload/f_auto,q_auto,w_138/v1705704261/Website%20images/logo_gox0fw.png';

/* ------------------------------------------------------------------ */
/* Window                                                              */
/* ------------------------------------------------------------------ */

export type MockNavItem = { label: string; icon?: LucideIcon; active?: boolean } | { group: string };

/** Words the app chrome shows, passed in so the Spanish page reads Spanish. */
export type MockChrome = { back: string; jumpTo: string };

export function MockWindow({
	label,
	crumb,
	app,
	chrome,
	nav,
	float = false,
	className,
	children,
}: {
	/** What the mock shows, for assistive tech. Required: role="img" needs a name. */
	label: string;
	/** The orange breadcrumb after the logo, e.g. "CRM". */
	crumb?: string;
	/** Sidebar title for an app's own sidebar (CRM, Money). Omit for the main Moil sidebar. */
	app?: string;
	/** Sidebar words: the back link and the Jump to box. Needed with `app`. */
	chrome?: MockChrome;
	/** Sidebar items. Omit for a window with no sidebar. Hidden under 680px. */
	nav?: MockNavItem[];
	float?: boolean;
	className?: string;
	children: ReactNode;
}) {
	return (
		<div
			role="img"
			aria-label={label}
			className={['vx', 'vx-window', float && 'vx-window--float', className].filter(Boolean).join(' ')}
		>
			<div className="vx-window__bar">
				{/* eslint-disable-next-line @next/next/no-img-element -- a 69px logo inside a picture */}
				<img className="vx-window__logo" src={MOIL_LOGO} alt="" width={69} height={22} loading="lazy" />
				<span className="vx-window__plan">PRO</span>
				{crumb && (
					<span className="vx-window__crumb">
						<span className="vx-window__crumb-sep">/</span>
						<span>{crumb}</span>
					</span>
				)}
				<span className="vx-window__tools" aria-hidden="true">
					<span className="vx-window__tool"><Bell /></span>
					<span className="vx-window__tool"><Moon /></span>
					<span className="vx-window__me">B</span>
				</span>
			</div>
			<div className={nav ? 'vx-window__body vx-window__body--side' : 'vx-window__body'}>
				{nav && (
					<div className="vx-window__side">
						{app && chrome && (
							<>
								<span className="vx-window__back"><ArrowLeft aria-hidden="true" />{chrome.back}</span>
								<span className="vx-window__app">{app}</span>
								<span className="vx-window__jump">
									<span className="vx-window__search">
										<Search aria-hidden="true" />
										<span>{chrome.jumpTo}</span>
										<kbd>Ctrl /</kbd>
									</span>
									<span className="vx-window__add"><Plus aria-hidden="true" /></span>
								</span>
							</>
						)}
						{nav.map((item, i) =>
							'group' in item ? (
								<span key={`g${i}`} className="vx-window__group">{item.group}</span>
							) : (
								<span key={item.label} className={item.active ? 'vx-nav-item vx-nav-item--active' : 'vx-nav-item'}>
									{item.icon && <item.icon aria-hidden="true" />}
									{item.label}
								</span>
							),
						)}
					</div>
				)}
				<div className="vx-window__main">{children}</div>
			</div>
		</div>
	);
}

export function MockHead({ title, sub, actions }: { title: string; sub?: string; actions?: ReactNode }) {
	return (
		<div className="vx-head">
			<div>
				<div className="vx-head__title">{title}</div>
				{sub && <div className="vx-head__sub">{sub}</div>}
			</div>
			{actions && <div className="vx-head__actions">{actions}</div>}
		</div>
	);
}

export function MockButton({ children, icon: Icon, primary = false }: { children: ReactNode; icon?: LucideIcon; primary?: boolean }) {
	return (
		<span className={primary ? 'vx-btn vx-btn--primary' : 'vx-btn'}>
			{Icon && <Icon aria-hidden="true" />}
			{children}
		</span>
	);
}

/** The app's underlined tabs (Board / List), each with an optional icon. */
export function MockTabs({ items, icons = [], active = 0 }: { items: string[]; icons?: LucideIcon[]; active?: number }) {
	return (
		<span className="vx-tabs">
			{items.map((t, i) => {
				const Icon = icons[i];
				return (
					<span key={t} className={i === active ? 'vx-tabs__item vx-tabs__item--active' : 'vx-tabs__item'}>
						{Icon && <Icon aria-hidden="true" />}
						{t}
					</span>
				);
			})}
		</span>
	);
}

/* ------------------------------------------------------------------ */
/* Card, stat tile, tags                                               */
/* ------------------------------------------------------------------ */

export function Card({
	title,
	sub,
	link,
	flush = false,
	children,
}: {
	title?: string;
	sub?: string;
	link?: string;
	flush?: boolean;
	children: ReactNode;
}) {
	return (
		<div className={flush ? 'vx-card vx-card--flush' : 'vx-card'}>
			{title && (
				<div className="vx-card__head">
					<div>
						<div className="vx-card__title">{title}</div>
						{sub && <div className="vx-card__sub">{sub}</div>}
					</div>
					{link && <span className="vx-card__link">{link}</span>}
				</div>
			)}
			{children}
		</div>
	);
}

export function StatTile({
	icon: Icon,
	label,
	value,
	note,
	trend,
}: {
	icon: LucideIcon;
	label: string;
	value: string;
	note?: string;
	trend?: { value: string; dir: 'up' | 'down' };
}) {
	return (
		<div className="vx-card vx-stat">
			<div className="vx-stat__top">
				<span className="vx-stat__icon"><Icon aria-hidden="true" /></span>
				<ChevronRight className="vx-stat__chev" aria-hidden="true" />
			</div>
			<div className="vx-stat__label">{label}</div>
			<div className="vx-stat__value">{value}</div>
			{(note || trend) && (
				<div className="vx-stat__note">
					{trend && <Trend {...trend} />}
					{note && <span>{note}</span>}
				</div>
			)}
		</div>
	);
}

export function Trend({ value, dir }: { value: string; dir: 'up' | 'down' }) {
	const Icon = dir === 'up' ? TrendingUp : TrendingDown;
	return (
		<span className={`vx-trend vx-trend--${dir}`}>
			<Icon aria-hidden="true" />
			{value}
		</span>
	);
}

export function Tag({ tone = 'neutral', dot = false, children }: { tone?: Tone; dot?: boolean; children: ReactNode }) {
	return (
		<span className={toneClass('vx-tag', tone)}>
			{dot && <Dot tone={tone} />}
			{children}
		</span>
	);
}

export function Dot({ tone = 'neutral' }: { tone?: Tone }) {
	return <span className={toneClass('vx-dot', tone)} aria-hidden="true" />;
}

export function Avatar({ initials, tone = 'neutral' }: { initials: string; tone?: Tone }) {
	return <span className={toneClass('vx-avatar', tone)}>{initials}</span>;
}

/* ------------------------------------------------------------------ */
/* Kanban                                                              */
/* ------------------------------------------------------------------ */

export type KanbanCardData = {
	title: string;
	value?: string;
	tags?: { label: string; tone?: Tone }[];
	meta?: string;
	owner?: { initials: string; tone?: Tone };
	lift?: boolean;
};
export type KanbanColumnData = { name: string; tone?: Tone; count?: number; sum?: string; cards: KanbanCardData[] };

export function KanbanBoard({ columns }: { columns: KanbanColumnData[] }) {
	return (
		<div className="vx-kanban">
			{columns.map((col) => (
				<div key={col.name} className="vx-kanban__col">
					<div className="vx-kanban__head">
						<Dot tone={col.tone} />
						{col.name}
						{col.count !== undefined && <span className="vx-kanban__count">{col.count}</span>}
					</div>
					{col.sum && <div className="vx-kanban__sum">{col.sum}</div>}
					{col.cards.map((card) => (
						<div key={card.title} className={card.lift ? 'vx-kanban__card vx-kanban__card--lift' : 'vx-kanban__card'}>
							{card.tags && card.tags.length > 0 && (
								<div className="vx-tags">
									{card.tags.map((t) => <Tag key={t.label} tone={t.tone}>{t.label}</Tag>)}
								</div>
							)}
							<div className="vx-kanban__title">{card.title}</div>
							{(card.value || card.meta || card.owner) && (
								<div className="vx-kanban__meta">
									<span>
										{card.value && <span className="vx-kanban__value">{card.value}</span>}
										{card.value && card.meta && ' · '}
										{card.meta}
									</span>
									{card.owner && <Avatar initials={card.owner.initials} tone={card.owner.tone} />}
								</div>
							)}
						</div>
					))}
				</div>
			))}
		</div>
	);
}

/* ------------------------------------------------------------------ */
/* Table                                                               */
/* ------------------------------------------------------------------ */

export type TableCell = {
	content: ReactNode;
	kind?: 'strong' | 'num' | 'muted';
	/** Hidden under 560px, so a 5-column table still reads on a phone. */
	optional?: boolean;
};

export function MockTable({
	head,
	rows,
	cols,
	colsSm,
}: {
	head: TableCell[];
	rows: TableCell[][];
	/** CSS grid-template-columns for every row. */
	cols: string;
	/** Columns under 560px, after the optional cells are hidden. */
	colsSm?: string;
}) {
	const style = { '--vx-cols': cols, ...(colsSm ? { '--vx-cols-sm': colsSm } : {}) } as CSSProperties;
	const cellClass = (c: TableCell) =>
		['vx-table__cell', c.kind && `vx-table__cell--${c.kind}`, c.optional && 'vx-table__cell--opt'].filter(Boolean).join(' ');
	return (
		<div className="vx-table" style={style}>
			{head.length > 0 && (
				<div className="vx-table__row vx-table__row--head">
					{head.map((c, i) => <span key={i} className={cellClass(c)}>{c.content}</span>)}
				</div>
			)}
			{rows.map((row, r) => (
				<div key={r} className="vx-table__row">
					{row.map((c, i) => <span key={i} className={cellClass(c)}>{c.content}</span>)}
				</div>
			))}
		</div>
	);
}

/* ------------------------------------------------------------------ */
/* Bar chart                                                           */
/* ------------------------------------------------------------------ */

export function BarChart({
	data,
	max,
	ticks,
	highlight,
	tip,
	accent = 'ink',
	height = 168,
}: {
	/** `short` (e.g. "J" for Jan) replaces the label under 560px, where a full label is wider than its bar. */
	data: { label: string; value: number; short?: string }[];
	/** Top of the scale. Defaults to the largest value. */
	max?: number;
	/** Y-axis labels, top to bottom (5 lines up to the gridlines). */
	ticks?: string[];
	/** Index of the bar drawn in the accent colour. */
	highlight?: number;
	/** Tooltip over the highlighted bar. */
	tip?: { label: string; value: string };
	accent?: 'ink' | 'brand';
	height?: number;
}) {
	const top = max ?? Math.max(...data.map((d) => d.value), 1);
	const hiClass = accent === 'brand' ? 'vx-chart__col vx-chart__col--brand' : 'vx-chart__col vx-chart__col--hi';
	return (
		<div className="vx-chart" style={{ '--vx-chart-h': `${height}px` } as CSSProperties}>
			<div className="vx-chart__y">
				{(ticks ?? []).map((t) => <span key={t}>{t}</span>)}
			</div>
			<div className="vx-chart__plot">
				{data.map((d, i) => (
					<div
						key={d.label}
						className={i === highlight ? hiClass : 'vx-chart__col'}
						style={{ '--vx-h': `${Math.round((Math.min(d.value, top) / top) * 1000) / 10}%` } as CSSProperties}
					>
						<div className="vx-chart__bar" />
						{i === highlight && tip && (
							<div className="vx-chart__tip">
								<span>{tip.label}</span>
								<strong>{tip.value}</strong>
							</div>
						)}
					</div>
				))}
			</div>
			<div className="vx-chart__x">
				{data.map((d) =>
					d.short ? (
						<span key={d.label}>
							<span className="vx-chart__lbl">{d.label}</span>
							<span className="vx-chart__lbl-sm">{d.short}</span>
						</span>
					) : (
						<span key={d.label}>{d.label}</span>
					),
				)}
			</div>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/* Lists                                                               */
/* ------------------------------------------------------------------ */

export function MockList({
	items,
}: {
	items: { icon?: LucideIcon; title: ReactNode; sub?: ReactNode; meta?: ReactNode }[];
}) {
	return (
		<div className="vx-list">
			{items.map((it, i) => (
				<div key={i} className="vx-list__item">
					{it.icon ? <span className="vx-list__icon"><it.icon aria-hidden="true" /></span> : <span />}
					<div style={{ minWidth: 0 }}>
						<div className="vx-list__title">{it.title}</div>
						{it.sub && <div className="vx-list__sub">{it.sub}</div>}
					</div>
					{it.meta ? <span className="vx-list__meta">{it.meta}</span> : <span />}
				</div>
			))}
		</div>
	);
}

export function ApprovalBar({ title, note, actions }: { title: string; note?: string; actions?: ReactNode }) {
	return (
		<div className="vx-approve">
			<div className="vx-approve__text">
				{title}
				{note && <small>{note}</small>}
			</div>
			{actions}
		</div>
	);
}
