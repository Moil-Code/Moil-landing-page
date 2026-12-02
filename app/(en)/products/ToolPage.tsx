'use client';

import type { LucideIcon } from 'lucide-react';
import {
	ArrowRight,
	ArrowUpRight,
	BarChart3,
	Bot,
	Briefcase,
	CalendarDays,
	Check,
	CheckCircle2,
	Clock,
	CreditCard,
	Download,
	FileText,
	FolderOpen,
	History,
	Image as ImageIcon,
	Inbox,
	LayoutGrid,
	Lock,
	Palette,
	PieChart,
	Receipt,
	Repeat,
	Search,
	Send,
	Sparkles,
	Target,
	UserCheck,
	Users,
	Wallet,
	X,
} from 'lucide-react';
import { useLanguageContext } from '../../../src/common/components/I18nProvider';
import { appendLangToUrl } from '../business/utils/appendLangToUrl';
import { getRegisterUrl } from '../business/preview/previewClient';
import { TOOL_PAGES, toolHref } from '../business/productLinks';
import { CrmMock, Moil360Mock, MoneyMock, PlanMock } from '../business/components/ProductSections';
import { AgentMock } from '../business/components/AgentMock';
import { TOOL_ICONS, toolThumb } from '../business/components/toolIcons';
import { ToolTour } from './ToolTour';
import type { ToolId, ToolPageCopy, ToolPageUi } from './toolPageTypes';

/**
 * One product page: /products/{crm,money,business-plan,moil-360} and the
 * Spanish twins under /es/productos. Every section is LINEAR, like the /business
 * product sections (owner, 2026-12-02): a centred header, then one wide picture
 * or row, never two columns side by side. The product is shown as much as
 * possible, and the agent is the headline feature.
 *
 *   hero (breadcrumb, H1, CTAs, the product mock)
 *   in short (the direct answer: what is it?)
 *   the agent (the Co-founder chat doing this product's work, the asks, the rules)
 *   a look inside (three more screens, a tab each)
 *   what it does (six feature cards)
 *   how it works (three steps in a row)
 *   works with the rest (the other product pages, with their pictures)
 *   questions (the FAQ the page's FAQPage schema is built from)
 *   closing CTA
 *
 * The hero mocks are the /business ones, imported, never redrawn.
 */

const FEATURE_ICONS: Record<ToolId, LucideIcon[]> = {
	crm: [Briefcase, Users, Search, Repeat, CalendarDays, Inbox],
	money: [Receipt, Clock, Repeat, Wallet, CreditCard, Download],
	businessPlan: [PieChart, Users, Target, BarChart3, FileText, History],
	moil360: [Palette, LayoutGrid, ImageIcon, CheckCircle2, Send, FolderOpen],
};

/**
 * Where each product's example asks live in business.hats.items (the seven
 * jobs). Those asks are the verified list (VERIFIED_ASKS in
 * evals/positioning.test.js), so this page reads them rather than keeping a copy.
 */
const HAT_INDEX: Record<ToolId, number> = { businessPlan: 0, moil360: 1, crm: 2, money: 3 };

function ToolMock({ tool }: { tool: ToolId }) {
	if (tool === 'crm') return <CrmMock />;
	if (tool === 'money') return <MoneyMock />;
	if (tool === 'moil360') return <Moil360Mock />;
	return <PlanMock />;
}

function SectionHead({ id, tag, headline, highlight, sub }: { id: string; tag: string; headline: string; highlight: string; sub?: string }) {
	return (
		<header className="tp-head">
			<div className="section-tag rv">{tag}</div>
			<h2 id={id} className="section-headline rv">
				{headline} <span className="business-accent-text">{highlight}</span>
			</h2>
			{sub && <p className="tp-head__sub rv d1">{sub}</p>}
		</header>
	);
}

export function ToolPage({ tool, copy, ui }: { tool: ToolId; copy: ToolPageCopy; ui: ToolPageUi }) {
	const { t } = useLanguageContext();
	const lang = ui.lang;
	const signup = appendLangToUrl(getRegisterUrl(), lang);
	const self = TOOL_PAGES.find((p) => p.id === tool)!;
	const Icon = TOOL_ICONS[tool];
	const featureIcons = FEATURE_ICONS[tool];
	const hat = t.business.hats.items[HAT_INDEX[tool]];
	const others = TOOL_PAGES.filter((p) => p.id !== tool);
	const rules = [
		{ key: 'does', tone: 'confirm', title: ui.doesTitle, badge: ui.doesBadge, items: copy.rules.does, RuleIcon: Bot, Mark: Check },
		{ key: 'waits', tone: 'waits', title: ui.waitsTitle, badge: ui.waitsBadge, items: copy.rules.waits, RuleIcon: UserCheck, Mark: Clock },
		{ key: 'never', tone: 'never', title: ui.neverTitle, badge: ui.neverBadge, items: copy.rules.never, RuleIcon: Lock, Mark: X },
	];

	return (
		// A div, not <main>: RootDocument already renders the one <main> landmark.
		<div className="tp">
			{/* HERO — no reveal classes: this is the first screen, and the LCP. */}
			<section className="tp-hero" aria-labelledby="tp-title">
				<div className="tp-hero__inner">
					<nav className="tp-crumbs" aria-label={ui.breadcrumb}>
						<ol>
							<li>
								<a href={ui.homeHref}>{ui.home}</a>
							</li>
							<li aria-current="page">{self.label[lang]}</li>
						</ol>
					</nav>
					<span className="tp-badge">
						<span className="tp-badge__icon" aria-hidden="true">
							<Icon size={14} />
						</span>
						{copy.hero.tag}
					</span>
					<h1 id="tp-title" className="tp-hero__title">
						{copy.hero.headline} <span className="business-accent-text">{copy.hero.highlight}</span>
					</h1>
					<p className="tp-hero__sub">{copy.hero.sub}</p>
					<div className="tp-hero__actions">
						<a href={signup} className="vx-cta" data-signup-cta={`product-${tool}-hero`}>
							{ui.primary}
							<ArrowRight size={18} aria-hidden="true" />
						</a>
						<a href="#agent" className="btn-secondary">
							{ui.secondary}
						</a>
					</div>
					<ul className="tp-hero__trust">
						{ui.trust.map((item) => (
							<li key={item}>
								<Check size={14} strokeWidth={2.5} aria-hidden="true" />
								{item}
							</li>
						))}
					</ul>
				</div>
				<div className="tp-hero__visual">
					<ToolMock tool={tool} />
				</div>
			</section>

			{/* IN SHORT — the direct answer, for a reader and for an answer engine. */}
			<section className="tp-answer" aria-labelledby="tp-what">
				<div className="tp-answer__card rv">
					<span className="tp-answer__label">{ui.answerLabel}</span>
					<h2 id="tp-what" className="tp-answer__title">{copy.answer.title}</h2>
					<p className="tp-answer__body">{copy.answer.body}</p>
				</div>
			</section>

			{/* THE AGENT — the Co-founder chat doing this product's work, then the rules. */}
			<section id="agent" className="tp-section tp-section--alt tp-agent" aria-labelledby="tp-agent">
				<div className="tp-section__inner">
					<SectionHead id="tp-agent" tag={copy.agent.tag} headline={copy.agent.headline} highlight={copy.agent.highlight} sub={copy.agent.sub} />
					<div className="tp-agent__stage rv d1">
						<AgentMock run={copy.agent.run} chrome={ui.chat} itemIcon={copy.agent.itemKind} />
					</div>
					<div className="tp-asks rv">
						<p className="tp-asks__label">
							<Sparkles size={15} aria-hidden="true" />
							{ui.askLabel}
						</p>
						<ul className="tp-asks__list">
							{hat.asks.map((ask) => (
								<li key={ask}>{ask}</li>
							))}
						</ul>
						<p className="tp-asks__note">{ui.askNote}</p>
					</div>
					<div className="tp-rules">
						<h3 className="tp-rules__title rv">
							{ui.rulesHeadline} <span className="business-accent-text">{ui.rulesHighlight}</span>
						</h3>
						<p className="tp-rules__sub rv">{ui.rulesSub}</p>
						<div className="vx-flow__rules">
							{rules.map(({ key, tone, title, badge, items, RuleIcon, Mark }) => (
								<div key={key} className={`vx-flow__rule vx-flow__rule--${tone} rv`}>
									<div className="vx-flow__rulehead">
										<span className="vx-flow__ruleicon" aria-hidden="true">
											<RuleIcon size={20} />
										</span>
										<span className="vx-flow__status">
											<span className="vx-flow__statusdot" aria-hidden="true" />
											{badge}
										</span>
									</div>
									<h4 className="vx-flow__ruletitle">{title}</h4>
									<ul className="vx-flow__rulelist">
										{items.map((item) => (
											<li key={item}>
												<Mark size={14} strokeWidth={2.5} aria-hidden="true" />
												<span>{item}</span>
											</li>
										))}
									</ul>
								</div>
							))}
						</div>
					</div>
				</div>
			</section>

			{/* A LOOK INSIDE — more screens of the product, one tab each. */}
			<section id="inside" className="tp-section" aria-labelledby="tp-inside">
				<div className="tp-section__inner">
					<SectionHead id="tp-inside" tag={copy.tour.tag} headline={copy.tour.headline} highlight={copy.tour.highlight} sub={copy.tour.sub} />
					<div className="rv d1">
						<ToolTour tool={tool} tour={copy.tour} tabsLabel={ui.tourTabs} />
					</div>
					<p className="tp-note">{ui.tourNote}</p>
				</div>
			</section>

			{/* WHAT IT DOES */}
			<section id="features" className="tp-section tp-section--alt" aria-labelledby="tp-features">
				<div className="tp-section__inner">
					<SectionHead id="tp-features" tag={copy.features.tag} headline={copy.features.headline} highlight={copy.features.highlight} sub={copy.features.sub} />
					<ul className="tp-features">
						{copy.features.items.map((item, i) => {
							const FIcon = featureIcons[i % featureIcons.length];
							return (
								<li key={item.title} className="tp-feature rv">
									<span className="tp-feature__icon" aria-hidden="true">
										<FIcon size={18} />
									</span>
									<h3 className="tp-feature__title">{item.title}</h3>
									<p className="tp-feature__desc">{item.desc}</p>
								</li>
							);
						})}
					</ul>
				</div>
			</section>

			{/* HOW IT WORKS — three steps in a row, joined by a line. */}
			<section id="how" className="tp-section" aria-labelledby="tp-how">
				<div className="tp-section__inner">
					<SectionHead id="tp-how" tag={copy.how.tag} headline={copy.how.headline} highlight={copy.how.highlight} />
					<ol className="tp-steps">
						{copy.how.steps.map((step, i) => (
							<li key={step.title} className={`tp-step rv${i === copy.how.steps.length - 1 ? ' tp-step--you' : ''}`}>
								<span className="tp-step__marker" aria-hidden="true">{i + 1}</span>
								<span className="tp-step__label">
									{ui.stepLabel} {i + 1}
								</span>
								<h3 className="tp-step__title">{step.title}</h3>
								<p className="tp-step__desc">{step.desc}</p>
							</li>
						))}
					</ol>
				</div>
			</section>

			{/* WORKS WITH THE REST — every other product page, with its picture, and the overview. */}
			<section id="more" className="tp-section tp-section--alt" aria-labelledby="tp-more">
				<div className="tp-section__inner">
					<SectionHead id="tp-more" tag={ui.relatedTag} headline={ui.relatedHeadline} highlight={ui.relatedHighlight} sub={ui.relatedSub} />
					<ul className="tp-related">
						{others.map((p) => {
							const PIcon = TOOL_ICONS[p.id];
							return (
								<li key={p.id} className="rv">
									<a className="tp-tool" href={toolHref(p.id, lang)}>
										<span className="tp-tool__shot" aria-hidden="true">
											{/* eslint-disable-next-line @next/next/no-img-element -- a small static picture, one per theme */}
											<img className="tp-tool__img tp-tool__img--light" src={toolThumb(p.id, 'light', lang)} alt="" width={720} height={488} loading="lazy" decoding="async" />
											{/* eslint-disable-next-line @next/next/no-img-element -- a small static picture, one per theme */}
											<img className="tp-tool__img tp-tool__img--dark" src={toolThumb(p.id, 'dark', lang)} alt="" width={720} height={488} loading="lazy" decoding="async" />
										</span>
										<span className="tp-tool__body">
											<span className="tp-tool__icon" aria-hidden="true">
												<PIcon size={16} />
											</span>
											<span className="tp-tool__copy">
												<strong>{p.label[lang]}</strong>
												<small>{p.blurb[lang]}</small>
											</span>
											<ArrowUpRight size={18} aria-hidden="true" className="tp-tool__arrow" />
										</span>
									</a>
								</li>
							);
						})}
					</ul>
					<a className="tp-hub rv" href={ui.homeHref}>
						<LayoutGrid size={16} aria-hidden="true" />
						<strong>{ui.relatedHub}</strong>
						<span>{ui.relatedHubDesc}</span>
						<ArrowRight size={16} aria-hidden="true" />
					</a>
				</div>
			</section>

			{/* QUESTIONS — the FAQPage schema (toolSeo.tsx) is built from these items. */}
			<section id="faq" className="tp-section" aria-labelledby="tp-faq">
				<div className="tp-section__inner">
					<SectionHead id="tp-faq" tag={ui.faqTag} headline={ui.faqHeadline} highlight={ui.faqHighlight} />
					<div className="tp-faq">
						{copy.faq.items.map((item, i) => (
							<details key={item.question} className="tp-qa rv" open={i === 0}>
								<summary>
									<h3 className="tp-qa__q">{item.question}</h3>
									<span className="tp-qa__toggle" aria-hidden="true" />
								</summary>
								<p className="tp-qa__a">{item.answer}</p>
							</details>
						))}
					</div>
					<p className="tp-faq__more rv">
						{ui.faqMore}{' '}
						<a href={ui.faqContactHref}>
							{ui.faqContact}
							<ArrowRight size={14} aria-hidden="true" />
						</a>
					</p>
				</div>
			</section>

			{/* CLOSING CTA */}
			<section className="tp-cta" aria-labelledby="tp-cta">
				<div className="tp-cta__inner rv">
					<span className="tp-cta__icon" aria-hidden="true">
						<Icon size={22} />
					</span>
					<h2 id="tp-cta" className="tp-cta__title">
						{copy.cta.headline} <span>{copy.cta.highlight}</span>
					</h2>
					<p className="tp-cta__sub">{copy.cta.sub}</p>
					<div className="tp-cta__actions">
						<a href={signup} className="vx-cta" data-signup-cta={`product-${tool}-footer`}>
							{ui.primary}
							<ArrowRight size={18} aria-hidden="true" />
						</a>
						<a href={ui.ctaSecondaryHref} className="btn-secondary">
							{ui.ctaSecondary}
						</a>
					</div>
				</div>
			</section>
		</div>
	);
}
